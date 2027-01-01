# <span id="前言">JobsBaseConfig 双站发布与 README 链接过滤器</span>

![Jobs出品，必属精品](https://picsum.photos/1500/400)

## 🔥 前言

> 当前总行数：42（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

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

在 Windows 显式执行 `--install`、`--sync`、`--uninstall` 或实际命令行推送时，会先[检查 Git for Windows](../README.md#publish)，缺失则安装，旧版升级至官方最新稳定版。离线检查、预览、演练、过滤器和已安装的钩子不会安装或升级软件。

### 1. 在 [**Sourcetree**](https://www.sourcetreeapp.com/) 工具栏推送

始终在 `main` 开发、提交和拉取。安装后直接点仓库窗口上方的「推送」，按下表核对勾选行，取消「全选」和「推送所有标签」，再点「确定」。保留跟踪设置，不要强推。

| 推送到仓库 | 只勾选本地分支 | 远程分支 | 内容 |
| --- | --- | --- | --- |
| `GitHub` | `main` | `main` | 完整开发历史 |
| `码云` | `Gitee@snapshot` | `main` | 码云版 README 和 OC 老工程快照指针 |

不需要检出 `Gitee@snapshot`。如果安装时推送窗口已经打开，取消后重新打开。不要把本地 `main` 直推到码云，也不要将 `码云/main` 合入开发分支。两站提交号不同是正常的。

### 2. 安装、检查和撤回

每个新克隆都需要[安装本仓钩子](./GiteeSnapshot.mjs)。请先在父仓配置 `GitHub` 和 `码云`，检出完整的 `main` 并初始化 OC 老工程。父仓和 OC 老工程都要获取过各自的 `码云/main`，保留上次发布对应的开发提交。以下命令在父仓根目录执行。

| 命令 | 用途 |
| --- | --- |
| `node .Scripts/ReadmeLinks.mjs/GiteeSnapshot.mjs --install` | 联网核对父仓与 OC 远端，备份本地配置并复用码云上的发布提交。已有钩子或不兼容的设置会阻止安装 |
| `node .Scripts/ReadmeLinks.mjs/GiteeSnapshot.mjs --check` | 离线检查本地分支、钩子、配置、文件树与待推快照数。无参数时同此命令 |
| `node .Scripts/ReadmeLinks.mjs/GiteeSnapshot.mjs --sync` | 根据已提交的 `main` 补同步。只在发布内容变化时生成新的本地快照 |
| `node .Scripts/ReadmeLinks.mjs/GiteeSnapshot.mjs --uninstall` | 核对远端后撤回本工具安装的钩子、配置和本地快照分支。有未发布快照时停止，不改远端 |

Git 公共元数据目录中的 `jobs-gitee-main/` 保存运行副本和安装前配置。钩子不会执行工作区里尚未提交的脚本。升级时先确认快照已发布，再撤回并重新安装。

`post-commit`、`post-merge` 和 `post-rewrite` 在提交、合并或改写后离线同步，不会自动推送。钩子只读取提交对象，保留工作区和暂存区。快照按生成顺序逐次续接，修改提交不会删除先前快照。推送前请在历史中审查所有待推版本。

`pre-push` 保护推送方向、目标、标签及快照内容。有待推更新时还会联网核对 OC 码云 `main`。如果 OC 提交尚未发布，请先核对并发布对应的 OC 快照，获取 OC 的 `码云/main` 后在父仓执行 `--sync` 和 `--check`。提交后的钩子失败不会撤回已完成的开发提交。

### 3. <span id="cli">命令行备用入口</span>

已安装时，`push-gitee` 和 Sourcetree 共用同一个本地快照。未安装时，命令行仍可从已提交的 `main` 准备发布提交。带 `--dry-run` 的命令联网演练，可能下载缺失对象或产生未引用的本地对象。去掉该参数会直接推送，无需二次确认。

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

## 三、<span id="snapshot">码云快照与停止条件</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

- [发布脚本](./ReadmeLinks.mjs)从已提交的 [.gitmodules](../../.gitmodules) 读取 OC 老工程的相对地址 `../JobsOCBaseConfigDemo.git`，按码云父仓地址解析到同一组织。脚本只核对 OC 的 `main`，不使用默认分支 `byPods`。比较对象是父仓固定的开发提交和远端快照的完整文件树，与子仓当前检出的版本无关。
- 脚本复核码云上一次发布对应的开发提交、根 README 和 OC 指针。兼容只转换 README 的旧发布和只修复 OC 指针的提交。检测到独立改动、找不到来源提交或缺少校验所需的子仓历史时，先核实差异并补齐相应历史，再重新演练。
- OC 文件树不一致时停止。请先核对父仓固定的版本，再单独同步 OC 老工程快照。父仓发布器不会替你推送子仓、重建快照或发布标签。
- 临时索引只替换开发提交中的根 README 和 OC 指针。其他文件和子模块指针逐项沿用开发版本。发布树相同时复用已有快照。首次从 `码云/main` 续接，后续每份快照只以上一份快照为父提交。发布说明中的 `Source-Commit` 记录父仓开发提交，`Development-Commit` 和 `Gitee-Snapshot` 分别记录 OC 开发提交和码云快照。仅改提交说明时可以复用相同文件树，仍须保留原 `Source-Commit` 对象供核验。
- 发布前复查分支，普通快进推送后回读码云 `main`。终端输出提交号和核对结果，不另存日志，不切换分支或改写工作区及暂存区。遇到并发更新或推送结果不明确时，先重新演练确认远端状态。

## 四、<span id="tests">隔离回归</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[回归测试](./ReadmeLinks.test.mjs)在临时目录创建开发仓及本地裸仓，只允许文件协议。覆盖安装撤回、旧发布续接、同树复用、部分暂存、改写、合并、推送方向、标签保护及 OC 指针校验。

```shell
node --test ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.test.mjs
```

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
