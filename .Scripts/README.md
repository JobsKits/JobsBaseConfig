# <span id="前言">JobsBaseConfig 父仓脚本</span>

![Jobs出品，必属精品](https://picsum.photos/1500/400)

---

## 🔥 前言

> 当前总行数：32（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

[Fastlane 任务菜单](./fastlane/README.md)按工程选择检查、版本读取、测试和构建。OC 两个工程、Swift UIKit 和 SwiftUI 可[指定 iPad 模拟器](./fastlane/README.md#ipad-simulator)。各工程的[独立巡检](../README.md#app-inspection)可选 iPhone 和 iPad 真机或模拟器，真机需配对、连接、开启开发者模式并准备 Runner 签名。双击 [macOS 总入口](./fastlane/【MacOS】🚀Fastlane.command/【MacOS】🚀Fastlane.command)可选择 15 个直属工程和同级的独立 `OCByPods`。双击 [Windows 总入口](./fastlane/【WindowsOS】🚀Fastlane.ps1/【WindowsOS】🚀Fastlane.cmd)可选择 9 个非 Xcode 工程。各工程的配置与命令统一在 `Scripts/fastlane/`。

## 一、Git 子模块维护

三条 macOS 入口可直接双击，也可从终端用绝对路径执行。脚本按自身位置解析父仓的 Git 工作区，日志位置以终端输出为准。完整菜单和配置见[父仓使用说明](../README.md#submodule-scripts)。

- [下载配置当前 Git 子模块](<./【MacOS】⏬下载配置当前Git子模块（可向下同步递归）.command>)使用 Git、zsh 和 fzf，按选定深度拉取子模块。默认只拉取。维护模式可登记子模块，并按照已有开关提交或推送关联变化。
- [更新父仓对子仓的引用](<./【MacOS】🧭更新引用Git父仓=%3E子仓.command>)从实际子仓目录修复 Git 关联。缺失路径对应的旧登记会列入清理计划，确认后备份并写入。可传 `--dry-run` 先预览。
- [更新 gitmodules](<./【MacOS】🧾更新gitmodules.command>)识别直属子 Git，补齐配置、gitlink 和本地登记。可传 `--dry-run` 预览关联计划。

## 二、<span id="publish">双站预览和发布</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

Windows 在官网导出和显式双站发布前，用[本地调用器](./GitHealth.mjs)启动[体检助手](./GitHealth.ps1)。从 Git for Windows 官方稳定版清单选安装器，校验大小与 SHA-256，缺失安装、旧版升级并复检。查版失败时仅已有可运行版本可继续。若默认策略为 Restricted 且各级均未配置，只给本次 PowerShell 子进程设置 RemoteSigned。官网验证仅检查本机 Git，不下载。

在父仓根目录运行 `node .Scripts/VerifyWebsiteLabs.mjs` 复验[子仓官网交互](./VerifyWebsiteLabs.mjs)。[各站入口与验收范围](../.项目相关报告/工程官网交互体验验收.md)列出逐站差异。先按 [Swift 官网说明](../JobsBaseConfig@JobsSwiftBaseConfigDemo/.官网/README.md#local)安装依赖并构建，其他站点使用各自仓内的静态资源。脚本从子模块清单读取工程，也检查同级已检出的 OC byPods 分支。Chrome 临时配置关闭 WebGL 和联网，验证 1360、320 像素下的顶栏工程全名、首屏机内点选、键盘旋转、两台手机独立导航、搜索、机内返回与下拉箭头留白。桌面检查三栏等高和两侧独立滚动，两个 OC 站另查上下两台手机的首尾切换与计时暂停。引擎、设备能力及实际部署另行验收。

首屏搜索由[机内搜索测试](./VerifyPhoneSearch.mjs)和[内嵌应用测试](./VerifyEmbeddedSearch.mjs)覆盖，随上述脚本运行。先点机内菜单，比较各端的空查询、结果顺序、无结果恢复、打开返回和历史。刷新后独立复验下方目录，避免把外侧筛选的通过当成机内搜索通过。

在父仓根目录运行 `node .Scripts/VerifyWebsitePreferences.mjs`，需要已检出的子仓、Node.js 24 或以上、Chrome 和 Node 可解析的 `playwright-core`。依赖在其他目录时，给当前进程的 `NODE_PATH` 指定所在的 `node_modules`。[官网偏好检查](./VerifyWebsitePreferences.mjs)覆盖父站和各直属子仓的工程首页、组件目录、独立组件站与接入说明。同级检出 `JobsOCBaseConfigDemo@ByPods` 时按相同范围检查，未找到时输出提示。父仓首页另核对 Apple 分组与三个平板入口的工程数，确认 iPad 同时列出 OC 两个分支，排除桌面工程。机内 `.官网/Phone/` 和 `.官网/Bridge.html` 资源单独检查 HTML 结构，宿主交互由上面的机内测试验证。独立官网用临时浏览器目录离线打开各页，在 1360 和 320 像素检查入口、三态主题、十种语言、跟随系统、标题或导航变化、页面宽度和刷新恢复。诊断键和所有偏好一起消失时单列并换页复测一次。该检查不评判全文翻译质量。

只验桌面工程时，运行 `node .Scripts/VerifyWebsiteLabs.mjs --macos` 检查三个工程站的五个实验和组件跳转，再运行 `node .Scripts/VerifyWebsitePreferences.mjs --macos` 检查父站与六个子站的主题、语言及窄屏布局。运行 `node .Scripts/VerifyProjectChecks.mjs` 核对[父站勾选项](./VerifyProjectChecks.mjs)，可传入导出页的文件或本机 HTTP 地址。

[README 链接过滤器](./ReadmeLinks.mjs/README.md)使用 [**Git**](https://git-scm.com/) 和 [**Node.js**](https://nodejs.org) 20 及以上版本，先生成与[整文件暂存](../.jobs-markdown-toc/README.md)一致的折叠目录，再离线预览父仓根 `README.md` 在两个站点上的项目链接。

父仓通过[自动快照](./ReadmeLinks.mjs/README.md#publish)支持 [**Sourcetree**](https://www.sourcetreeapp.com/) 工具栏「推送」。日常在 `main` 开发，推 GitHub 选 `main → main`，推码云只选 `Gitee@snapshot → main` 并取消「推送所有标签」。[本地安装与检查](./ReadmeLinks.mjs/GiteeSnapshot.mjs)在首次克隆时执行一次。钩子只准备快照，由用户决定何时推送。

[发布命令](./ReadmeLinks.mjs/README.md#cli)只读取本地 `main` 已提交的内容。`push-github` 推送开发提交，`push-gitee` 核对 OC 老工程文件树、换用码云快照指针并续接码云父仓历史。先加 `--dry-run` 联网演练。发布器不推送子仓和标签。[隔离回归测试](./ReadmeLinks.mjs/ReadmeLinks.test.mjs)只使用临时仓库。

## 三、<span id="bridge-demo">Unity、网页与 Flutter 交互示例</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

### 3.1、先试网页回传

打开[对应工程](<../.项目相关报告/大前端 Demo 聚合与本地公共包巡检.md#engine-bridge>)的交互页。例如在[JavaScript 工程官网](../JobsBaseConfig@JobsJavaScriptBaseConfigDemo/.官网/index.html#lab/FlutterDemoVC)切到 Web，点「发送 +1」。网页发送 `jobs:1:web:click`，宿主校验请求号、来源和动作，再把会话计数传回页面。看到 `← host · #1 · 1` 表示首条回执成功。[单独打开模板](./BridgeDemo/Bridge.html)会显示独立预览，必须从宿主入口验证实际桥接。

### 3.2、连接 Flutter Web

JavaScript、Vue 3、uni-app 和 RN 的子官网只提供本地演练。连接真实引擎时请打开浏览器版应用，或用[桌面工程的交互预览](../JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo/.官网/index.html#bridge)。Apple 原生和 Flutter 已有的独立 Unity 容器继续按各自的原生模块说明配置。

在父仓根目录运行下面的命令。已有构建可只执行最后一行。示例用 Flutter 3.50.3 验证，[构建说明](https://docs.flutter.dev/deployment/web)中的本地引擎选项让页面随产物加载 CanvasKit。

```shell
cd .Scripts/BridgeDemo/FlutterWeb
flutter pub get
flutter build web --release --no-web-resources-cdn
cd ../../..
node .Scripts/BridgeDemo/serve.mjs
```

在应用的 Flutter 标签连接 `http://127.0.0.1:8767/`。先点 Flutter 画布内的「+1」，再点宿主「发送 +1」。[Dart 计数器](./BridgeDemo/FlutterWeb/lib/main.dart)先后显示 1、2。[网页入口](./BridgeDemo/FlutterWeb/web/index.html)用 JS 互操作拿到 2，宿主只统计经桥接返回的消息，所以新会话的宿主回执为 1。切换标签后引擎卸载，宿主累计值保留到退出页面。

### 3.3、连接 Unity WebGL

1. 在安装了 Web 构建支持的 Unity 6 3D 示例工程中合入 [Assets](./BridgeDemo/Unity/Assets/)，保留插件和模板的相对层级。场景保留相机和光源，在相机前放一个名为 `JobsCounter` 的立方体，挂载 [JobsCounter.cs](./BridgeDemo/Unity/Assets/JobsCounter.cs)，保存并将该场景加入构建列表。
2. 选择 Web 平台，在 Player 的 Web 模板中选择 [Jobs](./BridgeDemo/Unity/Assets/WebGLTemplates/Jobs/index.html)。首次联调可禁用压缩。把 Web 构建直接导出到父仓的 `.Scripts/BridgeDemo/Unity/build/`，使入口位于 `build/index.html`，再从父仓根目录运行 `node .Scripts/BridgeDemo/serve.mjs`。参考 [Unity Web 模板](https://docs.unity3d.com/6000.0/Documentation/Manual/webgl-templates.html)。
3. 在 Unity 标签连接 `http://127.0.0.1:8766/`。场景就绪后点「发送 +1」。网页通过 [SendMessage](https://docs.unity3d.com/6000.0/Documentation/Manual/web-interacting-browser-unity-to-js.html) 调用 `JobsCounter.Increment`。立方体每次转动 30°，C# 通过 [WebGL 插件](./BridgeDemo/Unity/Assets/Plugins/WebGL/JobsCounter.jslib)回传请求号和计数。

### 3.4、连接与复验

[服务](./BridgeDemo/serve.mjs)只监听本机，按 `Ctrl+C` 结束。手机上的回环地址指手机本身。跨设备或系统限制明文 HTTP 时，把对应构建目录放到自己控制、允许该宿主内嵌的 HTTPS 站点，填入目录地址。普通网页、任意游戏链接和 Flutter 首页需要先适配消息协议。选择「本地演练」只检查网页和宿主回路，页面不会自动启动外部引擎。

引擎端和宿主通过 `jobs.v1` 传递 `hello → ready`、`increment → result`。响应须来自当前子窗口、指定来源、同一引擎和待处理请求。握手等待 30 秒，单条消息等待 5 秒。连接失败可断开再试。地址、计数和最近 8 条消息只在当前页面保存。

从父仓根目录执行 `node .Scripts/BridgeDemo/resources.mjs` 校验各仓随包页面。审查差异后可加 `--write` 同步模板，再按各站脚本更新预览。已构建 Flutter Web 后，执行 `node .Scripts/BridgeDemo/verify.mjs`，使用 Swift UIKit 官网的 Playwright 依赖和本机 Chrome。测试运行真实 Flutter Web，并用替身验证 Unity 模板和插件的消息往返。Unity 引擎仍需单独构建验收。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
