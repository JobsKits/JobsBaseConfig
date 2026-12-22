import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkMarkdown, cleanMarkdown } from '../../.jobs-markdown-toc/MarkdownToc.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const mainRef = 'refs/heads/main';
const manifestPath = '.Scripts/ReadmeLinks.mjs/remotes.json';
const legacyManifestPath = '.jobs-readme-links/remotes.json';
const sourceVariable = 'JOBS_README_LINKS_SOURCE';
const legacyMessage = 'Publish Gitee README links';
const publicationMessage = 'Publish Gitee README';
const tableStart = '<!-- jobs-readme-links:start -->';
const tableEnd = '<!-- jobs-readme-links:end -->';
const githubStart = '<!-- jobs-readme-links:github-only:start -->';
const githubEnd = '<!-- jobs-readme-links:github-only:end -->';
const projectRow = /^\| \[(Jobs\w+)\]\(https:\/\/github\.com\/JobsKits\/\1(?:\/tree\/main)?\) \| \[`JobsBaseConfig@\1`\]\(https:\/\/github\.com\/JobsKits\/\1\/blob\/main\/README\.md\) \|\r?$/;
const legacyRow = /^(\| \[(Jobs\w+)\]\()(https:\/\/[^)]+)(\) \| \[`JobsBaseConfig@\2`\]\(\.\/JobsBaseConfig@\2\/README\.md\) \| \[GitHub\]\((https:\/\/github\.com\/[^)]+)\) \| \[Gitee\]\((https:\/\/gitee\.com\/[^)]+)\) \|\r?)$/;

function projectTable(markdown) {
  const [before, rest, ...extraStarts] = markdown.split(tableStart);
  const [table, after, ...extraEnds] = (rest ?? '').split(tableEnd);
  if (after === undefined || before.includes(tableEnd) || extraStarts.length || extraEnds.length) {
    throw new Error('README 需要一对项目链接表标记。');
  }
  return { before, table, after };
}

function renderLegacyGitee(markdown) {
  const { before, table, after } = projectTable(markdown);
  const projected = table.split('\n').map((line) => {
    if (!line.startsWith('| [')) return line;
    const row = legacyRow.exec(line);
    if (!row) throw new Error('无法核对上一版 Gitee 项目表。');
    return row[1] + row[6] + row[4];
  }).join('\n');
  return before + tableStart + projected + tableEnd + after;
}

function readManifest(source) {
  if (!source) return JSON.parse(readFileSync(join(root, manifestPath), 'utf8'));
  // 识别迁移前的发布提交需要读取当时提交中的映射。
  const candidates = [manifestPath, 'Scripts/ReadmeLinks.mjs/remotes.json', legacyManifestPath];
  const files = git(['ls-tree', '--name-only', source, '--', ...candidates]).trim().split('\n');
  const path = candidates.find(file => files.includes(file));
  if (!path) throw new Error('该提交缺少双站仓库映射。');
  return JSON.parse(git(['show', `${source}:${path}`]));
}

function withoutGitHubBadges(markdown) {
  // 仅处理封面前的纯徽标行，保留混排正文供跨站校验，兼容旧版单行徽标和行尾 <br>。
  const cover = markdown.indexOf('![Jobs出品，必属精品](');
  if (cover < 0) return markdown;
  const badge = /\[!\[[^\]\r\n]+\]\(([^\s)]+)\)\]\([^\s)]+\)/g;
  const header = markdown.slice(0, cover).replace(/^(\[!\[.*?)(?:<br>)?(\r?\n)/gm, (line, group, eol) => {
    if (group.replace(badge, '').trim()) return line;
    const badges = [...group.matchAll(badge)];
    const kept = badges.filter(([, image]) => !image.startsWith('https://img.shields.io/github/'));
    if (kept.length === badges.length) return line;
    return kept.length ? kept.map(([link]) => link).join(' ') + eol : '';
  });
  return header + markdown.slice(cover);
}

function render(markdown, platform, repos) {
  const { table } = projectTable(markdown);
  const projects = new Set();
  for (const line of table.trim().split(/\r?\n/).slice(2)) {
    const row = projectRow.exec(line);
    if (!row || projects.has(row[1]) || !Object.hasOwn(repos, row[1])) {
      throw new Error(`项目表仅接受一个项目链接和一个 README 链接，核对这一行：${line}`);
    }
    projects.add(row[1]);
  }
  if (!projects.size || projects.size !== Object.keys(repos).length - 1) {
    throw new Error('README 项目表和仓库映射数量不一致。');
  }
  if (/(?:gitee|码云)/i.test(markdown)) {
    throw new Error('编辑版 README 只能引用 GitHub，Gitee 地址请写入仓库映射。');
  }
  // 旧发布记录没有专属章节，核对历史版本时保留当时的目录形态。
  if (markdown.includes(githubStart) || markdown.includes(githubEnd)) {
    const [before, rest, ...extraStarts] = markdown.split(githubStart);
    const [section, after, ...extraEnds] = (rest ?? '').split(githubEnd);
    if (!section.trim() || after === undefined || before.includes(githubEnd) || extraStarts.length || extraEnds.length) {
      throw new Error('README 需要一对完整的 GitHub 专属章节标记。');
    }
    if (platform === 'gitee') markdown = cleanMarkdown(before + after.replace(/^\r?\n\r?\n/, ''));
  }
  if (platform === 'github') return markdown;

  const result = withoutGitHubBadges(markdown)
    .replace(/^\[\*\*JobsBaseConfig 官网\*\*\]\(https:\/\/jobskits\.github\.io\/JobsBaseConfig\/\) · (\[官网说明\]\(\.\/\.?官网\/README\.md\)) · \[部署记录\]\(https:\/\/github\.com\/JobsKits\/JobsBaseConfig\/actions\/workflows\/website-pages\.yml\)$/m, '$1')
    .replace(/ · \[编译回归\]\(\.\/\.github\/workflows\/[^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\(https:\/\/github\.com\/JobsKits\/[^/]+\/actions\/runs\/\d+\)/g, '$1')
    .replace(/https:\/\/github\.com\/JobsKits\/([\w.-]+)/g, (url, repository) => {
      const name = repository.replace(/\.git$/, '');
      const target = repos[name];
      if (!Object.hasOwn(repos, name) || !/^https:\/\/gitee\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(target)) {
        throw new Error(`缺少有效的 Gitee 仓库地址：${url}`);
      }
      return repository.endsWith('.git') ? `${target}.git` : target;
    });
  if (/\b(?:github\.com|jobskits)\b/i.test(result)) {
    throw new Error('Gitee 版 README 仍包含 GitHub 内容，请修正源文档或更新转换规则。');
  }
  return result;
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
  if (commit !== previous || !source) return null;
  const message = git(['show', '-s', '--format=%s', previous]).trim();
  if (message !== publicationMessage && message !== legacyMessage) return null;

  const paths = git(['diff-tree', '--no-commit-id', '--name-only', '-r', source, previous]).trim();
  if (paths !== 'README.md' || readmeMode(source) !== readmeMode(previous)) return null;
  try {
    const expected = message === legacyMessage
      ? renderLegacyGitee(readme(source))
      : render(readme(source), 'gitee', readManifest(source));
    return readme(previous) === expected ? source : null;
  } catch {
    return null;
  }
}

function filteredBlob(source, markdown, platform, env = process.env) {
  const attribute = git([`--attr-source=${source}`, 'check-attr', 'filter', '--', 'README.md'], { env }).trim();
  if (attribute !== 'README.md: filter: jobs-markdown-toc' || !checkMarkdown(markdown)) {
    throw new Error('请核对根 README.md 的目录过滤器，整文件暂存生成折叠目录后再提交。');
  }
  // 只在这一条 hash-object 命令中叠加站点映射，不改变日常暂存和检出驱动。
  return git([
    `--attr-source=${source}`,
    '-c', `filter.jobs-markdown-toc.clean=node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs clean ${platform}`,
    '-c', 'filter.jobs-markdown-toc.required=true',
    'hash-object', '-w', '--path=README.md', '--stdin',
  ], { env: { ...env, [sourceVariable]: source }, input: markdown }).trim();
}

function push(target, commit, dryRun) {
  const args = ['push', '--no-follow-tags', '--recurse-submodules=no'];
  if (dryRun) args.push('--dry-run');
  git([...args, '--', target, `${commit}:${mainRef}`], { inherit: true });
}

function publish(platform, dryRun, useHttps) {
  const source = git(['rev-parse', '--verify', mainRef]).trim();
  const markdown = readme(source);
  const mode = readmeMode(source);
  const repos = readManifest(source);
  const output = render(markdown, platform, repos);
  if (platform === 'github') {
    const blob = filteredBlob(source, markdown, platform);
    if (blob !== git(['rev-parse', `${source}:README.md`]).trim()) {
      throw new Error('本地 main 的 README 与 GitHub 过滤结果不同，请重新暂存并提交。');
    }
    push('GitHub', source, dryRun);
    return;
  }

  const urls = git(['remote', 'get-url', '--push', '--all', '码云']).trim().split('\n');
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
    if (previousSource === source && readme(previous) === output) {
      console.log(`码云 main 已发布此版本 ${previous}`);
      return;
    }
    parents.push('-p', previous);
  }

  const temporary = mkdtempSync(join(tmpdir(), 'jobs-readme-links-'));
  try {
    const env = { ...process.env, GIT_INDEX_FILE: join(temporary, 'index') };
    git(['read-tree', source], { env });
    const blob = filteredBlob(source, markdown, platform, env);
    const expected = git(['hash-object', '--stdin'], { input: output }).trim();
    if (blob !== expected) throw new Error('README Git 过滤结果与 Gitee 预览不一致。');

    git(['update-index', '--cacheinfo', `${mode},${blob},README.md`], { env });
    const tree = git(['write-tree'], { env }).trim();
    const commit = git(['commit-tree', tree, ...parents, '-m', publicationMessage]).trim();
    console.log(`本地 main ${source}\nGitee 发布提交 ${commit}`);
    push(url, commit, dryRun);
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

try {
  const args = process.argv.slice(2);
  const [action, option] = args;
  const usage = '用法：ReadmeLinks.mjs preview <github|gitee>、push-github [--dry-run] 或 push-gitee [--dry-run] [--https]';
  if (args.length === 2 && (action === 'preview' || action === 'clean') && ['github', 'gitee'].includes(option)) {
    const input = action === 'clean' ? 0 : join(root, 'README.md');
    const source = action === 'clean' ? process.env[sourceVariable] : undefined;
    process.stdout.write(render(cleanMarkdown(readFileSync(input, 'utf8')), option, readManifest(source)));
  } else if (action === 'push-github' || action === 'push-gitee') {
    const options = args.slice(1);
    const platform = action.slice('push-'.length);
    const allowed = platform === 'gitee' ? ['--dry-run', '--https'] : ['--dry-run'];
    if (new Set(options).size !== options.length || options.some((flag) => !allowed.includes(flag))) {
      throw new Error(usage);
    }
    publish(platform, options.includes('--dry-run'), options.includes('--https'));
  } else {
    throw new Error(usage);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
