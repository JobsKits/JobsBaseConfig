# JobsBaseConfig

[![collection · Demo Projects](https://img.shields.io/badge/collection-Demo%20Projects-0369a1?logo=git&logoColor=white)](#submodule-quick-look) [![Android · main](https://img.shields.io/github/actions/workflow/status/JobsKits/JobsBaseConfig/android-native-demo-build.yml?branch=main&label=Android&logo=githubactions&logoColor=white)](https://github.com/JobsKits/JobsBaseConfig/actions/workflows/android-native-demo-build.yml?query=branch%3Amain) [![HarmonyOS · main](https://img.shields.io/github/actions/workflow/status/JobsKits/JobsBaseConfig/harmony-native-demo-build.yml?branch=main&label=HarmonyOS&logo=githubactions&logoColor=white)](https://github.com/JobsKits/JobsBaseConfig/actions/workflows/harmony-native-demo-build.yml?query=branch%3Amain) [![RN · main](https://img.shields.io/github/actions/workflow/status/JobsKits/JobsBaseConfig/rn-demo-build.yml?branch=main&label=RN&logo=githubactions&logoColor=white)](https://github.com/JobsKits/JobsBaseConfig/actions/workflows/rn-demo-build.yml?query=branch%3Amain) [![uni-app · main](https://img.shields.io/github/actions/workflow/status/JobsKits/JobsBaseConfig/uni-app-demo-build.yml?branch=main&label=uni-app&logo=githubactions&logoColor=white)](https://github.com/JobsKits/JobsBaseConfig/actions/workflows/uni-app-demo-build.yml?query=branch%3Amain) [![Web · main](https://img.shields.io/github/actions/workflow/status/JobsKits/JobsBaseConfig/web-demo-build.yml?branch=main&label=Web&logo=githubactions&logoColor=white)](https://github.com/JobsKits/JobsBaseConfig/actions/workflows/web-demo-build.yml?query=branch%3Amain) [![GitHub Stars](https://img.shields.io/github/stars/JobsKits/JobsBaseConfig?style=flat&logo=github&logoColor=white&color=a66c00)](https://github.com/JobsKits/JobsBaseConfig) [![GitHub Forks](https://img.shields.io/github/forks/JobsKits/JobsBaseConfig?style=flat&color=2563a9)](https://github.com/JobsKits/JobsBaseConfig/forks) [![未关闭的 Issue](https://img.shields.io/github/issues/JobsKits/JobsBaseConfig?color=c05621)](https://github.com/JobsKits/JobsBaseConfig/issues) [![开放的 PR](https://img.shields.io/github/issues-pr/JobsKits/JobsBaseConfig?label=PRs&color=6554b9)](https://github.com/JobsKits/JobsBaseConfig/pulls) [![最近提交](https://img.shields.io/github/last-commit/JobsKits/JobsBaseConfig?color=b43671)](https://github.com/JobsKits/JobsBaseConfig/commits/main/) [![GitHub 统计的语言数](https://img.shields.io/github/languages/count/JobsKits/JobsBaseConfig?color=0f766e)](https://github.com/JobsKits/JobsBaseConfig) [![GitHub 统计的代码大小](https://img.shields.io/github/languages/code-size/JobsKits/JobsBaseConfig?color=0369a1)](https://github.com/JobsKits/JobsBaseConfig/tree/main) [![许可证](https://img.shields.io/github/license/JobsKits/JobsBaseConfig?color=31783f)](./LICENSE)

![Jobs出品，必属精品](./.github/assets/JobsBaseConfig.gif)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、获取工程与阅读文档](#checkout-guide)
  - [1.1、本地目录与发布目录](#markdown-toc-sync)
  - [1.2、只拉取与维护子模块](#readonly-submodule-mode)
  - [1.3、下载缓存与断点恢复](#download-resume-cache)
  - [1.4、完成标记与网络重试](#download-complete-marker)
  - [1.5、直属项目仓库](#submodule-quick-look)
  - [1.6、子模块克隆地址](#submodule-clone-addresses)
- [二、项目白皮书](#jobs-toc-heading-9)
- [三、Git 子模块脚本](#submodule-scripts)
  - [【MacOS】⏬下载配置当前Git子模块（可向下同步递归）.command](#jobs-toc-heading-11)
  - [【MacOS】🧭更新引用Git父仓=\>子仓.command](#jobs-toc-heading-12)
  - [【MacOS】🧾更新gitmodules.command](#jobs-toc-heading-13)
  - [ReadmeLinks.mjs](#jobs-toc-heading-14)
- [四、iPad、Android 平板、鸿蒙平板与 iPhone Duo](#iphone-duo)
  - [4.1、按平板选择工程](#tablet-support)
  - [4.2、iPhone Duo 折展与窗口变化](#duo-window)
- [五、WebSocket 局域网联调](#websocket-lan-chat)
- [六、各工程自动巡检](#app-inspection)
- [七、子仓 Codex Skills](#project-codex-skills)
- [八、持续集成 GitHub Actions](#github-actions)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：220（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

[**JobsBaseConfig 官网**](https://jobskits.github.io/JobsBaseConfig/) · [官网说明](./.官网/README.md) · [部署记录](https://github.com/JobsKits/JobsBaseConfig/actions/workflows/website-pages.yml)

**[Unity、网页与 Flutter 交互示例](./.Scripts/README.md#bridge-demo)**　从[工程卡片](./.官网/index.html#tools)进入各端官网，或在 App 首页搜索 `Unity`、`Flutter`。桌面版按 `⌘5`。在 Web 标签点「发送 +1」看宿主回执。切到引擎标签，连接示例构建后再点一次，可对照引擎返回值与宿主累计条数。已有原生入口和 Flutter 自身的演示见[各端入口与实测范围](<./.项目相关报告/大前端 Demo 聚合与本地公共包巡检.md#engine-bridge>)。

JobsBaseConfig 汇集同一组功能在不同技术栈中的实现。[项目官网目录](./.官网/index.html#tools)收录 15 个直属子仓的 16 个工程，其中 iOS Objective-C 分为 `main` 和 `byPods`。「Apple」汇集 4 个 iOS 工程和 3 个独立的 MacOS 桌面工程。搜 `MacOS` 可单独查看桌面实验与组件。[平板运行入口](#tablet-support)按设备列出可用工程和验证范围。要复现父仓的一次构建，请以当次提交锁定的子模块版本为准。

**[MacOS](https://www.apple.com/macos/) 原生桌面靶场**　[Swift + AppKit](./JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo/README.md) · [SwiftUI](./JobsBaseConfig@JobsMacOSSwiftUIBaseConfigDemo/README.md) · [Objective-C + AppKit](./JobsBaseConfig@JobsMacOSOCBaseConfigDemo/README.md)

三个文件夹可分别复制、编译和运行。目录沿用 iOS Swift 工程的布局，Xcode 工程、同名源码目录、组件目录和 `Scripts/` 并列。OC 工程只引用自己的 `JobsOCModules/`，Swift 和 SwiftUI 各自使用 `JobsSwiftModules/`，可对照窗口布局、文件面板、剪贴板和菜单栏的实现。每个工程都有独立的项目官网和组件官网，支持 SwiftPM、解耦的 CocoaPods 依赖清单和 Fastlane。

## 一、<span id="checkout-guide">获取工程与阅读文档</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

**运行 [Fastlane 本地任务](./.Scripts/fastlane/README.md)**　双击 [macOS 总入口](./.Scripts/fastlane/【MacOS】🚀Fastlane.command/【MacOS】🚀Fastlane.command)或 [Windows 总入口](./.Scripts/fastlane/【WindowsOS】🚀Fastlane.ps1/【WindowsOS】🚀Fastlane.cmd)，选工程后再选环境检查、版本读取、测试或构建。Windows 覆盖 9 个非 Xcode 工程。macOS 另可选择 `OC` 主工程源码版、`OCByPods` 独立本地 Pod 版、`Swift` 和 `SwiftUI`，以及 `MacOSSwift`、`MacOSSwiftUI`、`MacOSOC`。单独检出时，使用对应工程 `Scripts/fastlane/` 内的同名入口。

先看 [15 个直属项目仓库](#submodule-quick-look)。父仓的[官网源码](./.官网/)、[项目报告](./.项目相关报告/)、[管理脚本](./.Scripts/)和[子仓配置笔记](./.子Git配置.md)均以点开头。在 Finder 中按 `⌘⇧.` 可切换显示。子仓下载、关联修复与清单补缺见[Git 子模块脚本](#submodule-scripts)。

### 1.1、<span id="markdown-toc-sync">本地目录与发布目录</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[父仓目录过滤器](./.jobs-markdown-toc/README.md)只处理[清单](./.jobs-markdown-toc/manifest.json)内的文件。本地编辑保留独占行 `[toc]`；整文件暂存时由 [**Git**](https://git-scm.com/) 过滤器生成按标题层级缩进、默认收起的可折叠目录，正常提交推送后供远端展示。下载入口逐仓检查已生效的 `filter.jobs-markdown-toc` 配置，再决定是否恢复当前工作区；父仓配置不能代替子仓配置。

| 本仓配置与工具 | 同步入口处理 | 结果与依赖 |
| --- | --- | --- |
| 已有有效目录过滤器 | 执行本仓 `.jobs-markdown-toc/MarkdownToc.mjs restore`，再执行 `verify`；已有工作树即使没有新提交，也显式恢复当前正文 | 需要可用的 [**Node.js**](https://nodejs.org) 和完整目录工具；保留正文及原暂存语义 |
| 未配置有效目录过滤器 | 明确跳过目录恢复，不自动安装、注册或改写 Git 配置 | 不额外依赖 Node.js；跳过不代表已有生成目录已恢复为 `[toc]` |
| 已有有效过滤器，但缺少 Node.js / 工具，或还原、验证失败 | 报出具体仓库并停止本轮同步 | 处理该仓配置或工具后重试，不能将本轮视为全部成功 |

默认只拉取的首次克隆先以 `--no-checkout` 复制已预检对象，记录真实远端地址后才首次安全检出，让按真实 URL 匹配的机器过滤器有机会生效；不会为此再次联网获取未经预检的提交。已有生成目录的恢复以当前磁盘正文为来源，不从旧 `HEAD` 或暂存区覆盖正文，也不自动暂存、提交或推送。当前机器尚未注册或换机后没有有效配置时，仍按表中“跳过”处理，不能承诺首次落盘已经是 `[toc]`。

### 1.2、<span id="readonly-submodule-mode">只拉取与维护子模块</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

用途、维护菜单、子仓多选和同步深度统一使用 [**fzf**](https://formulae.brew.sh/formula/fzf)。两种模式启动前都需已有可用 fzf，缺失或损坏时安全停止并提示修复，不自动退回数字菜单。维护菜单按 `←` 返回用途页，子仓与深度页按 `←` 返回维护菜单；返回后保留当前深度并恢复菜单位置。子仓多选用回车勾选 / 取消、空格确认、`Ctrl+A` 全选、`Ctrl+D` 清空；空选不启动同步，`Esc` / `Ctrl+C` 取消本轮。返回只改变后续选择，已经完成的父仓更新不会撤销。

| 启动选择 | 版本依据 | 是否写入父仓提交 |
| --- | --- | --- |
| 只拉取，默认 | 更新当前父仓明确的远程上游，再逐层跟随子仓目标分支最新提交，保持本地跟踪分支 | 不暂存、不提交、不推送 |
| 维护子模块，显式选择 | 按本仓清单及原有菜单，把所选子树更新到各自远端目标分支最新 | 沿用 `AUTO_PARENT_COMMIT` / `AUTO_PARENT_PUSH` 原有开关 |

启动第一屏显示同步策略版本 `2026.10.27-audited`。新电脑须先取得并运行带此版本号的入口；另一台电脑上的本地修改不会自动更新到新电脑。任一仓库拉取、分支切换或递归校验失败时，本轮不能视为全部完成；处理日志中的具体路径后重新运行。

只拉取模式从脚本所在仓库向下递归处理全部已登记子模块；不向上处理，不使用清单新增关联，也不把子仓最新提交自动提交回父仓。各层优先使用直接父仓 `.gitmodules` 的显式 `branch`，`.` 继承该层计划更新后的直接父仓分支；未配置时读取该子仓远端默认分支。首次下载和已有游离 HEAD 都会恢复或创建对应本地跟踪分支，获取最新提交并快进；成功结束时子仓显示实际分支名。每层相对 URL 随当前父仓的下载线路解析。只拉取模式使用系统 Git、zsh、Perl 等现有工具；仅命中有效目录过滤器时另需 Node.js 和该仓完整目录工具，外层用途选择仍需 fzf；只拉取不需要 Homebrew。

子仓源码、未跟踪内容、已暂存 gitlink、未完成操作或本地独有提交会报出具体路径并停止；不会强制覆盖或丢弃独有的游离提交，父仓 `YES` 不扩散到子仓。当前父仓自己的源码改动或本地独有提交，仍须红字列明并精确输入 `YES` 才舍弃。目标分支不存在、远端默认分支无法确定或最新提交获取失败时，停止并报告对应仓库与来源；不会把旧 gitlink SHA 当作最新分支结果。

只拉取模式在入口仓已有本地分支时仍要求明确上游。入口仓自身处于游离 HEAD 时，先使用直接父仓 `.gitmodules` 的显式 `branch`，`.` 继承直接父仓当前分支；无配置时读取 `origin` 或唯一远端的默认分支。已有目标本地分支须明确跟踪所选远端的同名分支；先获取最新提交，预检整棵子树与提交历史，并复查确认期间的状态，再恢复或创建本地跟踪分支。入口源码未提交、需继承分支时直接父仓同样游离、目标不明、目标分支无法快进或存在未受引用保护的独有游离提交时停止；普通父仓的 `YES` 不授权舍弃这些提交。

`REMOTE_NAME` 等原有清单参数只用于维护模式。设置 `DRY_RUN=1` 时，默认只拉取会停止并提示选择维护演练，不能忽略演练标志后执行真实更新。未初始化但存在旧 Git 缓存的空工作树须先恢复，脚本不会覆盖缓存内索引或独有提交。

下文关于清单新增、多选、可切换同步深度、目录清理及自动提交的既有流程，均指显式选择的**维护模式**。只拉取模式默认向下递归到分支最新，不使用这些写入父仓的开关；子仓最新提交与父仓 gitlink 可能不同，父仓会显示待审阅的子模块指针改动。两种模式都保留各仓独立清单和来源显示；两种模式均使用本次私有随机日志，终端会输出实际路径。

### 1.3、<span id="download-resume-cache">下载缓存与断点恢复</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

只拉取与维护模式都会复用已有工作树。首次下载先把目标分支获取到持久裸对象库，再在实际 Git 元数据目录内的本次临时目录以 `--no-checkout` 复制对象、设置真实远端、检出并核验固定提交；全部成功后才移入经过复检的空目标目录。获取或检出失败时只清理本次临时目录，保留持久缓存供重跑使用，不把半成品工作树留在目标位置，不覆盖已有非空目录。已有条件过滤器仍在真实远端配置完成后的首次检出参与转换，不额外联网获取未经预检的提交。

缓存位于实际 Git 目录内的 `jobs-download-cache/v1/<路径与来源哈希>.git`：只拉取统一使用入口仓的 Git 目录，维护模式逐层使用当前父仓的 Git 目录。路径、配置来源与实际展开来源共同区分缓存；成功、失败和正常中断后均保留，不自动清空，所占磁盘空间会持续保留。中断只留下本工具的空缓存目录时可以重新初始化；不明或非空冲突目录保留并停止，不借恢复删除用户内容。

需要同步时正常获取最新分支，已完整下载的对象参与增量协商；后续某仓失败不会清除前面已下载成功的准备对象。**这不是半截 pack 按字节续传**：当前尚未完整接收的 pack 仍可能重新传输。只拉取的首次下载使用 `--depth=1`；维护模式沿用 `SUBMODULE_SHALLOW_CLONE`、`SUBMODULE_DEPTH` 和 `SUBMODULE_FETCH_TAGS`。已有完整仓不改成浅仓，已有工作树更新不重新设置浅克隆深度；浅克隆主要减少历史，当前工作文件中的大包仍须下载。

### 1.4、<span id="download-complete-marker">完成标记与网络重试</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

每次运行先用 `ls-remote` 查询目标分支的远端最新提交，再核对该仓实际 Git 目录中的 `jobs-download-complete`。标记记录来源签名（包含配置来源与实际展开 URL 的哈希）、目标分支和已完成提交；本地 `HEAD`、当前分支、远端提交和标记全部匹配，并通过源码风险检查，默认才跳过**当前仓库**的下载与检出。来源哈希避免把带凭据的原始地址写进完成标记。

| 检查结果 | 当前仓库的处理 |
| --- | --- |
| 标记匹配远端最新提交，本地分支 / `HEAD` 和源码状态也符合，且使用默认不取 tags 策略 | 跳过当前仓下载与检出，仍核对或补齐子模块登记、`active` 和 `absorbgitdirs` 元数据归集，再独立检查所选范围内的后代。 |
| 标记不存在、来源 / 分支 / 提交改变，或本地状态与标记不一致 | 进入正常同步及既有风险检查，成功核验后才写入或更新标记。 |
| 已经是最新代码，但此前没有完成标记 | 正常同步一次，核验成功后建立标记，后续运行才可按标记跳过。 |
| 查询远端、下载、检出或核验失败 | 不写本轮成功标记；保留失败状态和下载缓存，处理具体原因后重跑。 |

父仓标记只表示该仓完成，**不表示整棵子树完成**；每个后代仍独立查询与核对。标记不会放宽源码、暂存内容、分叉或独有提交的保护，也不会跳过必要的本地登记修复；发现风险仍按原有门禁停止或确认。维护模式中 `SUBMODULE_FETCH_TAGS=0` 为默认省流量策略；显式设为 `1` 时，每次仍同步 tags，目标分支 `HEAD` 没变也不能被完成标记跳过。完成标记和下载缓存都在 Git 元数据目录内，不生成源码文件或自动提交。

需要强制重新同步某个仓库时，先停止该下载任务，在该仓执行下面的只读命令定位标记，然后只移除这个 `jobs-download-complete` 文件；保留 `modules/`、索引、对象缓存和其它 Git 元数据。移除某个仓的标记只影响该仓，后代仍按各自标记检查：

```shell
git rev-parse --git-path jobs-download-complete
```

| 环境变量 | 默认值 | 允许范围 | 作用 |
| --- | --- | --- | --- |
| `JOBS_DOWNLOAD_TIMEOUT` | `900` | `1–86400` | 单次 Git 网络命令总时限，单位秒；超时终止该命令及其子进程。 |
| `JOBS_DOWNLOAD_ATTEMPTS` | `3` | `1–10` | `clone` / `fetch` / 远端查询遇网络错误时的最多尝试次数，包含首次。 |
| `JOBS_DOWNLOAD_RETRY_DELAY` | `2` | `0–60` | 重试等待基数，默认两次分别等待 2、4 秒；`0` 表示不等待。 |
| `JOBS_DOWNLOAD_LOW_SPEED_LIMIT` | `1024` | `1–1000000000` | HTTP / HTTPS 低速阈值，单位字节 / 秒。 |
| `JOBS_DOWNLOAD_LOW_SPEED_TIME` | `60` | `1–3600` | 持续低于阈值达到此秒数后终止该次传输。 |

参数须为对应范围内的十进制整数，空值、表达式和越界值会停止执行。认证、权限、分支不存在和本地仓库错误保留失败状态，按日志处理后重跑；`pull` 不自动重复合并 / rebase，`push` 不使用下载重试包装。参数只影响本次脚本及其 Git 子进程，不修改全局 HTTP 或代理配置。同一入口通过共用锁阻止并行运行；异常强制结束留下锁时，须先确认旧进程已经退出再处理日志指明的锁目录。

维护模式在父仓工作区可拉取时，只精确 `fetch` 当前目标分支一次，固定本次远端跟踪目标，再在本地 `rebase` 到该目标；不会为了同一次父仓更新再发起 `pull` 的第二次网络获取。远端获取失败或 rebase 冲突会停止本轮，不继续处理子仓。父仓存在未提交内容时继续按原有策略跳过父仓拉取，具体风险与后续所选子仓分别检查。

脚本是可单独复制的完整入口：共享函数在本文件内只维护一份，只拉取流程按明确白名单导出所需函数到独立 zsh 子进程，不依赖外置支持库。两种模式的外层用途选择均要求已有健康的 fzf；只拉取不需要 Homebrew，维护模式仅在 fzf 修复确需且确认后使用 Homebrew，不为拉代码批量升级全部已安装软件。

两种模式的日志都在系统临时目录中使用本次唯一的随机文件名，权限为 `600`；以终端打印的“本次日志”或“日志”完整路径为准，不根据固定名称猜测。来源和诊断按既有规则脱敏。缓存、临时检出目录与完成标记放在 Git 元数据目录内，不进入源码或提交。

在本 README 所在目录运行，下面把单次时限放宽到 30 分钟，其余参数使用默认值；普通使用仍可直接双击脚本。网络慢但持续有数据时可适当提高总时限，避免完整大包尚未传完就达到时限：

```shell
JOBS_DOWNLOAD_TIMEOUT=1800 \
  /bin/zsh './.Scripts/【MacOS】⏬下载配置当前Git子模块（可向下同步递归）.command'
```

终端来源块后会显示 `下载缓存（重跑复用已完成对象）` 及其实际路径。这里的下载对象缓存与 `modules/` 中已有子模块的索引、配置和历史不同；后者仍按原有归属及索引保护规则处理，不能为重试删除它们。

维护模式补齐或新增登记时，不自动写入 `branch = main`；已有 `branch` 与缺省状态均保留。显式 `branch` 严格指定目标分支，`.` 继承直接父仓分支；未配置时跟随子仓远端默认分支。目标不存在、直接父仓分支无法确定或远端默认分支无法确定时停止。

### 1.5、<span id="submodule-quick-look">直属项目仓库</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

父仓通过 Git 子模块管理 15 个项目。下表按当前托管平台展示 15 个仓库，项目名进入仓库，目录名打开 README。桌面工程的本地预览入口单列在下方。

<!-- jobs-readme-links:start -->

| 项目仓库 | 本地目录与 README |
| --- | --- |
| [JobsAndroidJavaBaseConfigDemo](https://github.com/JobsKits/JobsAndroidJavaBaseConfigDemo) | [`JobsBaseConfig@JobsAndroidJavaBaseConfigDemo`](https://github.com/JobsKits/JobsAndroidJavaBaseConfigDemo/blob/main/README.md) |
| [JobsAndroidKotlinBaseConfigDemo](https://github.com/JobsKits/JobsAndroidKotlinBaseConfigDemo) | [`JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo`](https://github.com/JobsKits/JobsAndroidKotlinBaseConfigDemo/blob/main/README.md) |
| [JobsFlutterBaseConfigDemo](https://github.com/JobsKits/JobsFlutterBaseConfigDemo) | [`JobsBaseConfig@JobsFlutterBaseConfigDemo`](https://github.com/JobsKits/JobsFlutterBaseConfigDemo/blob/main/README.md) |
| [JobsHarmonyOSArkTSBaseConfigDemo](https://github.com/JobsKits/JobsHarmonyOSArkTSBaseConfigDemo) | [`JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo`](https://github.com/JobsKits/JobsHarmonyOSArkTSBaseConfigDemo/blob/main/README.md) |
| [JobsHarmonyOSCangjieBaseConfigDemo](https://github.com/JobsKits/JobsHarmonyOSCangjieBaseConfigDemo) | [`JobsBaseConfig@JobsHarmonyOSCangjieBaseConfigDemo`](https://github.com/JobsKits/JobsHarmonyOSCangjieBaseConfigDemo/blob/main/README.md) |
| [JobsJavaScriptBaseConfigDemo](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo) | [`JobsBaseConfig@JobsJavaScriptBaseConfigDemo`](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/blob/main/README.md) |
| [JobsMacOSOCBaseConfigDemo](https://github.com/JobsKits/JobsMacOSOCBaseConfigDemo) | [`JobsBaseConfig@JobsMacOSOCBaseConfigDemo`](https://github.com/JobsKits/JobsMacOSOCBaseConfigDemo/blob/main/README.md) |
| [JobsMacOSSwiftBaseConfigDemo](https://github.com/JobsKits/JobsMacOSSwiftBaseConfigDemo) | [`JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo`](https://github.com/JobsKits/JobsMacOSSwiftBaseConfigDemo/blob/main/README.md) |
| [JobsMacOSSwiftUIBaseConfigDemo](https://github.com/JobsKits/JobsMacOSSwiftUIBaseConfigDemo) | [`JobsBaseConfig@JobsMacOSSwiftUIBaseConfigDemo`](https://github.com/JobsKits/JobsMacOSSwiftUIBaseConfigDemo/blob/main/README.md) |
| [JobsOCBaseConfigDemo](https://github.com/JobsKits/JobsOCBaseConfigDemo/tree/main) | [`JobsBaseConfig@JobsOCBaseConfigDemo`](https://github.com/JobsKits/JobsOCBaseConfigDemo/blob/main/README.md) |
| [JobsRNBaseConfigDemo](https://github.com/JobsKits/JobsRNBaseConfigDemo) | [`JobsBaseConfig@JobsRNBaseConfigDemo`](https://github.com/JobsKits/JobsRNBaseConfigDemo/blob/main/README.md) |
| [JobsSwiftBaseConfigDemo](https://github.com/JobsKits/JobsSwiftBaseConfigDemo) | [`JobsBaseConfig@JobsSwiftBaseConfigDemo`](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/blob/main/README.md) |
| [JobsSwiftUIBaseConfigDemo](https://github.com/JobsKits/JobsSwiftUIBaseConfigDemo) | [`JobsBaseConfig@JobsSwiftUIBaseConfigDemo`](https://github.com/JobsKits/JobsSwiftUIBaseConfigDemo/blob/main/README.md) |
| [JobsUniAppBaseConfigDemo](https://github.com/JobsKits/JobsUniAppBaseConfigDemo) | [`JobsBaseConfig@JobsUniAppBaseConfigDemo`](https://github.com/JobsKits/JobsUniAppBaseConfigDemo/blob/main/README.md) |
| [JobsVue3BaseConfigDemo](https://github.com/JobsKits/JobsVue3BaseConfigDemo) | [`JobsBaseConfig@JobsVue3BaseConfigDemo`](https://github.com/JobsKits/JobsVue3BaseConfigDemo/blob/main/README.md) |

<!-- jobs-readme-links:end -->

三个原生 MacOS 子仓各自维护 `main`。子模块使用 `../仓库名.git`，跟随父仓的托管平台和命名空间。私有仓库需要成员权限。常规开发先运行 `pod install --no-repo-update`，打开工程同名的 `.xcworkspace`。使用 Bazel 时，运行 `./build-macos.command --xcode --yes` 生成独立的 `*Bazel.xcodeproj`。

| 桌面工程与 README | 子模块目录 | 本地站点 |
| --- | --- | --- |
| [JobsMacOSSwiftBaseConfigDemo](./JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo/README.md) | [`JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo`](./JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo/) | [Swift + AppKit](./JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo/.官网/index.html) · [JobsSwiftModules](./JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo/JobsSwiftModules/.官网/index.html) |
| [JobsMacOSSwiftUIBaseConfigDemo](./JobsBaseConfig@JobsMacOSSwiftUIBaseConfigDemo/README.md) | [`JobsBaseConfig@JobsMacOSSwiftUIBaseConfigDemo`](./JobsBaseConfig@JobsMacOSSwiftUIBaseConfigDemo/) | [SwiftUI](./JobsBaseConfig@JobsMacOSSwiftUIBaseConfigDemo/.官网/index.html) · [JobsSwiftModules](./JobsBaseConfig@JobsMacOSSwiftUIBaseConfigDemo/JobsSwiftModules/.官网/index.html) |
| [JobsMacOSOCBaseConfigDemo](./JobsBaseConfig@JobsMacOSOCBaseConfigDemo/README.md) | [`JobsBaseConfig@JobsMacOSOCBaseConfigDemo`](./JobsBaseConfig@JobsMacOSOCBaseConfigDemo/) | [Objective-C + AppKit](./JobsBaseConfig@JobsMacOSOCBaseConfigDemo/.官网/index.html) · [JobsOCModules](./JobsBaseConfig@JobsMacOSOCBaseConfigDemo/JobsOCModules/.官网/index.html) |

### 1.6、<span id="submodule-clone-addresses">子模块克隆地址</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

同一命名空间下的同名兄弟仓可使用相对地址。从 `https://github.com/JobsKits/JobsBaseConfig.git` 克隆时，配置中的 `../JobsOCBaseConfigDemo.git` 解析到 `https://github.com/JobsKits/JobsOCBaseConfigDemo.git`，该目录检出 OC 项目的 `main` 分支。

`.gitmodules` 也可以登记完整克隆地址。它决定初始下载线路，项目表用于本站浏览。若需要改用本站子仓下载，在父仓设置 `git config --local submodule.<本地目录名>.url <本站克隆地址>`，然后检出对应子模块。目标子仓须包含父仓 gitlink 锁定的提交。

## <span id="jobs-toc-heading-9" data-jobs-toc="v2">二、项目白皮书 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

运行 Demo 的设备与电脑终端互发消息见 [WebSocket 局域网联调](#websocket-lan-chat)。

<strong id="jobs-mobile-db">跨端移动数据库</strong>　在各工程首页展开「数据库」，选择 [**JobsMobileDB**](./.项目相关报告/JobsMobileDB/README.md)。生成样例、离线发一条消息，再打开核对待发状态。重复确认后仍应只有一条已发送消息。[12 个子仓及独立 OC 新工程的入口、编译结果和实测记录](./.项目相关报告/JobsMobileDB/README.md#hosts)分别列出已验证能力与未验平台。

<strong id="jobs-remote-kits">屏幕共享与控制授权</strong>　在各工程搜索 [JobsRemoteKits](./.项目相关报告/JobsRemoteKits/README.md)。打开本机练习桌面，先点画面验证拒绝，再申请并允许控制，收回后再次点击应被拦截。12 个子仓和独立 OC 新工程共用同一份离线组件，各端实测范围分别记录。

独立媒体九宫格支持编辑、拖动换位与删除、图片／视频统一预览。各工程的「九宫格」与「朋友圈」入口和验收记录见 [跨端九宫格与朋友圈](<./.项目相关报告/大前端 Demo 聚合与本地公共包巡检.md#cross-platform-media-grid-20261204>)。

各工程的[自动巡检](#app-inspection)覆盖 iPhone 和 iPad 的真机与模拟器、Android、HarmonyOS 和浏览器等实际运行目标。每个工具独立操作对应工程，保存步骤、截图和结果，并附上手说明。

[父仓脚本目录](./.Scripts/README.md)内的 `.command` 入口先显示内置自述，标题和正文使用绿色，误输入时重新等待空回车；在终端按回车确认后才进入原有流程，按 `Ctrl+C` 取消。非彩色终端显示纯文本；没有可交互输入时停止，避免确认缺失后继续执行。

> 程序员是一个高消耗的职业，除了日常基本的业务开发以外，新事物的不断涌现也需要持续性的学习，所以是一件非常消耗精力的事；而且由于长期的高压、高情绪、熬夜，**会打乱人体内正常的内分泌节奏**，大概率也会逐渐的引发各种职业疾病。业内普遍认为程序员的**黄金年龄在25～35周岁**。那么，还是希望，在我们（亦或者是暂时性的）离开这个行业的时候，一定要为自己或者后人，留下点什么，算是这么多年的一个工作总结。此外，能最大化的辅助人，帮助其在极短的时间内去：<u>回忆/上手/学习/实验</u>这个编程语言下的工程项目。所以，此项目就一定是要结合商业需求去务实拓展，解决当前痛点。

跨端工程状态、OC `byPods` 分支与 Swift UIKit 双基准、本地包与源码可见性见[大前端 Demo 聚合与本地公共包巡检](<./.项目相关报告/大前端 Demo 聚合与本地公共包巡检.md>)。

[Demo 首页浮钟](<./.项目相关报告/大前端 Demo 聚合与本地公共包巡检.md#home-clock-20261213>)短按进入「世界时钟」，原地长按松手直接关闭，长按拖动可吸边。关闭后可在首页设置中重新开启。

各子仓的 Demo 源码按首页 Section 组织，统一从各仓的分组说明定位。 [本轮迁移与验证](<./.项目相关报告/大前端 Demo 聚合与本地公共包巡检.md#demo-sections-20261212>)

* 此项目名下管理了：
  * [**Flutter**](https://flutter.dev/)@[实例代码工程项目](https://github.com/JobsKits/JobsFlutterBaseConfigDemo)
  * **Objective-C** · [`main` 分支](https://github.com/JobsKits/JobsOCBaseConfigDemo/tree/main) · [`byPods` 分支](https://github.com/JobsKits/JobsOCBaseConfigDemo/tree/byPods)
  * [**Swift**](https://www.swift.org/) · [UIKit 工程](https://github.com/JobsKits/JobsSwiftBaseConfigDemo) · [SwiftUI 工程](https://github.com/JobsKits/JobsSwiftUIBaseConfigDemo)
  * [**React Native**](https://reactnative.dev/)@[RN Demo 工程](https://github.com/JobsKits/JobsRNBaseConfigDemo/blob/main/README.md) · [编译回归](./.github/workflows/rn-demo-build.yml)
  * [**JavaScript**](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)@[独立 Web Demo 工程](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/blob/main/README.md) · [编译回归](./.github/workflows/web-demo-build.yml)
  * [**Vue 3**](https://cn.vuejs.org/)@[独立 Web Demo 工程](https://github.com/JobsKits/JobsVue3BaseConfigDemo/blob/main/README.md) · [编译回归](./.github/workflows/web-demo-build.yml)
  * [**Vue 3 + uni-app**](https://uniapp.dcloud.net.cn/)@[uni-app Demo 工程](https://github.com/JobsKits/JobsUniAppBaseConfigDemo/blob/main/README.md) · [编译回归](./.github/workflows/uni-app-demo-build.yml)
  * [**Android Java**](https://developer.android.com/)@[独立 Java Demo 工程](https://github.com/JobsKits/JobsAndroidJavaBaseConfigDemo/blob/main/README.md) · [编译回归](./.github/workflows/android-native-demo-build.yml)
  * [**Android Kotlin**](https://developer.android.com/kotlin)@[独立 Kotlin Demo 工程](https://github.com/JobsKits/JobsAndroidKotlinBaseConfigDemo/blob/main/README.md) · [编译回归](./.github/workflows/android-native-demo-build.yml)
  * [**HarmonyOS ArkTS**](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/start-with-ets-stage/)@[独立 ArkTS Demo 工程](https://github.com/JobsKits/JobsHarmonyOSArkTSBaseConfigDemo/blob/main/README.md) · [编译回归](./.github/workflows/harmony-native-demo-build.yml)
  * [**HarmonyOS 仓颉**](https://developer.huawei.com/consumer/cn/cangjie)@[独立仓颉 Demo 工程](https://github.com/JobsKits/JobsHarmonyOSCangjieBaseConfigDemo/blob/main/README.md) · [编译回归](./.github/workflows/harmony-native-demo-build.yml)

## 三、<span id="submodule-scripts">Git 子模块脚本</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

### <span id="jobs-toc-heading-11" data-jobs-toc="v2">[【MacOS】⏬下载配置当前Git子模块（可向下同步递归）.command](./.Scripts/【MacOS】⏬下载配置当前Git子模块（可向下同步递归）.command)</span><!-- jobs-toc:heading-end -->


> **目的：** 默认递归拉取已登记子模块目标分支的最新提交，保持本地跟踪分支；显式维护模式保留清单与登记能力。

- 启动时回车默认进入[只拉取模式](#readonly-submodule-mode)，先预检本地状态，再查询当前父仓及子仓目标分支最新提交，按完成标记判断跳过或同步；恢复已有游离 HEAD，不提交、不推送。
- 显式选择维护模式后，按以下原有清单和菜单流程处理。

* 确认自述后读取脚本清单、检查远端，尝试拉取父仓。
* 父仓有未提交改动：跳过父仓拉取，再检查所选子仓；远端获取失败或 rebase 冲突则停止本轮。
* 在主菜单选择同步范围；“切换同步深度”可在默认“向下递归”和“仅直属子模块”之间切换，当前深度适用于各同步动作。
  * 全量同步：逐项同步清单内全部目标，按目录状态复用或首次克隆。
  * 只更新已有：更新清单内已存在的子仓；一个都没有时转全量同步。
  * 指定子模块：回车勾选或取消，空格确认开始。
  * 添加地址：输入新仓地址和目录，本轮登记并同步。
* 补齐关联配置，检查并处理目标子仓目录。
  * 目录为空或缺失：首次克隆；已有有效 Git 工作区：保留目录、缓存及后代；默认按远端最新提交、完成标记与本地状态判断是否跳过当前仓，否则获取并快进。
  * 已有 `modules/` 缓存时先核验并恢复空工作区；非 Git 非空目录保护并停止。
  * 子仓有未提交、已暂存或未跟踪内容：红字加粗显示该仓绝对路径并循环等待；精确输入 `YES` 只放弃当前仓自己的未提交内容，或在外部处理后回车复检。其它输入继续复检；无交互或输入结束则停止。
* 拉取并快进到远端目标分支最新提交：优先使用该层 `.gitmodules` 显式 `branch`，`.` 继承直接父仓分支；未设置时读取该子仓远端默认分支；显式目标分支不存在时立即停止，不回退其它分支。
  * 已有目标本地分支只允许快进，领先远端或发生分叉时停止并保留本地提交；缺少目标分支时创建本地跟踪分支。
* 按当前深度同步：默认逐层读取所选子仓下的 `.gitmodules`，将已登记后代同步到各自远端目标分支最新提交；仅直属模式不下载或更新下层代码。
  * 只处理本层所选子树，不向上扫描，也不接管未登记的嵌套仓库。
  * 递归更新本层前先检查当前已有后代；各仓单独确认，子模块 HEAD 与父仓 gitlink 的普通差异不作为源码未提交反复提示。
  * `YES` 清理仅作用于当前仓：`reset --hard HEAD` 与 `clean -fd`；保留忽略文件和独立嵌套 Git 仓，残留冲突须外部处理后复检。
  * `PRUNE_STALE_GITMODULES` 默认 `0`，保留清单外旧登记；主动设为 `1` 时，每个旧登记另用红字加粗列明目录和后代删除范围，逐项精确输入 `YES` 才删除，其它输入、输入结束或非交互则停止；演练只展示，删除前仍逐仓检查已有后代。
  * 深层只下载更新，不自动暂存或提交其父仓的 gitlink；递归后这些父仓可能显示子模块指针改动，保留待审阅。
* 整理入口父仓 Git 元数据与来源日志。
* 默认自动提交入口父仓的关联变化，不自动推送。
  * 设置 `AUTO_PARENT_COMMIT=0`：跳过提交；`AUTO_PARENT_PUSH=1`：启用父仓推送。

### <span id="jobs-toc-heading-12" data-jobs-toc="v2">[【MacOS】🧭更新引用Git父仓=>子仓.command](./.Scripts/【MacOS】🧭更新引用Git父仓=%3E子仓.command)</span><!-- jobs-toc:heading-end -->

> **目的：** 修复目录改名、旧路径残留或元数据指向错误，让父仓关联符合当前磁盘布局。

* 扫描父仓第一层实际带 `.git` 的子目录，读取远端和已有登记。
  * 远端缺失、元数据归属不明或属于链接工作树：停止修复。
* 展示磁盘目录、父仓状态与清理计划，确认后备份关联状态。
  * 直接回车：跳过；输入任意字符后回车：执行；`--dry-run`：只预览。
* 按现存目录对齐 `.gitmodules`，保留仍存在条目的 URL、分支及扩展字段。
  * 目录缺失，包括尚未下载：移除旧登记和旧子模块指针，磁盘文件保留。
* 修复可证明失效的工作树指向，暂存各子仓当前提交号，用官方命令归集元数据并补齐父仓本地登记。
* 核对磁盘目录、清单和父仓子模块指针是否一致，输出状态；不拉取代码、不提交、不推送。

### <span id="jobs-toc-heading-13" data-jobs-toc="v2">[【MacOS】🧾更新gitmodules.command](./.Scripts/【MacOS】🧾更新gitmodules.command)</span><!-- jobs-toc:heading-end -->

> **目的：** 将新放入的直属子仓完整纳入父仓子模块管理，保留已有登记与指针。

* 读取已有登记，扫描直属子仓，预检远端、提交、索引和元数据冲突。
  * 有冲突或缺少必要信息：停止，展示问题。
* 生成增量计划，保留已有 URL、分支、扩展字段、子模块指针和暂缺目录登记。
  * `--dry-run` 或 `DRY_RUN=1`：只预览，不执行关联写入。
* 确认计划后备份关联配置和父仓索引。
  * 直接回车：跳过；输入任意字符后回车：执行。
* 补齐 `.gitmodules` 和缺失的子模块指针，初始化本地登记，将元数据归集到父仓。
* 核验父子关系和子仓提交号；仅暂存必要关联，不联网拉取、不提交、不推送。

### <span id="jobs-toc-heading-14" data-jobs-toc="v2">[ReadmeLinks.mjs](./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs)</span><!-- jobs-toc:heading-end -->

> **目的**　用一个本地 `main` 发布两站的项目目录和 OC 子模块指针。

- 用 [双站预览命令](./.Scripts/ReadmeLinks.mjs/README.md)读取工作区正文，核对目录及各仓链接。预览不访问远端。
- 开发仓直接推送已提交的版本。发布到使用 OC 快照的仓库时，脚本通过临时索引转换根 README 和折叠目录，核对 OC 老工程文件树后换用该仓库的 `main` 快照。其余子模块沿用开发提交中的指针。
- 用 `--dry-run` 联网演练。正式发布只沿目标仓库当前 `main` 快进，文件树不符或发现独立改动时停止。请用[专用发布命令](./.Scripts/ReadmeLinks.mjs/README.md#publish)，避免普通推送覆盖快照指针。

## 四、<span id="iphone-duo">iPad、Android 平板、鸿蒙平板与 iPhone Duo</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

### 4.1、<span id="tablet-support">按平板选择工程</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[官网首页](./.官网/index.html)的「平板工程」可直接筛选 iPad（9 个）、Android（2 个）或鸿蒙（2 个）。在[项目目录](./.官网/index.html#tools)搜 `平板` 可以查看全部 13 个移动工程，包括 OC 的 `main` 和 `byPods`。进入子站后可用手机预览查找示例。验证旋转和多窗口时，请启动对应应用或在平板浏览器中打开页面。

| 设备 | 运行入口 | 已验证的范围 |
| --- | --- | --- |
| iPad 应用 | Objective-C `main` 与 `byPods`、Swift UIKit、SwiftUI、Flutter、React Native。前四个工程可[指定模拟器](./.Scripts/fastlane/README.md#ipad-simulator) | iPad 模拟器已运行六个应用。OC 两个分支和两套 Swift 工程均已验横竖屏，两套 Swift 工程另验 375 点宽的窗口 |
| iPad 浏览器与网页宿主 | 在 Safari 打开 JavaScript、Vue 3 或 uni-app 的网页。JavaScript 也有 WKWebView 宿主 | 已在 iPad 模拟器打开三套网页和 JavaScript 宿主。uni-app 已核对 App 资源，未组装 IPA |
| Android 平板 | Java、Kotlin 各自使用手机与平板共用的 APK | Pixel Tablet 模拟器已验横竖屏、分屏宽度变化和两个应用并排运行 |
| 鸿蒙平板 | ArkTS、仓颉配置了全屏、分屏和浮窗 | ArkTS 未签名 HAP 已构建。仓颉缺配套 SDK 和构建插件。两个工程均待平板运行验证 |

原生 iOS 工程按主语言区分自建组件，OC 使用 `JobsOCModules`，Swift 和 SwiftUI 使用 `JobsSwiftModules`。OC [主工程](./JobsBaseConfig@JobsOCBaseConfigDemo/JobsOCModules/README.md)在主目标和 `Libs/` 集成源码，[byPods](https://github.com/JobsKits/JobsOCBaseConfigDemo/tree/byPods/JobsOCModules) 使用本地 Pod。[Swift UIKit](./JobsBaseConfig@JobsSwiftBaseConfigDemo/JobsSwiftModules/README.md) 与 [SwiftUI](./JobsBaseConfig@JobsSwiftUIBaseConfigDemo/JobsSwiftModules/README.md) 分别维护组件目录。[SwiftUI 构建说明](./JobsBaseConfig@JobsSwiftUIBaseConfigDemo/README.md#bazel)列出工作区、Bazel 单库与完整应用的运行入口。

[Swift UIKit](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/blob/main/README.md#telegram-workspace)、[OC 主工程](https://github.com/JobsKits/JobsOCBaseConfigDemo/blob/main/README.md#telegram-workspace)和 [OC byPods](https://github.com/JobsKits/JobsOCBaseConfigDemo/blob/byPods/README.md#telegram-workspace) 各有双应用工作区。原应用与 Telegram 演示使用独立 Podfile，项目根目录运行 `pod install` 或 `pod update` 时用 fzf 选范围。父仓记录的子模块版本与各子仓最新分支可能不同，旧检出仍按该版本的 README 操作。

各端源码、测试结果和未验项见[移动端平板支持](<./.项目相关报告/大前端 Demo 聚合与本地公共包巡检.md#tablet-support>)。本次未验实体平板。

### 4.2、<span id="duo-window">iPhone Duo 折展与窗口变化</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

**2026-12-22 首页复核**。本目录 12 个子项目中，8 个有 iOS 应用、跨端入口或可在 iOS 访问的 H5。另核对同级独立工程 `JobsOCBaseConfigDemo@ByPods`。Android Java、Android Kotlin 和两套鸿蒙工程没有 iOS 宿主。

| 入口与资产盘点 | 窗口变化时的首页行为 |
| --- | --- |
| [Swift UIKit](<./JobsBaseConfig@JobsSwiftBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>)、[OC 主工程](<./JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>)、OC byPods | 旋转计时与“按”默认分居右下、左下，左上时钟跟随导航栏底边。拖动后保留吸附边。 |
| [SwiftUI](<./JobsBaseConfig@JobsSwiftUIBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>) | 保留原有右下浮钟，随安全区重排。该首页没有独立的旋转计时按钮。 |
| [Flutter](<./JobsBaseConfig@JobsFlutterBaseConfigDemo/.项目相关报告/Flutter-App骨架资产盘点.md>)、[React Native](<./JobsBaseConfig@JobsRNBaseConfigDemo/.项目相关报告/RN App 骨架资产盘点.md>) | 使用当前工具栏高度与窗口可用范围，折展时重算按钮位置。 |
| [JavaScript 宿主](<./JobsBaseConfig@JobsJavaScriptBaseConfigDemo/.项目相关报告/JavaScript App 骨架资产盘点.md>)、[uni-app](<./JobsBaseConfig@JobsUniAppBaseConfigDemo/.项目相关报告/uni-app App 骨架资产盘点.md>)、[Vue 3 H5](<./JobsBaseConfig@JobsVue3BaseConfigDemo/.项目相关报告/Vue 3 App 骨架资产盘点.md>) | 触控窗口按实际导航、可见视口与安全区定位，宽屏下浮控跟随可用边界。 |

**实测范围**。iOS 27.3 Duo 模拟器上，Swift UIKit、SwiftUI、OC 新旧、Flutter、React Native、JavaScript 七个宿主均完成构建、安装和首页验证。Vue 3、uni-app 的 H5 生产包在临时 WKWebView 中通过本机 HTTP 运行。逐图检查闭合、半折、展开、转向及还原，核对导航可见、时钟与现有底部按钮的位置。未覆盖真机、左右分屏、每个 Demo 子页面、Safari 或 uni-app 原生 IPA。

**2026-10-24 构建基线**。以下四个项目按 [**Apple 动态窗口适配步骤**](https://developer.apple.com/iphone-duo/prepare/)检查当前容器尺寸、运行中重新布局、逐边安全区、场景窗口和图片显示密度。使用 [**Xcode**](https://developer.apple.com/xcode) 27.1 / iOS 27.1 SDK 或更新版本构建；各项目原有最低系统版本继续保留。

| 项目 | 适配落点 | 本轮验证 | 详细说明 |
| --- | --- | --- | --- |
| OC `main` | 根列表与欢迎页随窗口重排；自绘 TabBar 逐边安全区与子页面额外 inset；本地图片渲染接收调用方 trait | `9b4d5156` 的 [完整构建工作流](https://github.com/JobsKits/JobsOCBaseConfigDemo/actions/runs/40054135112)成功：iOS 27.1 Simulator 完整主 App 构建、打包上传及下载 App 摘要、身份与 SDK 核验通过 | [OC README](https://github.com/JobsKits/JobsOCBaseConfigDemo/blob/main/README.md) |
| Swift | 登录表单、朋友圈高度缓存、发布网格、抽屉及自绘栏按所属视图更新；密度变化刷新图像 | `80e7ec2f` 的 [完整工作流](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/actions/runs/40049391857)成功：64 个自建 Pod、主 App / 测试包构建与 27 项 hosted 回归通过，0 失败；下载 App 摘要、身份及 SDK 27.1 核验通过 | [Swift README](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/blob/main/README.md) |
| SwiftUI | 使用系统场景与导航容器；浮钮遵循当前安全区；动画 / 分页在矮窗口可滚动，Popover 宽度可收缩 | `17c8bba` 的 [完整工作流](https://github.com/JobsKits/JobsSwiftUIBaseConfigDemo/actions/runs/40050717252)成功：iOS 27.1 SDK，Debug / Release 完整 App 构建、上传及下载 App 摘要、身份与 SDK 核验通过 | [SwiftUI README](https://github.com/JobsKits/JobsSwiftUIBaseConfigDemo/blob/main/README.md#iphone-duo) |
| Flutter | 三种 Runner 动态布局及逐边 SafeArea；保留框架 metrics 回调；轮播、弹层、WebView 读取局部空间 | `76f0614` 的 [完整工作流](https://github.com/JobsKits/JobsFlutterBaseConfigDemo/actions/runs/40049224954)成功：明确范围的分析、21 项回归、iOS 27.1 Simulator 完整构建与下载 App 核验通过 | [Flutter README](https://github.com/JobsKits/JobsFlutterBaseConfigDemo/blob/main/README.md) |

Swift 宿主的内嵌 `my_flutter` 表单同样按逐边安全区滚动，输入和请求状态保持，见其 [README](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/blob/main/my_flutter/README.md)。

上表仅对应当时所列提交和运行。OC `main` 分支的[协议图工作流](https://github.com/JobsKits/JobsOCBaseConfigDemo/actions/runs/40049466303)也已成功。当时模拟器启动报 `Data Migration Failed`，未验证各姿态。后续本地模拟器验收范围见各子项目资产盘点。

验证记录与未处理边界以各子仓 README 为准。第三方、供应商、生成源码和他人署名文件保持原样；无调用方上下文的历史全局尺寸 / 渲染入口仍有兼容边界，不能据此宣称全仓已消除屏幕假设。折痕保留区、自定义铰链交互、相机双屏、App Store 截图与上架不属于基础动态布局的验收结果。

## 五、<span id="websocket-lan-chat">WebSocket 局域网联调</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

让运行 Demo 的设备与 Mac 加入可互访的局域网。在 Mac 启动一个终端工具，确认看到本次的 `ws://主机:端口`，再从相应 Demo 连接。终端显示客户端发送的文字，在终端输入一行并回车可回复客户端。

- 终端入口 · [OC `main` 分支](https://github.com/JobsKits/JobsOCBaseConfigDemo/blob/main/Scripts/tools/%E3%80%90MacOS%E3%80%91websocket_chat.command/README.md) · [OC `byPods` 分支](https://github.com/JobsKits/JobsOCBaseConfigDemo/blob/byPods/tools/%E3%80%90MacOS%E3%80%91websocket_chat.command/README.md) · [Swift UIKit](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/blob/main/Scripts/tools/%E3%80%90MacOS%E3%80%91websocket_chat.command/README.md)
- 固定地址的客户端 · OC `main`、OC `byPods`、Swift UIKit 及 Flutter iOS 使用 `ws://192.168.1.15:8765`。Flutter 其它运行目标可以填写地址。
- 可配置地址的客户端 · [SwiftUI](https://github.com/JobsKits/JobsSwiftUIBaseConfigDemo/blob/main/README.md) · [React Native](https://github.com/JobsKits/JobsRNBaseConfigDemo/blob/main/README.md) · [Android Java](https://github.com/JobsKits/JobsAndroidJavaBaseConfigDemo/blob/main/README.md#websocket-chat) · [Android Kotlin](https://github.com/JobsKits/JobsAndroidKotlinBaseConfigDemo/blob/main/README.md#websocket-chat) · [HarmonyOS ArkTS](https://github.com/JobsKits/JobsHarmonyOSArkTSBaseConfigDemo/blob/main/README.md#websocket-chat) · [HarmonyOS 仓颉](https://github.com/JobsKits/JobsHarmonyOSCangjieBaseConfigDemo/blob/main/README.md#websocket-chat)
- 浏览器客户端 · [JavaScript](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/blob/main/README.md#websocket-chat) · [Vue 3](https://github.com/JobsKits/JobsVue3BaseConfigDemo/blob/main/README.md#websocket-chat) · [uni-app H5](https://github.com/JobsKits/JobsUniAppBaseConfigDemo/blob/main/README.md#websocket-chat)。HTTP 开发页可以使用局域网明文 `ws://`，HTTPS 页面需要可用的 `wss://` 服务。

## 六、<span id="app-inspection">各工程自动巡检</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

巡检由各子仓独立启动。按工程选择 iPhone 和 iPad 的真机与模拟器、Android 设备、HarmonyOS 目标或浏览器，保存实际执行步骤、截图与结果。可用目标和安装前提见对应工程的上手说明。

| 工程 | 巡检入口与范围 |
| --- | --- |
| OC `main`、OC `byPods`、Swift UIKit、SwiftUI | [OC `main`](https://github.com/JobsKits/JobsOCBaseConfigDemo/blob/main/Scripts/ScriptsByPods/%E8%87%AA%E5%8A%A8%E5%8C%96%E6%B5%8B%E8%AF%95%E7%9B%B8%E5%85%B3%E8%84%9A%E6%9C%AC/%E3%80%90MacOS%E3%80%91%F0%9F%A7%AAiOS%E8%87%AA%E5%8A%A8%E5%B7%A1%E6%A3%80.command/README.md) · [OC `byPods`](https://github.com/JobsKits/JobsOCBaseConfigDemo/blob/byPods/ScriptsByPods/%E8%87%AA%E5%8A%A8%E5%8C%96%E6%B5%8B%E8%AF%95%E7%9B%B8%E5%85%B3%E8%84%9A%E6%9C%AC/%E3%80%90MacOS%E3%80%91%F0%9F%A7%AAiOS%E8%87%AA%E5%8A%A8%E5%B7%A1%E6%A3%80.command/README.md) · [Swift UIKit](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/blob/main/Scripts/ScriptsByDevTools/%E3%80%90MacOS%E3%80%91%F0%9F%A7%AAiOS%E8%87%AA%E5%8A%A8%E5%B7%A1%E6%A3%80.command/README.md) · [SwiftUI](https://github.com/JobsKits/JobsSwiftUIBaseConfigDemo/blob/main/Scripts/ScriptsByDevTools/%E3%80%90MacOS%E3%80%91%F0%9F%A7%AAiOS%E8%87%AA%E5%8A%A8%E5%B7%A1%E6%A3%80.command/README.md#websocket-inspection)。使用各自的巡检包，支持 iPhone 和 iPad 的真机与模拟器。真机需要配对、连接、开启开发者模式并完成 Runner 签名。 |
| Flutter、React Native | [Flutter](https://github.com/JobsKits/JobsFlutterBaseConfigDemo/blob/main/docs/%E5%8A%9F%E8%83%BD%E5%AE%9E%E9%AA%8C%E5%AE%A4.md#websocket-inspection) · [React Native](https://github.com/JobsKits/JobsRNBaseConfigDemo/blob/main/Tests/Inspection/README.md)。走原生应用入口，检查 WebSocket 双向通信。运行平台按各工程的工具和可用目标选择。 |
| Android Java、Android Kotlin | [Java](https://github.com/JobsKits/JobsAndroidJavaBaseConfigDemo/blob/main/Scripts/tools/%E3%80%90MacOS%E3%80%91%F0%9F%A7%AA%E8%AE%BE%E5%A4%87%E5%B7%A1%E6%A3%80.command/README.md) · [Kotlin](https://github.com/JobsKits/JobsAndroidKotlinBaseConfigDemo/blob/main/Scripts/tools/%E3%80%90MacOS%E3%80%91%F0%9F%A7%AA%E8%AE%BE%E5%A4%87%E5%B7%A1%E6%A3%80.command/README.md)。在所选设备启动已安装的 App，读取可见界面、保存截图并写入结果。 |
| HarmonyOS ArkTS、HarmonyOS 仓颉 | [ArkTS](https://github.com/JobsKits/JobsHarmonyOSArkTSBaseConfigDemo/blob/main/Scripts/Tools/%E3%80%90MacOS%E3%80%91%F0%9F%A7%AA%E8%AE%BE%E5%A4%87%E5%B7%A1%E6%A3%80.command/README.md) · [仓颉](https://github.com/JobsKits/JobsHarmonyOSCangjieBaseConfigDemo/blob/main/Scripts/Tools/%E3%80%90MacOS%E3%80%91%F0%9F%A7%AA%E8%AE%BE%E5%A4%87%E5%B7%A1%E6%A3%80.command/README.md)。使用 HDC 启动应用，保存组件树、截图和结果。 |
| JavaScript、Vue 3、uni-app H5 | [JavaScript](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/blob/main/README.md#websocket-chat) · [Vue 3](https://github.com/JobsKits/JobsVue3BaseConfigDemo/blob/main/README.md#websocket-chat) · [uni-app H5](https://github.com/JobsKits/JobsUniAppBaseConfigDemo/blob/main/README.md#websocket-chat)。在浏览器验证首页、WebSocket 联调和断开，保存截图和 JSON 结果。 |

## 七、<span id="project-codex-skills">子仓 Codex Skills</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

三个 MacOS 子仓各有根目录 `AGENTS.md`，说明源码边界、依赖接入、双站同步和验证命令。12 个移动端子仓在根目录的 `Scripts/` 管理工程脚本，可分别运行对应的项目级 Skills 同步。

```zsh
./Scripts/ScriptsByAI.command/ScriptsByAI.command
```

上述移动端子仓同步 `jobs-github-actions`、`jobs-git-repository`、`jobs-markdown-docs` 和 `jobs-macos-shell`。工程专用条目见各自的 `Scripts/ScriptsByAI.command/Skills.list`。脚本分别验证 Node.js、`npx`、通过 `npx` 启动的 `skills` CLI 和 Git，再从 JobsSkills 仓库安装或更新清单项。生成的 Skill 目录、版本锁和同步锁由项目 Git 忽略。

OC、Swift UIKit、SwiftUI 和 Flutter 有随仓维护的 Podfile。常规 `pod install` 集成完成后调用同一脚本，同步失败时会提示。可用 `JOBS_SKIP_AI_SKILLS=1` 跳过本次自动同步。React Native 的 Expo iOS 工程由工具生成，其 CocoaPods 规范通过独立脚本安装。

<!-- jobs-readme-links:github-only:start -->

## 八、<span id="github-actions">持续集成 [**GitHub Actions**](https://docs.github.com/actions)</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

父仓按提交中的子模块指针检出工程。推送到 `main` 或向它发起拉取请求时，只有命中各工作流列出的子模块、`.gitmodules` 或相关配置路径才运行。也可手动选择工作流。仅修改本页不会触发父仓构建。

| 工作流 | 检查与产物 |
| --- | --- |
| [Android](./.github/workflows/android-native-demo-build.yml) | 分别检查 Java、Kotlin 工程的启动配置，编译、运行 Lint，核验 Debug APK |
| [HarmonyOS](./.github/workflows/harmony-native-demo-build.yml) | 构建并校验 ArkTS 未签名 HAP，核对仓颉依赖和目录。仓颉 HAP 仅在 `main` 手动勾选 `cangjie_hap` 时由自托管机器构建 |
| [React Native](./.github/workflows/rn-demo-build.yml) | 类型与功能目录检查、Android 脚本打包，通过后构建 iOS 模拟器 Release 应用及 Android arm64 Debug APK |
| [uni-app](./.github/workflows/uni-app-demo-build.yml) | 联合检出 uni-app 与 RN，检查类型和目录，编译 H5、微信小程序及 App 资源 |
| [Web](./.github/workflows/web-demo-build.yml) | 分别测试、构建 JavaScript 和 Vue 3，上传静态站点 |

在[父仓运行记录](https://github.com/JobsKits/JobsBaseConfig/actions)的 **Artifacts** 中下载产物或日志，保留期为 7 天。各技术栈自身的提交、构建与测试记录见[各子仓 README](#submodule-quick-look) 的「持续集成」章节。

组件研究可从 [TelegramSwiftKit](https://jobskits.github.io/JobsSwiftBaseConfigDemo/TelegramSwiftKit/site/)、[TelegramOCKit · main](https://jobskits.github.io/JobsOCBaseConfigDemo/main/TelegramOCKit/site/) 或 [TelegramOCKit · byPods](https://jobskits.github.io/JobsOCBaseConfigDemo/byPods/TelegramOCKit/site/) 进入。

三个 MacOS 子仓在各自的 `main` 分支独立发布官网。

| 桌面仓库 | 发布入口 |
| --- | --- |
| [Swift + AppKit](https://github.com/JobsKits/JobsMacOSSwiftBaseConfigDemo) | [项目官网](https://jobskits.github.io/JobsMacOSSwiftBaseConfigDemo/) · [组件官网](https://jobskits.github.io/JobsMacOSSwiftBaseConfigDemo/JobsSwiftModules/) · [部署记录](https://github.com/JobsKits/JobsMacOSSwiftBaseConfigDemo/actions/workflows/website-pages.yml) |
| [SwiftUI](https://github.com/JobsKits/JobsMacOSSwiftUIBaseConfigDemo) | [项目官网](https://jobskits.github.io/JobsMacOSSwiftUIBaseConfigDemo/) · [组件官网](https://jobskits.github.io/JobsMacOSSwiftUIBaseConfigDemo/JobsSwiftModules/) · [部署记录](https://github.com/JobsKits/JobsMacOSSwiftUIBaseConfigDemo/actions/workflows/website-pages.yml) |
| [Objective-C + AppKit](https://github.com/JobsKits/JobsMacOSOCBaseConfigDemo) | [项目官网](https://jobskits.github.io/JobsMacOSOCBaseConfigDemo/) · [组件官网](https://jobskits.github.io/JobsMacOSOCBaseConfigDemo/JobsOCModules/) · [部署记录](https://github.com/JobsKits/JobsMacOSOCBaseConfigDemo/actions/workflows/website-pages.yml) |

<!-- jobs-readme-links:github-only:end -->

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
