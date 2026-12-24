import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { cleanMarkdown } from '../../.jobs-markdown-toc/MarkdownToc.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const script = '.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs';
const oc = 'JobsBaseConfig@JobsOCBaseConfigDemo';
const site = '.官网/index.html';
const repairTitle = '修复码云 OC 老工程子模块指针，使用同一文件树的可克隆快照';

function fixture(t, { legacyReadme = false } = {}) {
  const home = mkdtempSync(join(tmpdir(), 'Jobs 双站发布 '));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const repo = join(home, '开发仓');
  const parent = join(home, 'JobsBaseConfig.git');
  const child = join(home, 'JobsOCBaseConfigDemo.git');
  // 只允许本地文件协议。即使地址映射失效，测试也不会连到真实仓库。
  const env = {
    PATH: process.env.PATH, HOME: home, TMPDIR: home, GIT_CONFIG_NOSYSTEM: '1',
    GIT_ALLOW_PROTOCOL: 'file', GIT_TERMINAL_PROMPT: '0', GIT_CONFIG_GLOBAL: join(home, 'gitconfig'),
  };
  const run = (cwd, command, ...args) => execFileSync(command, args, {
    cwd, env, encoding: 'utf8', stdio: 'pipe',
  });
  const gitAt = cwd => (...args) => run(cwd, 'git', ...args).trimEnd();
  const git = gitAt(repo);
  const sub = gitAt(join(repo, oc));
  const remote = gitAt(parent);
  const snapshots = gitAt(child);
  const init = gitAt(home);
  const cli = (...args) => run(home, process.execPath, join(repo, script), ...args);
  const publish = (...args) => cli('push-gitee', ...args);
  const tip = () => remote('rev-parse', 'main');
  const writeSite = text => writeFileSync(join(repo, site), text);
  init('config', '--file', env.GIT_CONFIG_GLOBAL, 'user.name', 'Jobs');
  init('config', '--file', env.GIT_CONFIG_GLOBAL, 'user.email', 'jobs@example.invalid');
  init('config', '--file', env.GIT_CONFIG_GLOBAL, `url.${home}/.insteadOf`, 'git@gitee.com:JobsGo/');
  init('config', '--file', env.GIT_CONFIG_GLOBAL, '--add', `url.${home}/.insteadOf`, 'https://gitee.com/JobsGo/');
  init('init', '--bare', '-b', 'main', parent);
  init('init', '--bare', '-b', 'main', child);
  init('init', '-b', 'main', repo);
  git('remote', 'add', '码云', 'git@gitee.com:JobsGo/JobsBaseConfig.git');
  git('init', '-b', 'main', oc);
  sub('remote', 'add', '码云', 'git@gitee.com:JobsGo/JobsOCBaseConfigDemo.git');
  writeFileSync(join(repo, oc, 'demo.txt'), 'OC');
  sub('add', 'demo.txt');
  sub('commit', '-m', '开发');
  const development = sub('rev-parse', 'HEAD');
  const snapshot = sub('commit-tree', 'HEAD^{tree}', '-m', '快照');
  sub('push', '码云', `${snapshot}:refs/heads/main`);

  for (const file of [script, '.Scripts/ReadmeLinks.mjs/remotes.json', '.jobs-markdown-toc/MarkdownToc.mjs',
    '.gitattributes', '.gitmodules']) {
    mkdirSync(dirname(join(repo, file)), { recursive: true });
    copyFileSync(join(root, file), join(repo, file));
  }
  const readme = cleanMarkdown(readFileSync(join(root, 'README.md'), 'utf8'));
  writeFileSync(join(repo, 'README.md'), readme);
  mkdirSync(dirname(join(repo, site)));
  writeSite('原版');
  git('add', '.Scripts', '.jobs-markdown-toc', '.gitattributes', '.gitmodules', 'README.md', site);
  const link = (path, oid) => git('update-index', '--add', '--cacheinfo', `160000,${oid},${path}`);
  link(oc, development);
  link('JobsBaseConfig@JobsSwiftBaseConfigDemo', development);
  git('commit', '-m', '共同版本');
  let message = `${repairTitle}\n\nDevelopment-Commit: ${development}\nGitee-Snapshot: ${snapshot}`;
  if (legacyReadme) {
    message = 'Publish Gitee README';
    writeFileSync(join(repo, 'README.md'), cli('preview', 'gitee'));
    git('add', 'README.md');
    writeFileSync(join(repo, 'README.md'), readme);
  } else {
    link(oc, snapshot);
  }
  const previous = git('commit-tree', git('write-tree'), '-p', 'HEAD', '-m', message);
  git('push', '码云', `${previous}:refs/heads/main`);
  git('read-tree', 'HEAD');
  writeSite('新版');
  git('add', site);
  git('commit', '-m', '更新官网');
  return { git, sub, remote, snapshots, cli, publish, tip, writeSite, previous, development, snapshot };
}

test('续接码云旧修复，演练与重复发布不改远端，保留开发分支、部分暂存和本地标签', t => {
  const { git, sub, remote, cli, publish, tip, writeSite, previous, development, snapshot } = fixture(t);
  const source = git('rev-parse', 'main');
  git('tag', 'local-only');
  writeSite('已暂存');
  git('add', site);
  writeSite('未暂存');
  const state = () => [
    git('symbolic-ref', 'HEAD'), git('show-ref', '--heads', '--tags'), git('ls-files', '--stage'),
    git('diff', '--', site), sub('show-ref'), sub('ls-files', '--stage'),
  ];
  const before = state();
  publish('--dry-run');
  assert.equal(tip(), previous);
  assert.deepEqual(state(), before);
  publish();
  const release = tip();
  assert.equal(remote('show', '-s', '--format=%P', release), previous);
  assert.equal(remote('show', '-s', '--format=%B', release),
    `Publish Gitee main\n\nSource-Commit: ${source}\nDevelopment-Commit: ${development}\nGitee-Snapshot: ${snapshot}`);
  assert.equal(remote('rev-parse', `main:${oc}`), snapshot);
  assert.equal(remote('show', `main:${site}`), '新版');
  assert.equal(remote('show', 'main:README.md'), cli('preview', 'gitee').trimEnd());
  assert.match(remote('show', 'main:README.md'), /https:\/\/gitee\.com\/JobsGo\/JobsOCBaseConfigDemo/);
  assert.equal(git('diff', '--name-only', source, release), `${oc}\nREADME.md`);
  assert.equal(remote('tag'), '');
  publish();
  assert.equal(tip(), release);
  assert.deepEqual(state(), before);
});

test('接续旧版 README 发布，自动改用码云 OC 快照', t => {
  const { remote, publish, previous, snapshot } = fixture(t, { legacyReadme: true });
  publish('--https');
  assert.equal(remote('show', '-s', '--format=%P', 'main'), previous);
  assert.equal(remote('rev-parse', `main:${oc}`), snapshot);
  assert.equal(remote('rev-parse', 'main:README.md'), remote('rev-parse', `${previous}:README.md`));
});

test('尚未分叉时从共同版本发布，拒绝不匹配的推送地址', t => {
  const { git, remote, publish, tip, snapshot } = fixture(t);
  const common = git('rev-parse', 'main^');
  remote('update-ref', 'refs/heads/main', common);
  git('remote', 'set-url', '--push', '码云', 'git@gitee.com:JobsGo/Other.git');
  assert.throws(() => publish(), /推送地址须与父仓映射一致/);
  assert.equal(tip(), common);
  git('remote', 'set-url', '--push', '码云', 'git@gitee.com:JobsGo/JobsBaseConfig.git');
  const rule = 'url.file:///unrelated/.pushInsteadOf';
  git('config', rule, 'https://gitee.com/JobsGo/');
  assert.throws(() => publish('--https'), /pushInsteadOf/);
  git('config', '--unset', rule);
  publish();
  assert.equal(remote('show', '-s', '--format=%P', 'main'), common);
  assert.equal(remote('rev-parse', `main:${oc}`), snapshot);
});

test('获取远端同树的新快照，后续官网版本继续只接到码云，OC 内容不一致时停止', t => {
  const { git, sub, remote, snapshots, publish, tip, writeSite } = fixture(t);
  publish();
  const first = tip();
  const next = snapshots('commit-tree', 'main^{tree}', '-p', 'main', '-m', '同树新快照');
  snapshots('update-ref', 'refs/heads/main', next);
  const refs = sub('show-ref');
  writeSite('后续更新');
  git('add', site);
  git('commit', '-m', '再次更新官网');
  publish();
  const second = tip();
  assert.equal(remote('show', '-s', '--format=%P', second), first);
  assert.equal(remote('show', `main:${site}`), '后续更新');
  assert.equal(remote('rev-parse', `main:${oc}`), next);
  assert.equal(sub('show-ref'), refs);
  sub('rm', 'demo.txt');
  sub('commit', '-m', 'OC 开发仓更新');
  git('add', oc);
  git('commit', '-m', '更新 OC 指针');
  assert.throws(() => publish(), /OC 文件树不一致/);
  assert.equal(tip(), second);
  const matching = sub('commit-tree', 'HEAD^{tree}', '-p', next, '-m', '同步 OC 新内容');
  sub('push', '码云', `${matching}:refs/heads/main`);
  publish();
  assert.equal(remote('show', '-s', '--format=%P', 'main'), second);
  assert.equal(remote('rev-parse', `main:${oc}`), matching);
  assert.equal(git('rev-parse', `main:${oc}`), sub('rev-parse', 'HEAD'));
});

test('拒绝码云独立改动，即使伪造完整发布说明也不覆盖', t => {
  const { git, remote, publish, tip, writeSite } = fixture(t);
  publish();
  const release = tip();
  const body = remote('show', '-s', '--format=%B', release);
  git('read-tree', release);
  writeSite('独立修改');
  git('add', site);
  const tree = git('write-tree');
  for (const message of ['独立提交', body]) {
    const changed = git('commit-tree', tree, '-p', tip(), '-m', message);
    git('push', '码云', `${changed}:refs/heads/main`);
    assert.throws(() => publish(), /独立提交/);
    assert.equal(tip(), changed);
  }
});
