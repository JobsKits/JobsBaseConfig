# <span id="前言">JobsBaseConfig 父仓脚本</span>

![Jobs出品，必属精品](https://picsum.photos/1500/400)

---

## 🔥 前言

> 当前总行数：15（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

[Fastlane 任务菜单](./fastlane/README.md)按工程选择检查、版本读取、测试和构建。双击 [macOS 总入口](./fastlane/【MacOS】🚀Fastlane.command/【MacOS】🚀Fastlane.command)可选择直属子工程和同级的独立 `OCByPods`。双击 [Windows 总入口](./fastlane/【WindowsOS】🚀Fastlane.ps1/【WindowsOS】🚀Fastlane.cmd)可选择 9 个非 iOS 工程。各工程的配置与命令统一在 `Scripts/fastlane/`。

## 一、Git 子模块维护

三条 macOS 入口可直接双击，也可从终端用绝对路径执行。脚本按自身位置解析父仓的 Git 工作区，日志位置以终端输出为准。完整菜单和配置见[父仓使用说明](../README.md#submodule-scripts)。

- [下载配置当前 Git 子模块](<./【MacOS】⏬下载配置当前Git子模块（可向下同步递归）.command>)使用 Git、zsh 和 fzf，按选定深度拉取子模块。默认只拉取。维护模式可登记子模块，并按照已有开关提交或推送关联变化。
- [更新父仓对子仓的引用](<./【MacOS】🧭更新引用Git父仓=%3E子仓.command>)从实际子仓目录修复 Git 关联。缺失路径对应的旧登记会列入清理计划，确认后备份并写入。可传 `--dry-run` 先预览。
- [更新 gitmodules](<./【MacOS】🧾更新gitmodules.command>)识别直属子 Git，补齐配置、gitlink 和本地登记。可传 `--dry-run` 预览关联计划。

## 二、<span id="publish">双站预览和发布</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

在父仓根目录运行 `node .Scripts/VerifyWebsiteLabs.mjs` 复验[子仓官网交互](./VerifyWebsiteLabs.mjs)。[各站入口与验收范围](../.项目相关报告/工程官网交互体验验收.md)列出逐站差异。先按 [Swift 官网说明](../JobsBaseConfig@JobsSwiftBaseConfigDemo/.官网/README.md#local)安装依赖并构建，其他站点使用各自仓内的静态资源。脚本从子模块清单读取工程，也检查同级已检出的 OC byPods 分支。Chrome 临时配置关闭 WebGL 和联网，验证 1360、320 像素下的顶栏工程全名、首屏机内点选、键盘旋转、两台手机独立导航、搜索、机内返回与下拉箭头留白。桌面检查三栏等高和两侧独立滚动，两个 OC 站另查上下两台手机的首尾切换与计时暂停。引擎、设备能力及实际部署另行验收。

首屏搜索由[机内搜索测试](./VerifyPhoneSearch.mjs)和[内嵌应用测试](./VerifyEmbeddedSearch.mjs)覆盖，随上述脚本运行。先点机内菜单，比较各端的空查询、结果顺序、无结果恢复、打开返回和历史。刷新后独立复验下方目录，避免把外侧筛选的通过当成机内搜索通过。

在父仓根目录运行 `node .Scripts/VerifyWebsitePreferences.mjs`，需要已检出的子仓、Node.js 24 或以上、Chrome 和 Node 可解析的 `playwright-core`。依赖在其他目录时，给当前进程的 `NODE_PATH` 指定所在的 `node_modules`。[官网偏好检查](./VerifyWebsitePreferences.mjs)覆盖父仓、直属子仓的工程和组件站，并额外检查同级 OC byPods 的工程首页。其独立组件目录不在父仓的子模块清单内。机内 `.官网/Phone/` 资源单独检查 HTML 结构，宿主交互由上面的机内测试验证。独立官网用临时浏览器目录离线打开各页，在 1360 和 320 像素检查入口、三态主题、十种语言、跟随系统、标题或导航变化、页面宽度和刷新恢复。诊断键和所有偏好一起消失时单列并换页复测一次。该检查不评判全文翻译质量。

[README 链接过滤器](./ReadmeLinks.mjs/README.md)使用 [**Git**](https://git-scm.com/) 和 [**Node.js**](https://nodejs.org) 20 及以上版本，先生成与[整文件暂存](../.jobs-markdown-toc/README.md)一致的折叠目录，再离线预览父仓根 `README.md` 在两个站点上的项目链接。

父仓通过[自动快照](./ReadmeLinks.mjs/README.md#publish)支持 [**Sourcetree**](https://www.sourcetreeapp.com/) 工具栏「推送」。日常在 `main` 开发，推 GitHub 选 `main → main`，推码云只选 `Gitee@snapshot → main` 并取消「推送所有标签」。[本地安装与检查](./ReadmeLinks.mjs/GiteeSnapshot.mjs)在首次克隆时执行一次。钩子只准备快照，由用户决定何时推送。

[发布命令](./ReadmeLinks.mjs/README.md#cli)只读取本地 `main` 已提交的内容。`push-github` 推送开发提交，`push-gitee` 核对 OC 老工程文件树、换用码云快照指针并续接码云父仓历史。先加 `--dry-run` 联网演练。发布器不推送子仓和标签。[隔离回归测试](./ReadmeLinks.mjs/ReadmeLinks.test.mjs)只使用临时仓库。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
