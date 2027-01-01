import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkMarkdown, cleanMarkdown } from '../../.jobs-markdown-toc/MarkdownToc.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const standalone = process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url);
const mainRef = 'refs/heads/main';
const snapshotRef = 'refs/heads/Gitee@snapshot';
const trackingRef = 'refs/remotes/码云/main';
const manifestPath = '.Scripts/ReadmeLinks.mjs/remotes.json';
const legacyManifestPath = '.jobs-readme-links/remotes.json';
const sourceVariable = 'JOBS_README_LINKS_SOURCE';
const legacyMessage = 'Publish Gitee README links';
const publicationMessage = 'Publish Gitee README';
const releaseMessage = 'Publish Gitee main';
const repairMessage = '修复码云 OC 老工程子模块指针，使用同一文件树的可克隆快照';
const ocPath = 'JobsBaseConfig@JobsOCBaseConfigDemo';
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
    // 安装到 Git 元数据目录的钩子通过调用者选定当前工作树。
    cwd: standalone ? root : process.cwd(),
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

function remoteMain(url) {
  return git(['ls-remote', '--refs', '--exit-code', '--', url, mainRef]).split('\t')[0];
}

function fetchMain(url, directory = []) {
  const head = remoteMain(url);
  if (git([...directory, 'rev-parse', '--verify', '--quiet', `${head}^{commit}`], { allowMissing: true }) === null) {
    git([...directory, 'fetch', '--no-tags', '--no-write-fetch-head', '--no-recurse-submodules', '--', url, mainRef]);
    git([...directory, 'rev-parse', '--verify', `${head}^{commit}`]);
  }
  return head;
}

function giteeTargets(source, repos, useHttps) {
  const configured = git(['config', '--get-all', 'remote.码云.pushurl'], { allowMissing: true })
    ?? git(['config', '--get-all', 'remote.码云.url']);
  const urls = configured.trimEnd().split('\n');
  if (urls.length !== 1 || !urls[0]) throw new Error('码云须配置唯一的推送地址。');
  const [url] = urls;
  const parent = repos.JobsBaseConfig;
  const child = repos.JobsOCBaseConfigDemo;
  const address = /^(?:git@gitee\.com:|ssh:\/\/git@gitee\.com\/|https:\/\/gitee\.com\/)([\w.-]+\/JobsBaseConfig)(?:\.git)?$/.exec(url);
  if (!address || `https://gitee.com/${address[1]}` !== parent) {
    throw new Error('码云推送地址须与父仓映射一致。');
  }
  // 根据将要发布的 .gitmodules 解析兄弟仓，不能使用本机可能指向开发站的子模块 URL。
  const key = `submodule.${ocPath}`;
  const setting = field => git(['config', '--blob', `${source}:.gitmodules`, '--get', `${key}.${field}`]).trim();
  const relative = setting('url');
  if (setting('path') !== ocPath || setting('branch') !== 'main' || relative !== '../JobsOCBaseConfigDemo.git' ||
      child !== parent.replace(/\/JobsBaseConfig$/, '/JobsOCBaseConfigDemo')) {
    throw new Error('请核对 OC 老工程的 .gitmodules 路径、分支与双站仓库映射。');
  }
  const target = useHttps ? `${parent}.git` : url;
  const ocUrl = target.slice(0, target.lastIndexOf('/') + 1) + relative.slice(3);
  // pushInsteadOf 可能使读取与发布指向不同的仓库。
  const rewrites = git(['config', '-z', '--get-regexp', '^url\\..*\\.pushinsteadof$'], { allowMissing: true });
  if (rewrites?.split('\0').some(rule => rule && target.startsWith(rule.slice(rule.indexOf('\n') + 1)))) {
    throw new Error('码云地址命中 pushInsteadOf，请先核对读取和推送的实际目标。');
  }
  return { target, ocUrl };
}

function ocPointer(commit) {
  const entry = git(['ls-tree', '--format=%(objectmode) %(objecttype) %(objectname)', commit, '--', ocPath]).trim();
  const match = /^160000 commit ([a-f0-9]{40})$/.exec(entry);
  if (!match) throw new Error(`${commit} 缺少 OC 老工程子模块指针。`);
  return match[1];
}

function checkOcTrees(development, snapshot) {
  function tree(oid) {
    const result = git(['-C', ocPath, 'rev-parse', '--quiet', '--verify', `${oid}^{commit}^{tree}`], { allowMissing: true });
    if (!result) throw new Error(`OC 老工程缺少提交 ${oid}，请先补齐对应的子仓历史。`);
    return result.trim();
  }
  if (tree(development) !== tree(snapshot)) {
    throw new Error(`OC 文件树不一致：开发提交 ${development}，码云快照 ${snapshot}。请先同步对应的 OC 老工程快照。`);
  }
}

function releaseBody(source, development, snapshot) {
  return `${releaseMessage}\n\nSource-Commit: ${source}\nDevelopment-Commit: ${development}\nGitee-Snapshot: ${snapshot}`;
}

function verifyPrevious(previous, source) {
  if (isAncestor(previous, source)) return;
  const parents = git(['show', '-s', '--format=%P', previous]).trim().split(' ');
  const body = git(['show', '-s', '--format=%B', previous]).trimEnd();
  const [title] = body.split('\n');
  const repair = title === repairMessage;
  const release = title === releaseMessage;
  const legacy = title === legacyMessage || title === publicationMessage;
  const reject = () => { throw new Error(`码云 main 含独立提交或无法核验的发布记录 ${previous}，已停止。`); };
  if (!legacy && !repair && !release) reject();
  if (!legacy && parents.length !== 1) reject();
  const base = release ? /^Source-Commit: ([a-f0-9]{40})$/m.exec(body)?.[1] : parents[0];
  if (!base || !git(['rev-parse', '--quiet', '--verify', `${base}^{commit}`], { allowMissing: true })) reject();
  if (!isAncestor(base, source)) {
    // 仅改提交说明的 amend 会沿用快照。仍须在 main 历史中找到完整相同的开发树。
    const tree = git(['rev-parse', `${base}^{tree}`]).trim();
    if (!release || !git(['log', '--format=%T', source]).split('\n').includes(tree)) reject();
  }

  // 按上次的开发提交还原允许的差异。即使提交说明相同，也不能覆盖远端独立修改。
  const changed = git(['diff-tree', '--no-commit-id', '--name-only', '--no-renames', '--ignore-submodules=none',
    '-r', '-z', base, previous]).split('\0').filter(Boolean);
  if (changed.some(path => path !== 'README.md' && path !== ocPath)) reject();
  if (repair || release) {
    const development = ocPointer(base);
    const snapshot = ocPointer(previous);
    const expected = repair
      ? `${repairMessage}\n\nDevelopment-Commit: ${development}\nGitee-Snapshot: ${snapshot}`
      : releaseBody(base, development, snapshot);
    if (body !== expected) reject();
    checkOcTrees(development, snapshot);
    if (repair) {
      if (changed.length !== 1 || changed[0] !== ocPath) reject();
      return;
    }
  } else if (changed.length !== 1 || changed[0] !== 'README.md') reject();
  const expected = title === legacyMessage
    ? renderLegacyGitee(readme(base))
    : render(readme(base), 'gitee', readManifest(base));
  if (readmeMode(base) !== readmeMode(previous) || readme(previous) !== expected) reject();
}

function checkSource(source, markdown, env = process.env) {
  const attribute = git([`--attr-source=${source}`, 'check-attr', 'filter', '--', 'README.md'], { env }).trim();
  if (attribute !== 'README.md: filter: jobs-markdown-toc' || !checkMarkdown(markdown)) {
    throw new Error('请核对根 README.md 的目录过滤器，整文件暂存生成折叠目录后再提交。');
  }
}

function filteredBlob(source, markdown, platform, env = process.env) {
  checkSource(source, markdown, env);
  // 只在这一条 hash-object 命令中叠加站点映射，不改变日常暂存和检出驱动。
  return git([
    `--attr-source=${source}`,
    '-c', `filter.jobs-markdown-toc.clean=node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs clean ${platform}`,
    '-c', 'filter.jobs-markdown-toc.required=true',
    'hash-object', '-w', '--path=README.md', '--stdin',
  ], { env: { ...env, [sourceVariable]: source }, input: markdown }).trim();
}

// 从提交对象构建发布树。钩子直接使用安装时保存的渲染器，不执行工作区里的过滤器。
function writeGiteeTree(source, snapshot, output, verifyFilter = false) {
  const temporary = mkdtempSync(join(tmpdir(), 'jobs-readme-links-'));
  try {
    const env = { ...process.env, GIT_INDEX_FILE: join(temporary, 'index') };
    git(['read-tree', source], { env });
    const blob = git(['hash-object', '-w', '--stdin'], { input: output }).trim();
    if (verifyFilter && filteredBlob(source, readme(source), 'gitee', env) !== blob) {
      throw new Error('README Git 过滤结果与 Gitee 预览不一致。');
    }
    git(['update-index', '--cacheinfo', `${readmeMode(source)},${blob},README.md`], { env });
    git(['update-index', '--cacheinfo', `160000,${snapshot},${ocPath}`], { env });
    return git(['write-tree'], { env }).trim();
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

function push(target, commit, dryRun) {
  const args = ['push', '--no-follow-tags', '--recurse-submodules=no'];
  if (dryRun) args.push('--dry-run');
  git([...args, '--', target, `${commit}:${mainRef}`], { inherit: true });
}

function publish(platform, dryRun, useHttps) {
  const source = git(['rev-parse', '--verify', mainRef]).trim();
  const markdown = readme(source);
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

  const { target, ocUrl } = giteeTargets(source, repos, useHttps);
  const development = ocPointer(source);
  if (git(['-C', ocPath, 'rev-parse', '--show-prefix']).trim()) {
    throw new Error(`请先在 ${ocPath} 初始化 OC 老工程子模块。`);
  }
  console.log(`${dryRun ? '演练' : '发布'} 码云父仓 main：${target}\n核对 OC 老工程 main：${ocUrl}`);
  const previous = fetchMain(target);
  const snapshot = fetchMain(ocUrl, ['-C', ocPath]);
  checkOcTrees(development, snapshot);
  verifyPrevious(previous, source);
  console.log(`本地 main ${source}\n码云父提交 ${previous}\nOC 文件树相同：${development} → ${snapshot}`);

  const tree = writeGiteeTree(source, snapshot, output, true);
  if (git(['rev-parse', mainRef]).trim() !== source || remoteMain(ocUrl) !== snapshot || remoteMain(target) !== previous) {
    throw new Error('核对期间分支已移动，请重新演练。');
  }
  // 已安装时复用自动生成的分支，避免命令行和 Sourcetree 各生成一条发布链。
  const installed = git(['config', '--bool', '--get', 'jobs.giteeSnapshot.enabled'], { allowMissing: true })?.trim() === 'true';
  let commit;
  if (installed) {
    commit = git(['rev-parse', '--verify', snapshotRef]).trim();
    if (!isAncestor(previous, commit) || git(['rev-parse', `${commit}^{tree}`]).trim() !== tree) {
      throw new Error('本地快照尚未同步。请检查码云跟踪引用和 OC 指针，再执行 GiteeSnapshot.mjs --sync。');
    }
  }
  if (installed ? commit === previous : tree === git(['rev-parse', `${previous}^{tree}`]).trim()) {
    console.log(`码云 main 已发布此版本 ${previous}`);
    return;
  }
  commit ??= git(['commit-tree', tree, '-p', previous, '-m', releaseBody(source, development, snapshot)]).trim();
  console.log(`码云发布提交 ${commit}`);
  push(installed && !useHttps ? '码云' : target, installed ? snapshotRef : commit, dryRun);
  if (!dryRun && remoteMain(target) !== commit) {
    throw new Error('推送后码云 main 与发布提交不一致，请核对远端状态。');
  }
  if (installed && useHttps && !dryRun) {
    git(['update-ref', trackingRef, commit, previous]);
  }
}

export {
  git, mainRef, snapshotRef, trackingRef, ocPath, readme, readmeMode, readManifest, render, checkSource,
  remoteMain, giteeTargets, ocPointer, checkOcTrees, releaseBody, verifyPrevious, writeGiteeTree, isAncestor,
};

async function main(args) {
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
    if (process.platform === 'win32') {
      (await import('../GitHealth.mjs')).ensureWindowsGit({ localOnly: options.includes('--dry-run') });
    }
    publish(platform, options.includes('--dry-run'), options.includes('--https'));
  } else {
    throw new Error(usage);
  }
}

if (standalone) {
  try {
    await main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
