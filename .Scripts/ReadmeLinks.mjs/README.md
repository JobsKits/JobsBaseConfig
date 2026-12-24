# <span id="前言">JobsBaseConfig 双站发布与 README 链接过滤器</span>

![Jobs出品，必属精品](https://picsum.photos/1500/400)

## 🔥 前言

> 当前总行数：26（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

## 一、预览项目链接 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

在父仓根目录运行，使用支持 `--attr-source` 的 [**Git**](https://git-scm.com/) 和 [**Node.js**](https://nodejs.org) 20 及以上版本。预览读取当前 [README.md](../../README.md) 并将整份 [**Markdown**](https://markdown.cn) 输出到终端，不联网。

```shell
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs preview github
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs preview gitee
```

维护项目表时只写「项目仓库」「本地目录与 README」两列。源文档填写 [**GitHub**](https://github.com) 的项目与 README 链接，实际 [**Gitee**](https://gitee.com) 仓库地址登记在 [remotes.json](./remotes.json)。OC 两个版本对外按 `main` 和 `byPods` 分支表示。

父仓根 [README.md](../../README.md) 由 [目录过滤器](../../.jobs-markdown-toc/README.md) 管理。本地保留 `[toc]`，整文件暂存时生成可展开的目录，检出时恢复标签。预览命令先生成同一份目录，再转换项目表，不改磁盘文件。

两种发布入口只在计算 README 对象时叠加站点映射。提交中须已包含与标题一致的折叠目录和 `filter=jobs-markdown-toc` 属性。GitHub 版校验源文档，Gitee 版改用实际仓名及同平台链接，并去掉 GitHub 专有的工作流链接。Gitee 版保留已记录的运行结果。发现其它跨站引用时，命令报出文档问题并停止。

父仓标题下的徽标写在同一行，徽标之间用空格分隔，页面按可用宽度自动换行。GitHub 版展示全部徽标。Gitee 版保留项目导航等通用徽标，仅从封面前的纯徽标行中移除图片地址以 `https://img.shields.io/github/` 开头的徽标。移除 `github-only:start` 和 `github-only:end` 之间的持续集成章节后，脚本会重算目录。预览时确认两版都能从导航进入项目表。

## 二、<span id="publish">发布父仓</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

只维护一个本地 `main`，日常从 GitHub 拉取。先审查并提交，再按目标选择命令。两个入口都读取本地 `main` 已提交的正文和映射。带 `--dry-run` 的命令联网演练，可能下载缺失对象或产生未引用的本地对象。去掉该参数会直接推送，无需二次确认。

发布到 `GitHub/main` 时，校验根 README 后直接推送开发提交。

```shell
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs push-github --dry-run
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs push-github
```

发布到 `码云/main` 前，先确认已初始化 `JobsBaseConfig@JobsOCBaseConfigDemo`，且 OC 老工程的码云 `main` 已有与父仓所引用开发版本对应的快照。若只更新官网或文档，无需重发内容相同的子仓。

```shell
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs push-gitee --dry-run
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs push-gitee
```

需要使用 Gitee 的 HTTPS 凭据时，可在任一 Gitee 发布命令后加 `--https`。该选项只对当前命令的父仓和 OC 仓换用 HTTPS，保留仓库路径和本机配置。远端 `码云` 须有唯一推送地址，并与仓库映射一致。若命中 `pushInsteadOf`，脚本会停止，避免核对与推送使用不同的仓库。

**不要直接执行 `git push 码云 main`、强推或把码云分支合入开发分支。** [**Sourcetree**](https://www.sourcetreeapp.com/) 的普通推送直接发送已有提交，无法转换子模块指针。两端的 OC 提交号可以不同，必须各自能从对应站点检出。

## 三、<span id="snapshot">码云快照与停止条件</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

- [发布脚本](./ReadmeLinks.mjs)从已提交的 [.gitmodules](../../.gitmodules) 读取 OC 老工程的相对地址 `../JobsOCBaseConfigDemo.git`，按码云父仓地址解析到同一组织。脚本只核对 OC 的 `main`，不使用默认分支 `byPods`。比较对象是父仓固定的开发提交和远端快照的完整文件树，与子仓当前检出的版本无关。
- 脚本复核码云上一次发布对应的开发提交、根 README 和 OC 指针。兼容只转换 README 的旧发布和只修复 OC 指针的提交。检测到独立改动、找不到来源提交或缺少校验所需的子仓历史时，先核实差异并补齐相应历史，再重新演练。
- OC 文件树不一致时停止。请先核对父仓固定的版本，再单独同步 OC 老工程快照。父仓发布器不会替你推送子仓、重建快照或发布标签。
- 临时索引只替换开发提交中的根 README 和 OC 指针。其他文件和子模块指针逐项沿用开发版本。发布树相同时直接结束。生成新版本时，唯一父提交是码云父仓当前的 `main`。发布说明中的 `Source-Commit` 记录父仓开发提交，`Development-Commit` 和 `Gitee-Snapshot` 分别记录 OC 开发提交和码云快照。换机发布前，确认本地 `main` 包含上次的 `Source-Commit`。
- 发布前复查分支，普通快进推送后回读码云 `main`。终端输出提交号和核对结果，不另存日志，不切换分支或改写工作区及暂存区。遇到并发更新或推送结果不明确时，先重新演练确认远端状态。

## 四、<span id="tests">隔离回归</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[回归测试](./ReadmeLinks.test.mjs)在临时目录创建开发仓和两个本地裸仓，只允许文件协议。覆盖旧修复续接、重复发布、快照变化、独立改动保护和暂存区保留。

```shell
node --test ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.test.mjs
```

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
