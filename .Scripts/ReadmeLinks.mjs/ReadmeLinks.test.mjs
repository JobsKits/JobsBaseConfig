import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { cleanMarkdown } from '../../.jobs-markdown-toc/MarkdownToc.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const script = '.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs';
const snapshotScript = '.Scripts/ReadmeLinks.mjs/GiteeSnapshot.mjs';
const snapshotRef = 'refs/heads/Gitee@snapshot';
const mainRef = 'refs/heads/main';
const hookNames = ['post-commit', 'post-merge', 'post-rewrite', 'pre-push'];
const oc = 'JobsBaseConfig@JobsOCBaseConfigDemo';
const site = '.官网/index.html';
const repairTitle = '修复码云 OC 老工程子模块指针，使用同一文件树的可克隆快照';

function fixture(t, { legacyReadme = false, withHooks = false } = {}) {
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

  const files = [script, '.Scripts/ReadmeLinks.mjs/remotes.json', '.jobs-markdown-toc/MarkdownToc.mjs',
    '.gitattributes', '.gitmodules'];
  if (withHooks) files.push(snapshotScript);
  for (const file of files) {
    mkdirSync(dirname(join(repo, file)), { recursive: true });
    copyFileSync(join(root, file), join(repo, file));
  }
  // Windows 夹具已使用本机 Git，不能在发布演练中下载或升级工具。
  writeFileSync(join(repo, '.Scripts/GitHealth.mjs'), "export function ensureWindowsGit() { return 'git' }");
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
  const state = { git, sub, remote, snapshots, cli, publish, tip, writeSite, previous, development, snapshot };
  if (!withHooks) return state;

  // 模拟从现有双站发布记录安装。对两个站点使用独立的本地 bare 仓库。
  const github = join(home, 'GitHub.git');
  const githubUrl = 'git@github.com:JobsKits/JobsBaseConfig.git';
  init('config', '--file', env.GIT_CONFIG_GLOBAL, `url.${github}.insteadOf`, githubUrl);
  init('init', '--bare', '-b', 'main', github);
  git('remote', 'add', 'GitHub', githubUrl);
  git('push', 'GitHub', `${mainRef}:${mainRef}`);
  mkdirSync(join(repo, 'JobsBaseConfig@JobsSwiftBaseConfigDemo'));
  publish();
  git('fetch', '--no-recurse-submodules', '码云');
  sub('fetch', '码云');
  const manage = (...args) => run(home, process.execPath, join(repo, snapshotScript), ...args);
  const current = () => git('rev-parse', snapshotRef);
  const hookPath = name => join(repo, '.git', 'hooks', name);
  const push = (alias, source, target = mainRef, ...flags) => git('--no-optional-locks',
    '-c', 'credential.helper=sourcetree', 'push', '-v', ...flags, alias, `${source}:${target}`);
  return { ...state, repo, manage, current, hookPath, push, github: gitAt(github) };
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

test('安装复用现有发布，重复安装无副作用，撤回时保留既有配置', t => {
  const { git, tip, current, hookPath, manage } = fixture(t, { withHooks: true });
  const before = git('config', '--local', '--list');
  const source = git('rev-parse', 'main');
  const published = tip();
  manage('--install');
  const configured = git('config', '--local', '--list');
  manage('--install');
  manage();
  assert.equal(git('config', '--local', '--list'), configured);
  assert.equal(git('symbolic-ref', 'HEAD'), mainRef);
  assert.equal(git('rev-parse', 'main'), source);
  assert.equal(current(), published);
  assert.equal(tip(), published);
  assert.equal(git('for-each-ref', '--format=%(refname:short) %(upstream:short)', 'refs/heads'),
    'Gitee@snapshot 码云/main\nmain GitHub/main');
  assert.equal(git('config', '--get', 'remote.码云.push'), `${snapshotRef}:main`);
  assert.equal(git('config', '--get', 'branch.main.pushRemote'), 'GitHub');
  for (const name of hookNames) assert.ok(existsSync(hookPath(name)));
  manage('--uninstall');
  assert.equal(git('config', '--local', '--list'), before);
  assert.equal(git('show-ref', '--heads'), `${source} ${mainRef}`);
  for (const name of hookNames) assert.ok(!existsSync(hookPath(name)));
  assert.equal(tip(), published);
});

test('已有 pre-push 时拒绝接管，保留原钩子、引用与本地配置', t => {
  const { git, hookPath, manage } = fixture(t, { withHooks: true });
  const existing = '#!/bin/sh\nexit 1\n';
  mkdirSync(dirname(hookPath('pre-push')), { recursive: true });
  writeFileSync(hookPath('pre-push'), existing, { mode: 0o755 });
  const state = () => [git('config', '--local', '--list'), git('show-ref')];
  const before = state();
  assert.throws(() => manage('--install'));
  assert.deepEqual(state(), before);
  assert.equal(readFileSync(hookPath('pre-push'), 'utf8'), existing);
  for (const name of hookNames.slice(0, -1)) assert.ok(!existsSync(hookPath(name)));
});

test('提交钩子只同步已提交内容，保留部分暂存，重复同步和同树提交不追加快照', t => {
  const { git, repo, manage, current, cli, writeSite, tip, snapshot, sub, push } = fixture(t, { withHooks: true });
  manage('--install');
  const published = current();
  const expected = cli('preview', 'gitee').trimEnd();
  const childRefs = sub('show-ref');
  writeFileSync(join(repo, 'README.md'), '暂存中的 README');
  git('add', 'README.md');
  writeFileSync(join(repo, 'README.md'), '工作区中的 README');
  const pending = () => [git('show', ':README.md'), readFileSync(join(repo, 'README.md'), 'utf8')];
  const before = pending();
  writeSite('只提交官网');
  git('commit', '--only', '-m', '只提交官网', '--', site);
  const first = current();
  assert.equal(git('rev-parse', first + '^'), published);
  assert.equal(git('show', `${first}:${site}`), '只提交官网');
  assert.equal(git('show', `${first}:README.md`), expected);
  assert.equal(git('rev-parse', `${first}:${oc}`), snapshot);
  assert.equal(git('diff', '--name-only', 'main', first), `${oc}\nREADME.md`);
  manage('--sync');
  manage('--check');
  assert.equal(current(), first);
  assert.deepEqual(pending(), before);
  const original = git('rev-parse', 'main');
  git('commit', '--amend', '--only', '-m', '仅修改提交说明');
  assert.notEqual(git('rev-parse', 'main'), original);
  assert.equal(current(), first);
  manage('--check');
  assert.deepEqual(pending(), before);
  assert.equal(tip(), published);
  assert.equal(sub('show-ref'), childRefs);

  // 远端记录的 Source-Commit 已被 amend 替换，发布后仍能核验并续接同一条快照链。
  push('码云', snapshotRef);
  assert.equal(tip(), first);
  manage('--check');
  writeSite('改写后续接');
  git('commit', '--only', '-m', '改写后续接', '--', site);
  assert.equal(git('show', '-s', '--format=%P', current()), first);
  assert.deepEqual(pending(), before);
  manage('--check');
});

test('未发布的 amend 和快进合并续接快照，游离 HEAD 的提交不触发同步', t => {
  const { git, manage, current, writeSite, tip } = fixture(t, { withHooks: true });
  manage('--install');
  const published = current();
  writeSite('第一稿');
  git('commit', '-m', '第一稿', '--', site);
  const draft = current();
  assert.notEqual(draft, published);
  writeSite('修订');
  git('commit', '--amend', '-m', '修订', '--', site);
  const amended = current();
  assert.equal(git('show', '-s', '--format=%P', amended), draft);
  assert.equal(git('show', `${amended}:${site}`), '修订');
  git('switch', '--detach');
  writeSite('合并后');
  git('commit', '-m', '新版本', '--', site);
  const next = git('rev-parse', 'HEAD');
  assert.equal(current(), amended);
  git('switch', 'main');
  git('merge', '--ff-only', next);
  assert.equal(git('show', '-s', '--format=%P', current()), amended);
  assert.equal(git('show', `${current()}:${site}`), '合并后');
  manage('--check');
  assert.equal(tip(), published);
});

test('Sourcetree 显式推送只允许快照到码云 main，拒绝夹带标签、反向发布和误删未推快照', t => {
  const { git, github, remote, manage, current, push, tip, writeSite } = fixture(t, { withHooks: true });
  manage('--install');
  const published = current();
  const githubBefore = github('show-ref');
  writeSite('准备推送');
  git('commit', '-m', '更新官网', '--', site);
  const release = current();
  const source = git('rev-parse', 'main');
  assert.notEqual(release, published);
  git('tag', 'local-only');
  assert.throws(() => push('码云', snapshotRef, mainRef, '--tags'));
  assert.throws(() => push('码云', mainRef, mainRef, '--tags'));
  assert.throws(() => push('码云', snapshotRef, snapshotRef));
  assert.throws(() => push('GitHub', snapshotRef, snapshotRef));
  assert.throws(() => manage('--uninstall'));
  assert.equal(current(), release);
  assert.equal(remote('show-ref'), `${published} ${mainRef}`);
  assert.equal(github('show-ref'), githubBefore);
  push('码云', snapshotRef);
  assert.equal(tip(), release);
  assert.equal(remote('show-ref'), `${release} ${mainRef}`);
  assert.equal(remote('show', '-s', '--format=%P', release), published);
  assert.equal(remote('show', '-s', '--format=%(trailers:key=Source-Commit,valueonly)', release), source);
  assert.equal(github('show-ref'), githubBefore);
  push('GitHub', mainRef);
  assert.equal(github('show-ref'), `${source} ${mainRef}`);
  assert.equal(git('rev-parse', 'HEAD'), source);
  assert.equal(git('symbolic-ref', 'HEAD'), mainRef);
  writeSite('隐式映射核验');
  git('commit', '-m', '再更新官网', '--', site);
  assert.notEqual(current(), release);
  git('push', '码云');
  assert.equal(remote('show-ref'), `${current()} ${mainRef}`);
  assert.equal(github('show-ref'), `${source} ${mainRef}`);
  manage('--check');
});

test('OC 指针变化时先保留旧快照，子仓发布同树版本后可手动补同步', t => {
  const { git, sub, manage, current, tip, snapshot } = fixture(t, { withHooks: true });
  manage('--install');
  const published = current();
  sub('rm', 'demo.txt');
  sub('commit', '-m', 'OC 更新');
  git('add', oc);
  git('commit', '-m', '引用新版 OC');
  assert.equal(current(), published);
  assert.throws(() => manage('--sync'));
  assert.throws(() => manage('--check'));
  assert.equal(current(), published);
  const matching = sub('commit-tree', 'HEAD^{tree}', '-p', snapshot, '-m', '同树 OC 快照');
  sub('push', '码云', `${matching}:${mainRef}`);
  manage('--sync');
  manage('--check');
  assert.equal(git('rev-parse', `${current()}:${oc}`), matching);
  assert.equal(git('rev-parse', `main:${oc}`), sub('rev-parse', 'HEAD'));
  assert.equal(tip(), published);
});

test('已有发布器与 Sourcetree 共用同一快照，SSH 和 HTTPS 都不另建发布链', t => {
  const { git, manage, current, publish, writeSite, tip } = fixture(t, { withHooks: true });
  manage('--install');
  for (const flags of [[], ['--https']]) {
    const previous = tip();
    writeSite(flags.length ? 'HTTPS' : 'SSH');
    git('commit', '-m', '更新官网', '--', site);
    const planned = current();
    assert.notEqual(planned, previous);
    publish('--dry-run', ...flags);
    assert.equal(tip(), previous);
    publish(...flags);
    assert.equal(tip(), planned);
    assert.equal(current(), planned);
    assert.equal(git('rev-parse', 'refs/remotes/码云/main'), planned);
    manage('--check');
  }
});
