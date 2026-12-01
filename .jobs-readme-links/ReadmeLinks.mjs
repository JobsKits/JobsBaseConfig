import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const mainRef = 'refs/heads/main';
const giteeRemote = '码云';
const publicationMessage = 'Publish Gitee README links';
const tableStart = '<!-- jobs-readme-links:start -->';
const tableEnd = '<!-- jobs-readme-links:end -->';
const projectRow = /^(\| \[(Jobs\w+)\]\()(https:\/\/[^)]+)(\) \| \[`JobsBaseConfig@\2`\]\(\.\/JobsBaseConfig@\2\/README\.md\) \| \[GitHub\]\((https:\/\/github\.com\/[^)]+)\) \| \[Gitee\]\((https:\/\/gitee\.com\/[^)]+)\) \|\r?)$/;

function render(markdown, platform) {
  const [before, rest, ...extraStarts] = markdown.split(tableStart);
  const [table, after, ...extraEnds] = (rest ?? '').split(tableEnd);
  if (after === undefined || before.includes(tableEnd) || extraStarts.length || extraEnds.length) {
    throw new Error('README 需要一对项目链接表标记。');
  }

  const projects = new Set();
  const rendered = table.split('\n').map((line) => {
    if (!line.startsWith('| [')) return line;

    const row = projectRow.exec(line);
    if (!row || projects.has(row[2])) throw new Error(`项目链接行有误：${line}`);

    const [, prefix, name, , suffix, github, gitee] = row;
    projects.add(name);
    const link = platform === 'gitee' ? gitee : github;
    return `${prefix}${link}${suffix}`;
  }).join('\n');
  if (!projects.size) throw new Error('README 项目链接表为空。');

  return `${before}${tableStart}${rendered}${tableEnd}${after}`;
}

function git(args, { input, env = process.env, allowMissing = false, inherit = false } = {}) {
  const result = spawnSync('git', args, {
    cwd: root,
    env,
    input,
    stdio: inherit ? 'inherit' : undefined,
    encoding: 'utf8',
    maxBuffer: 8 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (allowMissing && result.status === 1) return null;
  if (result.status !== 0) {
    throw new Error(`git ${args[0]} 失败${result.stderr?.trim() ? `：${result.stderr.trim()}` : ''}`);
  }
  return result.stdout;
}

function isAncestor(older, newer) {
  return git(['merge-base', '--is-ancestor', older, newer], { allowMissing: true }) !== null;
}

function readme(commit) {
  return git(['show', `${commit}:README.md`]);
}

function readmeMode(commit) {
  const mode = git(['ls-tree', '--format=%(objectmode)', commit, '--', 'README.md']).trim();
  if (mode !== '100644' && mode !== '100755') throw new Error('提交中的 README.md 须为普通文件。');
  return mode;
}

function previousPublicationSource(previous) {
  const [commit, source] = git(['rev-list', '--parents', '-n', '1', previous]).trim().split(' ');
  if (commit !== previous || !source || git(['show', '-s', '--format=%s', previous]).trim() !== publicationMessage) {
    return null;
  }

  const paths = git(['diff-tree', '--no-commit-id', '--name-only', '-r', source, previous]).trim();
  if (paths !== 'README.md' || readmeMode(source) !== readmeMode(previous)) return null;
  return readme(previous) === render(readme(source), 'gitee') ? source : null;
}

function publishGitee(dryRun, useHttps) {
  const source = git(['rev-parse', '--verify', mainRef]).trim();
  const markdown = readme(source);
  if (markdown !== render(markdown, 'github')) throw new Error('请先将本地 main 的项目主链接统一为 GitHub 并提交。');

  const urls = git(['remote', 'get-url', '--push', '--all', giteeRemote]).trim().split('\n');
  if (urls.length !== 1 || !urls[0]) throw new Error('码云须配置唯一的推送地址。');
  let [url] = urls;
  if (useHttps) {
    const giteeAddress = /^(?:git@gitee\.com:|ssh:\/\/git@gitee\.com\/|https:\/\/gitee\.com\/)([\w.-]+\/[\w.-]+)$/;
    const address = giteeAddress.exec(url);
    if (!address) throw new Error('HTTPS 模式需要码云远端指向 gitee.com 上的仓库。');
    url = `https://gitee.com/${address[1]}`;
  }
  const previous = git(['ls-remote', '--refs', '--exit-code', '--', url, mainRef]).split('\t')[0];
  git(['fetch', '--no-tags', '--no-write-fetch-head', '--no-recurse-submodules', '--', url, mainRef]);

  const parents = ['-p', source];
  if (!isAncestor(previous, source)) {
    const previousSource = previousPublicationSource(previous);
    if (!previousSource || !isAncestor(previousSource, source)) {
      throw new Error('码云 main 含独立提交。请先处理远端改动再发布。');
    }
    if (previousSource === source) {
      console.log(`码云 main 已发布此版本 ${previous}`);
      return;
    }
    parents.push('-p', previous);
  }

  const temporary = mkdtempSync(join(tmpdir(), 'jobs-readme-links-'));
  try {
    const env = { ...process.env, GIT_INDEX_FILE: join(temporary, 'index') };
    git(['read-tree', source], { env });
    const blob = git([
      `--attr-source=${source}`,
      '-c', 'filter.jobs-readme-links.clean=node ./.jobs-readme-links/ReadmeLinks.mjs clean gitee',
      '-c', 'filter.jobs-readme-links.required=true',
      'hash-object', '-w', '--path=README.md', '--stdin',
    ], { env, input: markdown }).trim();
    const expected = git(['hash-object', '--stdin'], { input: render(markdown, 'gitee') }).trim();
    if (blob !== expected) throw new Error('README Git 过滤结果与 Gitee 预览不一致。');

    git(['update-index', '--cacheinfo', `${readmeMode(source)},${blob},README.md`], { env });
    const tree = git(['write-tree'], { env }).trim();
    const commit = git(['commit-tree', tree, ...parents, '-m', publicationMessage]).trim();
    console.log(`本地 main ${source}\nGitee 发布提交 ${commit}`);
    const args = ['push', '--no-follow-tags', '--recurse-submodules=no'];
    if (dryRun) args.push('--dry-run');
    git([...args, '--', url, `${commit}:${mainRef}`], { inherit: true });
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

try {
  const args = process.argv.slice(2);
  const [action, option] = args;
  if (args.length === 2 && (action === 'preview' || action === 'clean') && ['github', 'gitee'].includes(option)) {
    const input = action === 'clean' ? 0 : join(root, 'README.md');
    process.stdout.write(render(readFileSync(input, 'utf8'), option));
  } else if (action === 'push-gitee') {
    const options = args.slice(1);
    if (new Set(options).size !== options.length || options.some((flag) => !['--dry-run', '--https'].includes(flag))) {
      throw new Error('用法：ReadmeLinks.mjs push-gitee [--dry-run] [--https]');
    }
    publishGitee(options.includes('--dry-run'), options.includes('--https'));
  } else {
    throw new Error('用法：ReadmeLinks.mjs preview <github|gitee> 或 push-gitee [--dry-run] [--https]');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
