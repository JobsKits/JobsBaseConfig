// JobsBaseConfig · 管理本地快照与钩子。只读取已提交的对象，永不代替用户推送。
import {
  copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, renameSync,
  rmSync, rmdirSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  git, mainRef, snapshotRef, trackingRef, ocPath, readme, readmeMode, readManifest, render, checkSource,
  remoteMain, giteeTargets, ocPointer, checkOcTrees, releaseBody, verifyPrevious, writeGiteeTree, isAncestor,
} from './ReadmeLinks.mjs';

const hookNames = ['post-commit', 'post-merge', 'post-rewrite', 'pre-push'];
const scriptDir = '.Scripts/ReadmeLinks.mjs';
const installedFiles = [scriptDir + '/GiteeSnapshot.mjs', scriptDir + '/ReadmeLinks.mjs', '.jobs-markdown-toc/MarkdownToc.mjs'];
const settings = {
  'branch.main.remote': 'GitHub',
  'branch.main.merge': mainRef,
  'branch.main.pushRemote': 'GitHub',
  'remote.pushDefault': 'GitHub',
  // Sourcetree 会将冒号右侧原样填入远程分支输入框。推送钩子另验 Git 解析后的完整引用。
  'remote.码云.push': snapshotRef + ':main',
  'branch.Gitee@snapshot.remote': '码云',
  'branch.Gitee@snapshot.merge': mainRef,
  'branch.Gitee@snapshot.pushRemote': '码云',
  'branch.Gitee@snapshot.jobsGiteeSnapshot': 'true',
  'jobs.giteeSnapshot.sourceBranch': 'main',
  'jobs.giteeSnapshot.snapshotBranch': 'Gitee@snapshot',
  'jobs.giteeSnapshot.remote': '码云',
  'jobs.giteeSnapshot.targetBranch': 'main',
  'jobs.giteeSnapshot.enabled': 'true',
};
const launcher = `#!/bin/sh
# JobsBaseConfig · 从本地安装副本运行，兼容 Sourcetree 的精简 PATH。
set -eu
common=$(git rev-parse --path-format=absolute --git-common-dir)
for runtime in "$(command -v node || :)" /opt/homebrew/opt/node/bin/node /usr/local/opt/node/bin/node /opt/homebrew/bin/node /usr/local/bin/node; do
  [ -x "$runtime" ] || continue
  "$runtime" -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 20 ? 0 : 1)' >/dev/null 2>&1 || continue
  exec "$runtime" "$common/jobs-gitee-main/.Scripts/ReadmeLinks.mjs/GiteeSnapshot.mjs" --hook "\${0##*/}" "$@"
done
echo 'JobsBaseConfig 快照需要 Node.js 20 或更新版本。请恢复运行时后执行 --sync。' >&2
exit 1
`;

function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}

const value = args => git(args).trimEnd();
const config = key => git(['config', '--get-all', key], { allowMissing: true })?.trimEnd();
const oid = ref => value(['rev-parse', '--verify', ref + '^{commit}']);
const stat = file => lstatSync(file, { throwIfNoEntry: false });
const read = file => readFileSync(file, 'utf8');
const metadataPath = file => value(['rev-parse', '--path-format=absolute', '--git-path', file]);

function locate(hook) {
  // Git 在钩子环境里导出父仓路径和临时索引，不能让它们进入 OC 子仓或快照索引。
  for (const key of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_COMMON_DIR', 'GIT_INDEX_FILE', 'GIT_PREFIX',
    'GIT_OBJECT_DIRECTORY', 'GIT_ALTERNATE_OBJECT_DIRECTORIES', 'GIT_NAMESPACE', 'GIT_QUARANTINE_PATH']) {
    delete process.env[key];
  }
  Object.assign(process.env, { GIT_NO_REPLACE_OBJECTS: '1', GIT_NO_LAZY_FETCH: '1', GIT_OPTIONAL_LOCKS: '0' });
  if (!hook) process.chdir(fileURLToPath(new URL('../../', import.meta.url)));
  const repo = process.cwd();
  requireThat(realpathSync(value(['rev-parse', '--show-toplevel'])) === repo, '请在 JobsBaseConfig 父仓内运行。');
  const common = value(['rev-parse', '--path-format=absolute', '--git-common-dir']);
  const state = join(common, 'jobs-gitee-main');
  const hooks = join(common, 'hooks');
  requireThat(!config('core.hooksPath') && metadataPath('hooks') === hooks &&
    (!stat(hooks) || stat(hooks).isDirectory()), '检测到自定义 hooks 目录，未接管。');
  requireThat(!stat(state) || stat(state).isDirectory(), '快照安装记录路径异常。');
  requireThat(!hook || fileURLToPath(import.meta.url) === join(state, installedFiles[0]), '钩子位置不属于当前仓库。');
  return { repo, common, state, hooks, file: join(common, 'config') };
}

function checkRemotes() {
  const github = /^(?:git@github\.com:|ssh:\/\/git@github\.com\/|https:\/\/github\.com\/)JobsKits\/JobsBaseConfig(?:\.git)?$/;
  const gitee = /^(?:git@gitee\.com:|ssh:\/\/git@gitee\.com\/|https:\/\/gitee\.com\/)JobsGo\/JobsBaseConfig(?:\.git)?$/;
  for (const [name, pattern] of [['GitHub', github], ['码云', gitee]]) {
    const url = config('remote.' + name + '.url');
    const fetch = value(['remote', 'get-url', '--all', name]);
    const push = value(['remote', 'get-url', '--push', '--all', name]);
    const mirror = git(['config', '--bool', '--get', 'remote.' + name + '.mirror'], { allowMissing: true });
    requireThat(pattern.test(url) && fetch === push && mirror?.trim() !== 'true' &&
      (fetch === url || (process.env.GIT_ALLOW_PROTOCOL === 'file' && fetch.startsWith('/') && !fetch.includes('\n'))),
    '请核对 ' + name + ' 的 JobsBaseConfig 读写地址和镜像设置。');
  }
  requireThat(value(['rev-parse', '--is-shallow-repository']) === 'false' && !stat(metadataPath('info/grafts'))?.size,
    '自动快照需要完整的 Git 历史。');
}

function verifyInstall(paths) {
  const { state, hooks } = paths;
  const record = JSON.parse(read(join(state, 'install.json')));
  requireThat(/^[0-9a-f]{40}$/.test(record.anchor) && record.added.every(key => Object.hasOwn(settings, key)),
    '本地快照安装记录损坏。');
  for (const [key, expected] of Object.entries(settings)) {
    requireThat(config(key) === expected, '请核对本仓 Git 配置 ' + key);
  }
  for (const name of hookNames) {
    const path = join(hooks, name);
    requireThat(stat(path)?.isFile() && (stat(path).mode & 0o100) && read(path) === launcher, '请核对本地钩子 ' + name);
  }
  for (const file of installedFiles) {
    const path = join(state, file);
    requireThat(stat(path)?.isFile() && value(['hash-object', '--no-filters', path]) === record.files[file],
      '快照运行副本已变化，请核对 ' + file);
  }
  return record;
}

function readState(anchor) {
  const source = oid(mainRef);
  const base = oid(trackingRef);
  const current = anchor ? oid(snapshotRef) : base;
  requireThat(!value(['for-each-ref', '--format=%(worktreepath)', snapshotRef]), '请勿检出 Gitee@snapshot 开发。');
  requireThat(!isAncestor(base, source) && (!anchor || isAncestor(anchor, base)) && isAncestor(base, current),
    '码云历史已变化，请先核对 Fetch 结果，不要合并或强推。');
  // 已发布的来源必须在开发历史中。尚未发布的快照可能来自 amend 前的开发提交。
  verifyPrevious(base, source);
  const development = ocPointer(source);
  const repos = readManifest(source);
  const { target, ocUrl } = giteeTargets(source, repos, false);
  requireThat(value(['-C', ocPath, 'rev-parse', '--show-prefix']) === '', '请先初始化 OC 老工程。');
  const child = value(['-C', ocPath, 'rev-parse', '--verify', trackingRef + '^{commit}']);
  checkOcTrees(development, child);
  const markdown = readme(source);
  checkSource(source, markdown);
  const output = render(markdown, 'gitee', repos);
  return { source, base, current, development, child, output, target, ocUrl };
}

// 只读校验，只允许 README 与 OC 指针不同。无需写入 Git 对象或读取工作区文件。
function matches({ source, current, child, output }) {
  if (ocPointer(current) !== child || readmeMode(source) !== readmeMode(current) || readme(current) !== output) return false;
  return !git(['diff-tree', '-r', '--no-commit-id', '--name-only', '--ignore-submodules=none', '--no-renames', '-z',
    source, current, '--', ':(exclude)README.md', ':(exclude)' + ocPath]);
}

function verifyPending({ current, base }) {
  if (current === base) return;
  const pending = value(['rev-list', '--parents', current, '^' + base]).split('\n');
  let next = current;
  for (const line of pending) {
    const [commit, parent, ...extra] = line.split(' ');
    requireThat(commit === next && parent && !extra.length, '快照必须从码云 main 单线续接。');
    const source = value(['show', '-s', '--format=%(trailers:key=Source-Commit,valueonly)', commit]);
    requireThat(/^[a-f0-9]{40}$/.test(source) && !isAncestor(commit, source), '发现来源异常的手工快照。');
    verifyPrevious(commit, source);
    next = parent;
  }
  requireThat(next === base, '快照未续接当前码云 main。');
}

function sync(info) {
  const { source, current, base, development, child, output } = info;
  if (matches(info)) {
    console.log('Gitee@snapshot 已同步，发布内容未变。');
    return;
  }
  const tree = writeGiteeTree(source, child, output);
  const next = value(['commit-tree', '--no-gpg-sign', tree, '-p', current, '-m', releaseBody(source, development, child)]);
  git(['update-ref', '-m', 'JobsBaseConfig: sync Gitee snapshot', '--stdin'], {
    input: `verify ${mainRef} ${source}\nverify ${trackingRef} ${base}\nupdate ${snapshotRef} ${next} ${current}\n`,
  });
  console.log('本地快照 ' + next.slice(0, 12) + ' 已就绪。推送码云只选 Gitee@snapshot → main，取消标签。');
}

function prePush(paths, name, url) {
  const lines = read(0).trim().split('\n').filter(Boolean);
  const expected = value(['remote', 'get-url', '--push', '--all', '码云']);
  const gitee = name === '码云' || url === expected || /(?:@|\/\/)gitee\.com[:/]/i.test(url);
  const { anchor } = verifyInstall(paths);
  if (!gitee) {
    for (const line of lines) {
      const [src, object, dst] = line.split(' ');
      const commit = git(['rev-parse', '-q', '--verify', object + '^{commit}'], { allowMissing: true })?.trim();
      requireThat(src !== snapshotRef && dst !== snapshotRef && !(commit && isAncestor(anchor, commit)),
        'Gitee@snapshot 只供码云使用，GitHub 请选 main。');
    }
    return;
  }
  checkRemotes();
  requireThat(url === expected || url === 'https://gitee.com/JobsGo/JobsBaseConfig.git', '码云推送地址与父仓不一致。');
  const info = readState(anchor);
  for (const line of lines) {
    const [src, object, dst, old, extra] = line.split(' ');
    requireThat(src === snapshotRef && dst === mainRef && !extra,
      '推送码云只勾选 Gitee@snapshot → main，取消其他分支和标签。');
    requireThat(object === info.current && old === info.base, '本地或远端已变化，请先 Fetch 码云并核对快照。');
  }
  verifyPending(info);
  requireThat(matches(info), '快照未同步，请在 main 检查 OC 快照并执行 GiteeSnapshot.mjs --sync。');
  if (lines.length) {
    requireThat(remoteMain(info.ocUrl) === info.child, 'OC 码云 main 已变化，请先获取子仓记录再补同步。');
    requireThat(oid(mainRef) === info.source && oid(snapshotRef) === info.current, '推送核对期间分支发生变化，请重试。');
  }
}

// 复制配置后持有 Git 原生 config.lock。只登记本次补齐的键，撤回时保留其它设置。
function withConfig({ file }, prepare) {
  const lock = file + '.lock';
  const before = readFileSync(file);
  writeFileSync(lock, before, { flag: 'wx', mode: 0o600 });
  let published = false;
  try {
    prepare(lock, before, () => {
      requireThat(readFileSync(file).equals(before), 'Git 配置有并发改动，已停止。');
      renameSync(lock, file);
      published = true;
    });
  } finally {
    if (!published) rmSync(lock, { force: true });
  }
}

function checkIdle() {
  for (const file of ['index.lock', 'HEAD.lock', 'MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD', 'rebase-merge', 'rebase-apply']) {
    requireThat(!stat(metadataPath(file)), '请先核对未完成的 Git 操作 ' + file);
  }
}

function install(paths) {
  const { state, hooks, repo } = paths;
  if (stat(state)) {
    const { anchor } = verifyInstall(paths);
    for (const file of installedFiles) {
      requireThat(read(join(state, file)) === read(join(repo, file)), '已安装的工具版本不同，请核对后撤回旧版本再安装。');
    }
    verifyPending(readState(anchor));
    console.log('已安装本仓快照，保留现有配置和分支。');
    return;
  }
  checkIdle();
  for (const name of hookNames) requireThat(!stat(join(hooks, name)), '已有 ' + name + '，不会覆盖。');
  requireThat(!value(['for-each-ref', '--format=%(refname)', snapshotRef]) &&
    !git(['config', '--get-regexp', '^(jobs\\.giteesnapshot\\.|branch\\..*\\.jobsgiteesnapshot$|hook\\..*\\.event$)'], { allowMissing: true }),
    '已有快照或自定义钩子设置，请核对来源。');
  const { base, source, target, child, ocUrl } = readState();
  requireThat(remoteMain(target) === base && remoteMain(ocUrl) === child,
    '父仓或 OC 的码云 main 已变化，请先分别 Fetch 码云。');
  withConfig(paths, (lock, before, commit) => {
    const added = [];
    for (const [key, wanted] of Object.entries(settings)) {
      const existing = config(key);
      if (existing !== undefined) {
        requireThat(existing === wanted, '不覆盖已有 Git 配置 ' + key);
        continue;
      }
      git(['config', '--file', lock, '--add', key, wanted]);
      added.push(key);
    }
    const created = [];
    const newDirectory = !stat(hooks);
    let branch = false;
    mkdirSync(state, { mode: 0o700 });
    try {
      writeFileSync(join(state, 'config.before'), before, { mode: 0o600 });
      copyFileSync(lock, join(state, 'config.installed'));
      const files = {};
      for (const file of installedFiles) {
        const from = join(repo, file);
        const to = join(state, file);
        requireThat(realpathSync(from) === from && stat(from).isFile(), '安装源文件路径异常 ' + file);
        mkdirSync(dirname(to), { recursive: true });
        copyFileSync(from, to);
        files[file] = value(['hash-object', '--no-filters', to]);
      }
      writeFileSync(join(state, 'install.json'), JSON.stringify({ anchor: base, files, added, newDirectory }, null, 2));
      if (newDirectory) mkdirSync(hooks, { mode: 0o700 });
      for (const name of hookNames) {
        const path = join(hooks, name);
        writeFileSync(path, launcher, { flag: 'wx', mode: 0o700 });
        created.push(path);
      }
      git(['update-ref', '-m', 'JobsBaseConfig: reuse Gitee main', '--stdin'], {
        input: `verify ${mainRef} ${source}\nverify ${trackingRef} ${base}\ncreate ${snapshotRef} ${base}\n`,
      });
      branch = true;
      commit();
    } catch (error) {
      if (branch) git(['update-ref', '-d', snapshotRef, base]);
      for (const path of created) if (read(path) === launcher) unlinkSync(path);
      if (newDirectory && stat(hooks)) removeEmpty(hooks);
      rmSync(state, { recursive: true });
      throw error;
    }
  });
  verifyInstall(paths);
  console.log('已安装四个本地钩子。Gitee@snapshot 复用码云/main ' + base.slice(0, 12) + '，未创建新提交。');
  if (!matches(readState(base))) console.log('本地 main 另有新内容，请运行 --sync。');
}

function removeEmpty(path) {
  try { rmdirSync(path); }
  catch (error) { if (error.code !== 'ENOTEMPTY') throw error; }
}

function uninstall(paths, record) {
  checkIdle();
  const { state, hooks } = paths;
  const current = oid(snapshotRef);
  requireThat(!value(['for-each-ref', '--format=%(worktreepath)', snapshotRef]) &&
    current === oid(trackingRef) && current === remoteMain('码云') && isAncestor(record.anchor, current),
    '快照正在使用或尚未确认发布，保留分支和钩子。');
  withConfig(paths, (lock, before, commit) => {
    if (before.equals(readFileSync(join(state, 'config.installed')))) {
      copyFileSync(join(state, 'config.before'), lock);
    } else {
      for (const key of record.added) git(['config', '--file', lock, '--unset-all', key]);
    }
    verifyInstall(paths);
    git(['update-ref', '-d', snapshotRef, current]);
    try { commit(); }
    catch (error) {
      git(['update-ref', snapshotRef, current, '0'.repeat(40)]);
      throw error;
    }
  });
  for (const name of hookNames) unlinkSync(join(hooks, name));
  if (record.newDirectory) removeEmpty(hooks);
  for (const file of [...installedFiles, 'config.before', 'config.installed', 'install.json']) unlinkSync(join(state, file));
  for (const dir of [scriptDir, '.Scripts', '.jobs-markdown-toc', '']) removeEmpty(join(state, dir));
  console.log('已撤回本地快照安装，未改动远端。');
}

async function main([action = '--check', name, ...args]) {
  process.umask(0o077);
  const hook = action === '--hook';
  requireThat(hook ? hookNames.includes(name) : !name && ['--install', '--sync', '--check', '--uninstall'].includes(action),
    '用法：node .Scripts/ReadmeLinks.mjs/GiteeSnapshot.mjs [--install | --check | --sync | --uninstall]');
  // 已安装的钩子使用宿主 Git；勿在 Git 运行时升级自身。
  if (!hook && process.platform === 'win32') {
    (await import('../GitHealth.mjs')).ensureWindowsGit({ localOnly: action === '--check' });
  }
  const paths = locate(hook);
  if (hook && name === 'pre-push') return prePush(paths, ...args);
  if (hook && name === 'post-rewrite') read(0);
  const onMain = git(['symbolic-ref', '-q', 'HEAD'], { allowMissing: true })?.trim() === mainRef;
  if (hook && (!onMain || (name === 'post-merge' && args[0] === '1'))) return;
  requireThat(onMain, '请在 main 上管理快照，无需检出 Gitee@snapshot。');
  checkRemotes();
  if (action === '--install') return install(paths);
  const record = verifyInstall(paths);
  if (action === '--uninstall') return uninstall(paths, record);
  const info = readState(record.anchor);
  verifyPending(info);
  if (hook || action === '--sync') return sync(info);
  requireThat(matches(info), '快照与已提交的 main 不匹配，请执行 --sync。');
  console.log('main ' + info.source.slice(0, 12) + ' → GitHub/main');
  console.log('Gitee@snapshot ' + info.current.slice(0, 12) + ' → 码云/main');
  console.log('相对本地码云跟踪引用待推快照数 ' + value(['rev-list', '--count', info.base + '..' + info.current]));
}

try {
  await main(process.argv.slice(2));
} catch (error) {
  console.error('JobsBaseConfig 码云快照 · ' + error.message);
  if (process.argv[2] === '--hook' && process.argv[3] !== 'pre-push') {
    console.error('请核对父仓提交和 OC 快照，修复后运行 node .Scripts/ReadmeLinks.mjs/GiteeSnapshot.mjs --sync');
  }
  process.exitCode = 1;
}
