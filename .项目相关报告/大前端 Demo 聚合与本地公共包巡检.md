# 大前端 Demo 聚合与本地公共包巡检

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [2026-12-31 · Unity、网页与 Flutter](#engine-bridge)
- [2026-12-31 · 移动端平板支持](#tablet-support)
- [2026-12-13 · 首页浮钟与世界时钟](#home-clock-20261213)
- [2026-12-12 · 模板主题色与外观切换](#semantic-theme-20261212)
- [一、OC 新工程与 Swift UIKit 双基准](#baseline)
- [二、各端覆盖与可复用能力](#coverage)
  - [2.1、父仓官网资产盘点](#website-navigation)
- [三、源码私有、换机恢复与发布准备](#privacy)
- [四、对齐顺序与验收](#order)
- [五、联系人、搜索与头像轮播实机巡检修正](#hands-on-regression-20261129)
- [六、消息、空态、头像配色与刷新 Demo](#demo-round-two-20261129)
- [七、2026-11-29 消息、语音与首页联动复核](#demo-follow-up-20261129)
- [八、自动巡检与 WebSocket 联调](#inspection-and-websocket-20261201)
- [九、跨端九宫格与朋友圈](#cross-platform-media-grid-20261204)
- [十、Demo 按首页 Section 整理](#demo-sections-20261212)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：147（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

巡检日期为 2026-11-29。范围是父仓内的 12 套 Demo，以及同级目录的 OC 新工程。依据当前工作区的源码、目录注册、包清单、Git 索引和已有验收记录，另核对 GitHub 仓库及包目录的可见性。以下条目数按各自口径记录，跨端比较以同一功能的实际行为为准。本轮做了静态巡检、现有 npm 本地包校验和部分 Node 测试，构建和设备结果注明对应历史批次。

## <span id="engine-bridge">2026-12-31 · Unity、网页与 Flutter</span>

本轮核对 15 个子仓的 16 个工程，含 OC 的 `main`、`byPods`。Swift UIKit、SwiftUI 与 Flutter 沿用现有演示。其余 13 个工程利用 WebView 或 iframe 加载[交互页](../.Scripts/BridgeDemo/Bridge.html)。[配套构建和消息流程](../.Scripts/README.md#bridge-demo)包含可运行的 Flutter Web 工程及 Unity 场景脚本、插件和 Web 模板。

| 工程 | 进入方式 | 本轮验证和边界 |
| --- | --- | --- |
| [Swift UIKit](../JobsBaseConfig@JobsSwiftBaseConfigDemo/README.md) | `Unity`、`BaseWebView`、`Swift ➤ Flutter` | 核对原生注册和官网，Unity 仅真机入口 |
| [SwiftUI](../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/JobsSwiftUIBaseConfigDemo/DemoFeature.swift) | `Unity as a Library`、`SwiftUI ↔ JavaScript`、`Flutter 双向通信` | 核对原生入口与三条官网搜索，真实引擎依赖各自模块 |
| [Flutter](../JobsBaseConfig@JobsFlutterBaseConfigDemo/lib/pages/demo_hub/platform_catalog.dart) | 「Unity引擎容器」和「[微应用白名单桥接](../JobsBaseConfig@JobsFlutterBaseConfigDemo/lib/pages/demo_hub/data_parity_catalog.dart)」 | 沿用 Android、iOS 平台通道和网页回执，不添加 Flutter 嵌套 |
| [OC main](../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md#oc-bridge) 与 [OC byPods](https://github.com/JobsKits/JobsOCBaseConfigDemo/tree/byPods) | 数据、网络与文本 → Unity · Web · Flutter | 两套 arm64 模拟器 Debug 构建、随包页面比对通过。两站用真实 Flutter Web 验证回传 |
| [AppKit Swift](../JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo/.官网/index.html#bridge)、[SwiftUI](../JobsBaseConfig@JobsMacOSSwiftUIBaseConfigDemo/.官网/index.html#bridge)、[AppKit OC](../JobsBaseConfig@JobsMacOSOCBaseConfigDemo/.官网/index.html#bridge) | 侧栏「跨端交互」或 ⌘5 | Xcode 与 Bazel 构建、组件测试通过。三仓分别用独立 AppKit 宿主加载各自 WKWebView，验证真实 Flutter Web 计数、回传和释放 |
| Android [Java](../JobsBaseConfig@JobsAndroidJavaBaseConfigDemo/.官网/index.html#lab/UnityDemoVC)、[Kotlin](../JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo/.官网/index.html#lab/FlutterDemoVC) | 设备适配 → Unity WebGL 或 Flutter Web | Debug APK 与测试 APK 编译通过。随包页比对通过，两站连接真实 Flutter Web |
| 鸿蒙 [ArkTS](../JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo/.官网/index.html#lab/UnityDemoVC)、[仓颉](../JobsBaseConfig@JobsHarmonyOSCangjieBaseConfigDemo/.官网/index.html#lab/FlutterDemoVC) | 3rd集成@区分设备条件编译 → Unity WebGL 或 Flutter Web。仓颉微应用另可直达 Web | ArkTS 未签名 HAP、19 项组件测试通过。仓颉已核对资源及包声明，缺 SDK、cjpm 和构建插件，未编译 HAP。两站连接真实 Flutter Web |
| [JavaScript](../JobsBaseConfig@JobsJavaScriptBaseConfigDemo/.官网/index.html#lab/FlutterDemoVC)、[Vue 3](../JobsBaseConfig@JobsVue3BaseConfigDemo/.官网/index.html#lab/UnityDemoVC)、[uni-app](../JobsBaseConfig@JobsUniAppBaseConfigDemo/.官网/index.html#lab/FlutterDemoVC)、[React Native](../JobsBaseConfig@JobsRNBaseConfigDemo/.官网/index.html#lab/UnityDemoVC) | JavaScript 从「微应用与容器技术学习」进入，其他三端从「Unity · Flutter」进入 | 依次通过 22、22、34、93 项单测。Chrome 运行四端 Web 构建，均收到 Dart 的 2 和宿主回执。RN 原生端完成 Metro 导出。JS 离线壳和 uni-app 微信端仅本地演练 |

**交互页共同约定**　从指定引擎入口打开时选中对应标签，综合入口默认 Web。初值为 0，默认不联网。Web 标签点按可验证宿主回执，未连接引擎时明确显示本地演练。主动连接后等待 `ready`，通过请求号关联返回值。仅显示最近 8 条记录。切换标签销毁引擎子页，退出释放页面会话。地址、日志与计数不写入偏好。Chrome 部分嵌入上下文限制自动聚焦，实际点击和回传可用。

**验证边界**　[交互回归](../.Scripts/BridgeDemo/verify.mjs)以真实 Flutter Web 构建验证计数，并用替身核对 Unity 模板调用及插件回传。C# 计数和旋转用 .NET 测试替身核对，WebGL 条件编译分支通过语法编译。本机无 Unity 编辑器，未生成 WebGL 实例。移动端原生真机与外部引擎的联合运行待验。子站和[父站卡片验收](./工程官网交互体验验收.md#project-checks)分别记录。

## <span id="tablet-support">2026-12-31 · 移动端平板支持</span>

本次覆盖父仓内 12 套移动工程和同级 OC `byPods`，共 13 套。已有 iOS 宿主沿用 iPhone 与 iPad 通用安装包，网页通过 iPad Safari 访问。Android 和鸿蒙各自适配本平台平板。范围为应用入口、首页、常用浮层及下列示例。未遍历所有 Demo，未验实体平板和签名分发。三个 MacOS 工程归在官网 Apple 分类，保持桌面应用形态。

四套原生 iOS 工程均从 `JobsModules` 提供组件入口，OC main 继续编译主目标与 `Libs/` 的源码。检查 OC byPods、Swift UIKit、SwiftUI 各自的 126、79、15 份本地自建 Podspec，均未指定仅限 iPhone。四套已安装的 Pods 工程中，设备族声明均包含 iPhone 和 iPad。此项检查只验证配置，实际测试范围如下。

| 工程与资产盘点 | 窗口行为与验证结果 |
| --- | --- |
| [Objective-C main](<../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md#tablet-window>) | iPad Air 13 英寸模拟器通过 3 项界面测试。横竖屏检查导航、首组与浮钟，验证抽屉、拖动、显隐及恢复，实点个人资料中的性别和情感选项。 |
| [Objective-C byPods](https://github.com/JobsKits/JobsOCBaseConfigDemo/blob/byPods/.项目相关报告/App骨架功能盘点.md#tablet-window) | iPad Pro 11 英寸和 iPhone 17 Pro 模拟器各通过 3 项界面测试，覆盖浮钟、抽屉与资料菜单。iPad Air 13 英寸另验 10 个组件，共通过 35 项 XCTest，包含菜单离窗回退、宽窄视图方向切换。 |
| [Swift UIKit](<../JobsBaseConfig@JobsSwiftBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>)、[SwiftUI](<../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>) | iPad Pro 11 英寸模拟器验证旋转、缩至 375 点宽、菜单与抽屉。UIKit 实测 PDF 分享锚点，SwiftUI 实测三种模态展示及窗口控件避让。两套工程在 iPad 上通过 22 项组件测试，覆盖窗口尺寸、操作表与矮窗媒体面板。SwiftUI 的 JobsModules 目录包含 15 个本地组件，另有 6 个共享依赖。Bazel 示例与完整宿主均已在 iPad 模拟器运行。 |
| [Flutter](<../JobsBaseConfig@JobsFlutterBaseConfigDemo/.项目相关报告/Flutter-App骨架资产盘点.md>)、[React Native](<../JobsBaseConfig@JobsRNBaseConfigDemo/.项目相关报告/RN App 骨架资产盘点.md>) | 宽窗收拢目录，首组避让浮钟，短窗菜单可滚动。iPad Pro 模拟器已核对浅色与深色首页。分别通过 53、33 项测试，旋转及分屏按组件尺寸验证。Flutter 在隔离副本处理已迁至 SwiftPM 的依赖。 |
| [JavaScript](<../JobsBaseConfig@JobsJavaScriptBaseConfigDemo/.项目相关报告/JavaScript App 骨架资产盘点.md>)、[Vue 3](<../JobsBaseConfig@JobsVue3BaseConfigDemo/.项目相关报告/Vue 3 App 骨架资产盘点.md>)、[uni-app](<../JobsBaseConfig@JobsUniAppBaseConfigDemo/.项目相关报告/uni-app App 骨架资产盘点.md>) | 三套首页均在 iPad Safari 模拟器打开，另以六种触控视口检查抽屉、菜单和世界时钟。JavaScript 另验 WKWebView 宿主。uni-app 已核对 App 资源中的通用设备与四向配置，未组装 IPA。 |
| [Android Java](<../JobsBaseConfig@JobsAndroidJavaBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md#tablet-window>)、[Android Kotlin](<../JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md#tablet-window>) | Pixel Tablet API 37 模拟器验证横竖屏、400 dp 窄窗及 440 和 770 dp 双窗口。目录、抽屉和浮层随窗口变化，两端各通过 3 项仪器测试。 |
| [ArkTS](<../JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md#tablet-window>)、[仓颉](<../JobsBaseConfig@JobsHarmonyOSCangjieBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md#tablet-window>) | 两端声明平板、旋转、分屏和浮窗，限制正文与抽屉宽度。ArkTS 通过 19 项组件测试及未签名 HAP 构建。仓颉通过 17 项脚本测试，缺配套 SDK 和构建插件，未编译 HAP。两端均待平板实测。 |

## <span id="home-clock-20261213">2026-12-13 · 首页浮钟与世界时钟</span>

父仓内 12 套 Demo 和同级 OC 新工程统一首页操作。浮钟默认显示，短按进入「世界时钟」，标题相对页面水平居中。原地长按后松手直接关闭，回到首页或重启遵守已保存的选择。可在首页设置中重新开启。长按移动后吸边，拖回原点或取消手势不会关闭或跳转。离开首页时临时隐藏不改写偏好。

各工程的设置键、生命周期、实现文件与验收记录见下表链接。原生构建、模拟器操作和手势逻辑测试分开记录。

| 工程与资产盘点 | 本轮实现及验证 |
| --- | --- |
| [Flutter](<../JobsBaseConfig@JobsFlutterBaseConfigDemo/.项目相关报告/Flutter-App骨架资产盘点.md#world-clock-contract>) | iOS 27.0 模拟器实测关闭、重启、设置恢复、短按进入及标题居中。首页、浮动控件、时钟及开屏 44 项通过。主工程共 884 项通过，2 项按需截图测试跳过。 |
| [Swift UIKit](<../JobsBaseConfig@JobsSwiftBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>)、[SwiftUI](<../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>) | 两套临时副本构建通过，iOS 27.0 模拟器验证长按关闭、设置恢复、短按跳转及标题中线。两套都验证了拖动后进入世界时钟、返回保留位置。UIKit 另验时间格式记忆，SwiftUI 另验重启后继续隐藏及读屏入口消失。临时依赖处理详见各自盘点。 |
| [OC 旧](<../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>)、[OC 新](<../../JobsOCBaseConfigDemo@ByPods/.项目相关报告/App骨架功能盘点.md>) | 两套控制器都由现有首页设置持久化显隐，长按识别后跟踪整段移动。两套 Debug 构建通过，iOS 27.2 模拟器分别实测拖动、短按、标题居中、长按无弹窗关闭及设置恢复。未实测关闭状态跨重启。 |
| [Android Java](<../JobsBaseConfig@JobsAndroidJavaBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md>)、[Android Kotlin](<../JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md>) | 两份 Debug APK 构建通过。API 36 模拟器分别验证短按、标题居中、长按、重启、设置恢复、拖动吸边、拖回及取消。 |
| [ArkTS](<../JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md>)、[仓颉](<../JobsBaseConfig@JobsHarmonyOSCangjieBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md>) | ArkTS 签名 HAP 构建及 10 项手势用例通过，未连接设备。仓颉在本地时间之外补齐 37 个 UTC 偏移的实时日期与时间，按偏移标示。170 条路由及资源校验通过，缺配套 SDK，构建及实屏待验。 |
| [JavaScript](<../JobsBaseConfig@JobsJavaScriptBaseConfigDemo/.项目相关报告/JavaScript App 骨架资产盘点.md>)、[Vue 3](<../JobsBaseConfig@JobsVue3BaseConfigDemo/.项目相关报告/Vue 3 App 骨架资产盘点.md>)、[uni-app](<../JobsBaseConfig@JobsUniAppBaseConfigDemo/.项目相关报告/uni-app App 骨架资产盘点.md>) | 三套 H5 生产包在 Chrome 两种尺寸验证鼠标和触屏操作，共 12 轮通过。uni-app 额外阻止关闭时点中下层 Demo。原生宿主及小程序设备待验。 |
| [React Native](<../JobsBaseConfig@JobsRNBaseConfigDemo/.项目相关报告/RN App 骨架资产盘点.md>) | TypeScript 检查、3 项目录测试、6 项临时手势测试和双端 Expo 导出通过。原生设备交互待验。 |

## <span id="semantic-theme-20261212">2026-12-12 · 模板主题色与外观切换</span>

| 子工程资产盘点 | 配色入口 | 验证范围 |
| --- | --- | --- |
| [iOS UIKit](<../JobsBaseConfig@JobsSwiftBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>)、[OC 老工程](<../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>)、[OC 新工程](<../../JobsOCBaseConfigDemo@ByPods/.项目相关报告/App骨架功能盘点.md>) | 世界时钟的文字、卡片等角色接入宿主主题资源，旧主题包按角色回退。 | 三份生产主题实现均在模拟器中核对了浅色、深色及旧包回退。 |
| [SwiftUI](<../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/.项目相关报告/App骨架功能盘点.md>) | 页面通过 AppPalette 获取动态色，根视图继续使用原主题偏好。 | 模拟器核对了世界时钟和浮钟的明暗色值。 |
| [Java](<../JobsBaseConfig@JobsAndroidJavaBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md>)、[Kotlin](<../JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md>) | 壳层色表集中定义日夜角色，沿用现有访问接口。 | 两个 Debug APK 构建通过。 |
| [ArkTS](<../JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md>)、[仓颉](<../JobsBaseConfig@JobsHarmonyOSCangjieBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md>) | ArkUI 与仓颉分别从各自壳层色表读取当前模式对应的角色。 | ArkTS 签名 HAP 构建通过。仓颉核对了 5 组共 10 个色值，本机缺少匹配 SDK，HAP 待验。 |
| [Flutter](<../JobsBaseConfig@JobsFlutterBaseConfigDemo/.项目相关报告/Flutter-App骨架资产盘点.md>)、[React Native](<../JobsBaseConfig@JobsRNBaseConfigDemo/.项目相关报告/RN App 骨架资产盘点.md>) | Flutter 复用 ThemeExtension，React Native 通过偏好 Context 分发独立色表。 | Flutter 与 React Native 自动化回归通过。 |
| [JavaScript](<../JobsBaseConfig@JobsJavaScriptBaseConfigDemo/.项目相关报告/JavaScript App 骨架资产盘点.md>)、[Vue 3](<../JobsBaseConfig@JobsVue3BaseConfigDemo/.项目相关报告/Vue 3 App 骨架资产盘点.md>)、[uni-app](<../JobsBaseConfig@JobsUniAppBaseConfigDemo/.项目相关报告/uni-app App 骨架资产盘点.md>) | 主题文件集中定义颜色，经根节点样式或响应式状态交付已打开的页面。 | 三个 H5 产物在 Chrome 验证了浅色、深色及切回浅色。 |

## 一、<span id="baseline">OC 新工程与 Swift UIKit 双基准</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 工程 | 巡检定位 | 当前证据 |
| --- | --- | --- |
| OC 新工程 | 双基准之一。父仓旁的 `JobsOCBaseConfigDemo@ByPods`，用 CocoaPods 相对 `:path` 接入 `JobsModules`。示范组件拆分、资源归属、宿主集成及原生能力。 | [OC byPods 分支](https://github.com/JobsKits/JobsOCBaseConfigDemo/tree/byPods) · [本机启动入口](../../JobsOCBaseConfigDemo@ByPods/JobsOCBaseConfigDemo/启动入口/main.m) · [本机 Pod 依赖](../../JobsOCBaseConfigDemo@ByPods/Podfile.deps) |
| Swift UIKit | 双基准之一。现代原生目录、子入口、App 骨架交互和现有跨端路由表的对照来源。依赖以 `JobsModules` 为主，另有独立 SwiftPM 使用示例。 | [App 骨架功能盘点](../JobsBaseConfig@JobsSwiftBaseConfigDemo/.项目相关报告/App骨架功能盘点.md) · [Pod 依赖](../JobsBaseConfig@JobsSwiftBaseConfigDemo/Podfile.deps) |
| OC 老工程 | 父仓内 `JobsBaseConfig@JobsOCBaseConfigDemo`，对应 `main` 形态。自有能力沿用主 target 集成。 | [App 骨架功能盘点](../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md) · [Pod 依赖](../JobsBaseConfig@JobsOCBaseConfigDemo/Podfile.deps) |
| SwiftUI | 独立对齐工程。用本地 Pod 接入语音、联系人、头像与认证等能力，目录有独立的 SwiftUI 页面和系统入口。 | [App 骨架功能盘点](../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/.项目相关报告/App骨架功能盘点.md) · [Pod 依赖](../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/Podfile.deps) |

两套基准的当前数据库目录均包含 Core Data、FMDB、Realm、WCDB、ObjectBox。SwiftUI 的对应目录现有 FMDB、Realm、Core Data。其他端按 CRUD、重启持久化、异常回滚、路径与日志反馈核对行为，使用各自可用的数据库和 API。OC 新工程的模块边界与 Swift UIKit 的资产条目应合并逐项对照。同一能力只登记一次，保留双源链接、入口、默认值、持久化、生命周期和验证用例。现有 169 条 Swift 目录可作为起点，再纳入 OC 独有项和 Swift 后续增量。每个端可继续保留自己的平台专属示例。 [原生 iOS Demo 需求复核](<./原生 iOS Demo 需求复核.md>)

- **两套基准本身也有差异。** OC 新工程开屏 8 秒、初始偏好为白天，Swift UIKit 开屏 5 秒、初始偏好为跟随系统。先把差异登记到能力表，再确定各端共同默认值。 [OC 新工程骨架盘点](../../JobsOCBaseConfigDemo@ByPods/.项目相关报告/App骨架功能盘点.md) · [Swift UIKit 骨架盘点](../JobsBaseConfig@JobsSwiftBaseConfigDemo/.项目相关报告/App骨架功能盘点.md)
- **冻结巡检清单已有路径迁移和摘要变化。** 以 `routes.json`、`Flows.json` 内的唯一 `catalogDigests` 为口径，OC 新工程 764 个键中，428 个文件路径缺失、30 个摘要变化。Swift UIKit 512 个键中，291 个路径缺失、130 个摘要变化。更新目录与摘要后再用作对齐输入，169 条跨端目录继续作为旧快照复核。 [OC 新巡检清单](../../JobsOCBaseConfigDemo@ByPods/ScriptsByPods/自动化测试相关脚本/【MacOS】🧪iOS自动巡检.command/Coverage/routes.json) · [Swift 巡检规则](../JobsBaseConfig@JobsSwiftBaseConfigDemo/Scripts/ScriptsByDevTools/【MacOS】🧪iOS自动巡检.command/Coverage/README.md)

## 二、<span id="coverage">各端覆盖与可复用能力</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

下表从 React Native 到仓颉的八套工程沿用 18 组、144 个一级目录节点、合计 169 个节点的 Swift 快照。其中 6 个是通往子列表的节点，163 个是叶子。接通栏包含可执行实验、控件或服务样例，验收还要逐项核对平台行为。状态按「接通／部分／待移植」列出，6 个子列表独立计数。

| 工程 | 叶子状态 | 本地依赖和代表性缺口 |
| --- | ---: | --- |
| SwiftUI | 独立目录 | 已消费本地 Pod。数据库、UIKit 控件和系统能力按 SwiftUI 真实演示逐项对齐，详见上节。 |
| Flutter | 源码静态复算 426 个注册 ID | `JobsByPubs` 当前有 10 个直接 `path` 依赖，10 个包均设 `publish_to: none`。Foundation、运行时、平台桥接、刷新、头像和联系人等已有实际入口。目录注册含 Flutter 专有控件与 8 个集合入口，排除 37 个集合子项后为 389 个目录索引候选。历史原生映射需要随双基准更新。 [目录聚合](../JobsBaseConfig@JobsFlutterBaseConfigDemo/lib/demo_hub/hub_catalog.dart) · [依赖声明](../JobsBaseConfig@JobsFlutterBaseConfigDemo/pubspec.yaml) · [原生对照](../JobsBaseConfig@JobsFlutterBaseConfigDemo/docs/原生功能对照.md) |
| React Native | 118／2／43 | 6 个 npm workspace 包。五组数据库基于 Expo SQLite，CONNECT、TRACE 和部分原生设备能力待适配。 [路由对照](<../JobsBaseConfig@JobsRNBaseConfigDemo/.项目相关报告/RN 路由对照表.md>) · [包声明](../JobsBaseConfig@JobsRNBaseConfigDemo/package.json) |
| uni-app | 117／2／44 | 3 个 npm workspace 包。数据库示例走 uni 本地存储，H5、微信小程序和离线 App 的能力及验证分别登记。 [路由对照](<../JobsBaseConfig@JobsUniAppBaseConfigDemo/.项目相关报告/uni-app 路由对照表.md>) · [包声明](../JobsBaseConfig@JobsUniAppBaseConfigDemo/package.json) |
| Vue 3 | 117／2／44 | 3 个 npm workspace 包。数据库示例走 localStorage，跨域请求受 HTTPS、CORS 和浏览器方法限制。 [路由对照](<../JobsBaseConfig@JobsVue3BaseConfigDemo/.项目相关报告/Vue 3 路由对照表.md>) · [包声明](../JobsBaseConfig@JobsVue3BaseConfigDemo/package.json) |
| 原生 JavaScript | 22／45／96（基线） | 1 个 npm workspace 包。WebSocket 已接入浏览器目录并通过实际联调，见下文。头像、手写板、双风格认证等按现行路由表核对。 [路由对照](<../JobsBaseConfig@JobsJavaScriptBaseConfigDemo/.项目相关报告/JavaScript 路由对照表.md>) · [包声明](../JobsBaseConfig@JobsJavaScriptBaseConfigDemo/package.json) |
| Android Java | 104／6／53 | `:app → :shell,:demos`，`:demos → :jobsui`。五个同名数据库入口目前由 Android SQLite helper 分文件演示。 [路由对照](<../JobsBaseConfig@JobsAndroidJavaBaseConfigDemo/.项目相关报告/Android 路由对照表.md>) · [Gradle 模块](../JobsBaseConfig@JobsAndroidJavaBaseConfigDemo/settings.gradle) |
| Android Kotlin | 104／6／53 | 同样使用本地 Gradle 模块。两工程 `jobsui/src` 当前逐文件相同，各自维护了物理副本。AppDoor 宿主示例的密码下限已出现 Java 4、Kotlin 6 的差异，基准行为需同表核对。 [路由对照](<../JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo/.项目相关报告/Android 路由对照表.md>) · [Gradle 模块](../JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo/settings.gradle) |
| HarmonyOS ArkTS | 50／0／113 | 通过本地 `file:` 消费 HAR。48 个既有实验之外，头像和认证已有实际入口，原路由报告仍显示 48／0／115。目录中的数据库示例目前以 Preferences 演示。 [路由对照](<../JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo/.项目相关报告/HarmonyOS 路由对照表.md>) · [路由分发](../JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo/entry/src/main/ets/pages/Index.ets) |
| HarmonyOS 仓颉 | 1／1／161 | CJPM 本地包由 `entry` 实际消费。可运行叶子为倒计时，文本统计部分接通。已有包测试证据，完整 HAP 的历史验证卡在构建支持包。 [路由对照](<../JobsBaseConfig@JobsHarmonyOSCangjieBaseConfigDemo/.项目相关报告/HarmonyOS 路由对照表.md>) · [骨架与验证](<../JobsBaseConfig@JobsHarmonyOSCangjieBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md>) |

RN、uni-app、Vue 3 和 JavaScript 的 npm 宿主与 13 个子包均有 `private: true`。锁文件的 workspace 链接均解析到工程内，从 `/tmp` 调用四份 `postinstall` 检查全部通过。RN、原生 JavaScript 和 Vue 3 现有 Node 测试共通过 14 项。uni-app 当前工作区缺少锁定的 TypeScript 5.4.5，测试未能启动，目录和分发已按源码静态核对。头像、认证、联系人、语音和冻结表格宜按实际入口对照输入、状态、资源、数据读写与退出清理。AR、PiP、蓝牙等需逐目标核对平台 API、权限和设备条件。

### 2.1、<span id="website-navigation">父仓官网资产盘点</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

| 入口与实现 | 默认行为、存储及生命周期 | 验证范围与差异 |
| --- | --- | --- |
| [官网首页](../.官网/index.html) · [样式](../.官网/style.css) | 桌面与手机共用一个页面、一条路由。顶栏常驻，「项目官网」标题与搜索栏在目录内吸顶，目录下接页脚。按顶栏与标题实高为分组链接、键盘焦点留位。 | 本机无头 Chrome 在 1366、1024、820、390、320 像素宽度切换十种语言，核对吸顶、组末退出、分组直达和刷新。 |
| [项目官网](../.官网/index.html#tools) · [导出校验](../.github/Pages/Build.mjs) | 15 张卡片保留 GitHub 源码链接，16 个工程各有官网和组件目录。顶栏、卡片、页脚在 GitHub 文字左侧各显示一个随站打包的图标。OC 按 `main` 和 `byPods` 分行，两个分支均从 `JobsModules/` 打开组件目录。双击源码访问本机子站，独立导出和 HTTP 访问使用各仓 Pages。外链单独打开，原页保留筛选和位置。 | 2026-12-31 用隔离索引导出 6 个文件，核对两个 OC 分支的组件链接。Chrome 159 在 1366 和 390 像素宽度下离线实点两处组件入口，核对目录、标题、筛选及新窗口隔离，线上发布和真机待验。2026-12-27 在本机 Chrome 159 断网实点 13 个工程首页和 13 个组件目录，核对目标、标题、分支及新页无 opener。隔离索引导出 6 个文件，首页 SHA-256 前 12 位为 `09308b4ff55e`。12 组错误输入均被拦截，包括 OC 分支互换、Swift 旧目录、uni-app 和 RN 路径错误。未发布新版父页，手机真机待验。 |
| [八设备首图](../.官网/Scene.js) / [静态回退](../.官网/Preview.png) | 默认同屏展示两台电脑、三台平板、三部手机。切换分类突出对应设备，拖动或方向键可旋转，Home 或复位按钮恢复角度。离屏暂停，刷新重置，图中设备不参与工程计数。 | [浏览器验收](./工程官网交互体验验收.md#device-hero)覆盖四档宽度、十语、明暗、键盘与鼠标、回执、WebGL 失效和恢复。静态回退使用中文预览，真机待验。 |
| [工程勾选项](../.官网/index.html#tools) / [卡片回归](../.Scripts/VerifyProjectChecks.mjs) | 分类内按 PC 端、手机端分区。勾选项分四类，类别内按列对齐，窄卡两列。只读，不写入用户偏好。 | [工程卡片验收](./工程官网交互体验验收.md#project-checks)核对源码和导出页面的 17 个 GitHub 图标、分区、列坐标及筛选结果。 |
| [线上入口检查](../.官网/app.js) | 卡片接近视口时分别检查首页和组件目录。404、410 时改为对应分支的官网说明或组件源码。旧站只跳组件库时替换工程首页入口。网络异常保留原地址，刷新重查，不持久化。 | 2026-12-26 记录为 1 个首页、2 个组件库跳转和 10 个 404。2026-12-27 用本机导出页复查公网，OC 两分支、Swift UIKit、SwiftUI、Flutter 的 5 个首页和 5 个组件目录均返回 200。Android 两仓、鸿蒙两仓、JavaScript、RN、uni-app、Vue 3 的 Pages 均返回 404，16 个 GitHub 备用链接逐一访问均返回 200。另用模拟响应验证 410、旧跳转、断网、503 及刷新后恢复。 |
| [分支和组件目录筛选](../.官网/index.html#tools) · [布局](../.官网/style.css) | 默认全部显示，计数区分子仓和工程。`main`、`byPods` 精确筛选 OC 分支，组件目录名按关键词匹配。无结果时可重置分类和搜索。筛选只留在当前页。 | 2026-12-27 按 `impeccable` 精修官网主按钮与组件入口，复查桌面和窄屏截图。源码与隔离导出各在 1366、1024、820、571、390、320 像素核对十种语言、明暗布局和链接读屏名称。另验跟随系统、刷新恢复、键盘、清空筛选及首尾跳转。 |
| [官网主题和语言](../.官网/app.js) · [离线检查](../.Scripts/VerifyWebsitePreferences.mjs) | 顶栏右侧并排选择主题、语言。默认跟随系统，也可手动选择白天或黑夜及十种语言。父仓使用浏览器的 `stack.theme`、`stack.language`，刷新恢复选择。子站沿用各自偏好，不写 App 配置。设备标签、导航和搜索提示随语言更新。 | 2026-12-27 在本机 Chrome 离线核对 233 页，含父仓、12 个工程首页、12 个组件目录、201 个组件页及 7 个接入说明。1360、320 像素下逐页核对两个入口、主题、语言、导航或标题变化、页面宽度和刷新恢复。浏览器偶发清空本地文件存储，独立诊断键与站点偏好同时丢失时换新页重测。部分技术正文、演示和图表保留中文，未做逐句审校、真机或线上验收。范围不含父仓目录外的 OC byPods 工作树。 |
| [筛选与首尾锚点](../.官网/app.js) | 默认显示全部工程。滚动、筛选和窗口变化后重算右下角箭头。点击立即跳转，到达一端隐藏该方向，页中双向可用，整页可见时都隐藏。状态随当前页面更新，浏览器保留锚点，不另存偏好。 | 已验分类、搜索、无匹配、清空、长短页变化与两个方向的即时跳转。源码及隔离导出通过本地回归，未发布新版，手机真机待验。 |

## 三、<span id="privacy">源码私有、换机恢复与发布准备</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

- **私有是源码权限和包发布策略两层。** 2026-11-29 GitHub API 返回父仓、OC、Swift UIKit、SwiftUI、Flutter 五仓均为 `public`。OC `byPods`、Swift UIKit `main` 和 Flutter `main` 的包目录已可公开读取。本地 `:path`、`publish_to: none` 和 npm `private: true` 控制依赖来源或对应 registry 发布，公开 Git 中的源码仍可浏览。Gitee 的匿名只读 API 未返回对应项目的可见性。 [父仓](https://github.com/JobsKits/JobsBaseConfig) · [OC JobsModules](https://github.com/JobsKits/JobsOCBaseConfigDemo/tree/byPods/JobsModules) · [Swift JobsModules](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/tree/main/JobsModules) · [Flutter JobsByPubs](https://github.com/JobsKits/JobsFlutterBaseConfigDemo/tree/main/JobsByPubs)
- **本机有源码和干净检出是两个状态。** 父仓索引只登记 OC 老工程、Swift UIKit、SwiftUI、Flutter 四个 gitlink。RN、uni-app、Android Java、Android Kotlin、ArkTS 有独立 Git 元数据，当前各无首个提交。JavaScript、Vue 3、仓颉是父仓的未跟踪普通目录。父仓的五份新 workflow 也未进入当前 HEAD。SwiftUI 目录有可读工作树和固定提交，父仓的 `git submodule status` 当前显示未初始化，换机应按父仓实际登记验证。 [子模块配置](../.gitmodules) · [父仓导航](../README.md)
- **包目录也要可恢复。** 当前 OC 新、Swift UIKit、SwiftUI 都声明并消费本地 `JobsContactIndex`，三份各 7 个文件，本机逐文件摘要一致，均未被各仓索引跟踪。OC 老工程另有编入主 target 的版本。两套 OC 的现有 `Podfile.lock` 受 `*.lock` 忽略，Swift UIKit、SwiftUI 已跟踪该锁文件。复做原有构建时应同时记录外围第三方依赖的实际解析版本。

| 生态 | 继续本地源码消费 | 将来发布前的验证 |
| --- | --- | --- |
| OC / Swift | 在可控源码区保存 podspec、版本、公开头、资源和 test specs。宿主继续相对 `:path`。 | 在授权的分发副本上检查 spec、源版本与资源，独立消费者实际集成。 [CocoaPods Podfile](https://guides.cocoapods.org/using/the-podfile.html) |
| Flutter | 保留 `JobsByPubs` 及 `publish_to: none`，用相对 `path` 和公开 Dart 入口。 | 单包验证资源、平台插件和依赖闭包。要发到 pub.dev 的包须先替换 `path` 依赖，再做发布预检。 [Dart 依赖](https://dart.dev/tools/pub/dependencies) · [Dart 包清单](https://dart.dev/tools/pub/pubspec) |
| RN / uni-app / Web | 保留各工程 workspaces、锁文件、`private: true` 和 `postinstall` 校验。同一个子包的共享逻辑先确认多消费者及平台依赖。 | 在分发副本做 pack 文件清单预检及 tarball 安装。若批准发布，再对该副本设置发布策略及目标 registry。 [npm 包清单](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/) · [npm pack](https://docs.npmjs.com/cli/v11/commands/npm-pack/) |
| Android | 保留两个独立宿主和 Gradle project 依赖。共用实现确有多个消费者时，在私有源码位置确定唯一来源。 | 构建 AAR，在临时本地 Maven 仓核对坐标与传递依赖，由干净的消费者构建。 [Android Library](https://developer.android.com/studio/projects/android-library) |
| HarmonyOS | ArkTS 保持本地 HAR／目录。仓颉保持 CJPM 相对路径模块，分别记录 HarmonyOS 工具链。 | ArkTS 验证 HAR 产物与独立消费者。仓颉验证库包、目标编译和真实 HAP 消费。 [HarmonyOS 本地依赖](https://developer.huawei.com/consumer/en/doc/harmonyos-guides/ide-hvigor-dependencies) · [仓颉 CJPM](https://docs.cangjie-lang.cn/docs/1.0.5/tools/source_zh_cn/cmd-tools/cjpm_manual.html) |

建议将需要保密的自有源码置于本机 Git 或受控私有仓，在干净工作区按固定版本准备到 Demo 的相对依赖目录。公开工程如需继续可构建，可保留公开示例并通过同一接口接入有权访问的私有实现。各生态先交付可安装的本地包及独立消费证据。外部发布仅在另行授权后对分发副本启用。

## 四、<span id="order">对齐顺序与验收</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

- **先确认可恢复的私有交付边界。** 从干净目录拿到工程、指定版本的本地包和必要资源。新工程的 Git 归属按既有独立工程边界决定，验证父仓导航能带到正确的来源。公开工作流只构建可公开的源码和产物。包含私有实现的构建与产物存放在本机或授权的私有边界。
- **再落地第一个双基准样板。** 用联系人字母索引核对从首页进入、字母点按与拖动、列表随动、当前字母状态、无该字母数据、无障碍和退出重开。用三个现有 iOS Pod 消费方及 Flutter 路径包验证。随后核对 Android 双宿主同包消费、ArkTS HAR 和仓颉本地包。包内留可复用能力和资源，App 留目录路由、示例数据、业务状态及宿主权限。
- **随后统一骨架与通用能力。** 优先对齐主题三态与重启恢复、十语与系统回退、搜索与最近、分组置顶和记忆、公共导航、刷新空态及生命周期。再推进头像／认证、网络与 WebSocket、数据库持久化及设备能力。Web、移动和小程序分别以真实目标验收。
- **构建证据随源码版本登记。** 11-28 的资产表记录 Flutter iOS Simulator Debug、Android Debug APK 和 754 项测试通过，原生 Android 双端有 APK 与模拟器抽测，ArkTS 有未签名 HAP，仓颉本地包测试 4 项通过。父仓 11-27 排查记录的是当时远端失败的具体提交，原生侧止于 OCR 归档下载，Flutter 止于依赖兼容的静态分析。现有工作树包含后续改动。承接时分别核验源码、构建、安装、真实交互及同一提交的 CI 回执。 [Flutter](../JobsBaseConfig@JobsFlutterBaseConfigDemo/.项目相关报告/Flutter-App骨架资产盘点.md) · [Android Java](<../JobsBaseConfig@JobsAndroidJavaBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md>) · [Android Kotlin](<../JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md>) · [ArkTS](<../JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md>) · [仓颉](<../JobsBaseConfig@JobsHarmonyOSCangjieBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md>) · [GitHub Actions 历史排查](<./2026-11-27 GitHub Actions 排查.md>)

## 五、<span id="hands-on-regression-20261129">联系人、搜索与头像轮播实机巡检修正</span>

| 入口 | 本轮改动与验证 |
| --- | --- |
| 联系人字母索引 | Swift UIKit、SwiftUI、OC 新旧和 Flutter 的现有 Demo 将列表置于导航栏下，右侧 A–Z／# 紧凑居中。圆形头像显示姓名首个完整字符，点击显示 Tips 并交给宿主回调。Swift UIKit、SwiftUI 和 OC 新旧均已验证模拟器交互。Flutter 已通过组件回归、iOS 模拟器构建和明暗界面打开。Android Java 与 Kotlin 也已接入独立联系人索引，页面验证见两端资产盘点。JobsIM iOS 复用同一索引规则及缺图头像，保留头像素材和行点按聊天各自的业务流程。JobsIM iOS 模拟器验证通过。 |
| 首页搜索 | Swift UIKit 与 OC 新旧的过滤结果带回原分组序号，结果行复用普通 Cell 配置。Swift UIKit 单独命中「编辑个人资料」显示第 14 组，行内省略控制器类名。Android Java 与 Kotlin 已跟 Swift UIKit 一样复用目录卡片、条目和原分组序号。SwiftUI 与 HarmonyOS 沿用各自现有结果结构。Flutter、React Native、原生 JavaScript 和 uni-app 的匹配行同步各自的普通行内容。 |
| 头像来源与轮播 | Swift UIKit、SwiftUI、OC 新旧、Flutter、Android Java／Kotlin、React Native、ArkTS、Vue 3、uni-app 中存在的头像 Demo 接入同类来源面板。相册和照相带图标并同组，取消独立红底白字。各端沿用现有媒体选取权限。轮播支持图片、视频、中央缓冲和当前视频声音开关。Swift UIKit 使用 BMPlayer，OC 新旧使用 ZFPlayer，Android Java／Kotlin 使用 AndroidX Media3。JobsIM iOS 换头像亦复用 Swift 来源面板。 |
| 搜索历史与崩溃日志 | 已有搜索历史的页面将单条删除改为只有图标，保留读屏名称。清空前确认，左「清空」右「取消」。Swift UIKit 与 OC 新旧的崩溃日志入口改为按次打开详情。平台未提供此日志入口时，保留实际有的搜索和导航结构。 |

Swift UIKit 五项、SwiftUI 四项、OC 新旧共十项、JobsIM 两项模拟器专项通过。Flutter 的联系人、头像轮播与首页目录共 21 项回归通过。React Native 的头像轮播和搜索历史已通过 iOS 模拟器专项。原生 JavaScript、Vue 3 与 uni-app 在移动视口的浏览器核对搜索历史交互。ArkTS 生成未签名 HAP。Android Java 与 Kotlin 均生成 Debug APK，并在 API 37 模拟器核对来源弹层、搜索历史和视频的解码恢复及喇叭切换。实体相机、系统诊断投递和硬件触感按各平台的验收范围记录。

[Swift UIKit](../JobsBaseConfig@JobsSwiftBaseConfigDemo/.项目相关报告/App骨架功能盘点.md) · [SwiftUI](../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/.项目相关报告/App骨架功能盘点.md) · [OC 新](../../JobsOCBaseConfigDemo@ByPods/.项目相关报告/App骨架功能盘点.md) · [OC 旧](../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md) · [Flutter](../JobsBaseConfig@JobsFlutterBaseConfigDemo/.项目相关报告/Flutter-App骨架资产盘点.md) · [Android Java](<../JobsBaseConfig@JobsAndroidJavaBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md>) · [Android Kotlin](<../JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md>) · [JobsIM](../../JobsProds/JobsIM/.项目相关报告/资产盘点/README.md#ios-contact-index-layout-avatar-20261129)

[React Native](<../JobsBaseConfig@JobsRNBaseConfigDemo/.项目相关报告/RN App 骨架资产盘点.md>) · [ArkTS](<../JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md>) · [原生 JavaScript](<../JobsBaseConfig@JobsJavaScriptBaseConfigDemo/.项目相关报告/JavaScript App 骨架资产盘点.md>) · [Vue 3](<../JobsBaseConfig@JobsVue3BaseConfigDemo/.项目相关报告/Vue 3 App 骨架资产盘点.md>) · [uni-app](<../JobsBaseConfig@JobsUniAppBaseConfigDemo/.项目相关报告/uni-app App 骨架资产盘点.md>)

## 六、<span id="demo-round-two-20261129">消息、空态、头像配色与刷新 Demo</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 功能 | 入口、状态与验证 |
| --- | --- |
| 一般站内信与进阶系统消息 | Swift UIKit、SwiftUI、OC 新旧、Flutter、RN、Android Java／Kotlin、ArkTS、Vue 3、uni-app 与原生 JavaScript 使用两项入口与各生态的可复用进阶列表。默认启用长按，编辑用稳定 ID 保存本次多选。列表和网格共用数据，删除先确认。原有普通站内信和详情保留。SwiftUI／RN／OC 新旧通过原生模拟器关键用例，Flutter 通过组件测试及 iOS 模拟器构建安装，Android 双端通过 API 37 模拟器实触，三个 Web 端通过移动视口。ArkTS 通过 OHPM 与 unsigned HAP。仓颉补接源码，本机缺少授权构建插件和 native sysroot。 |
| 崩溃日志 | Swift UIKit、OC 新旧共用各自进阶列表，关闭长按，空页只留一个「暂无数据」。按记录打开详情。Swift UIKit 按记录保存界面删除状态，由「清空」操作统一清除原始归档。OC 删除当次记录并保留其他日志。实际异常采集仍以平台诊断为准。 |
| 联系人头像着色 | Swift UIKit、SwiftUI、OC 新旧、Flutter 和 JobsIM iOS 的缺图联系人使用十色圆形占位，白字保留首个完整字符。Unicode NFKC、去首尾空格、POSIX 小写、UTF-8 FNV-1a 产生稳定索引。JobsIM 优先按用户名着色，照片和视频沿用原路径。JobsIM 模型及路由 UI、OC 新旧 UI、Flutter VM 与 Chrome 验证通过。 |
| 本地相册视频与通用空态 | Swift UIKit、SwiftUI、OC 新旧与 RN 通过 iOS 模拟器真实系统相册选择已导入的 MP4 并切换声音。视频经复制后加入轮播，页面离开或删除时清理临时数据。Swift UIKit 轮播不再叠加无业务用途的空态，通用空态副标题按明暗主题更新。相册设备和远程云媒体待验。 |
| Swift → Flutter | 单一 FlutterEngine 启动入口，Dart 就绪后才发送路由。故障可见并复位，模拟器连续两次显示、回传、退出均通过。 |
| 按钮覆盖 Cell 与按钮语法糖 | Swift UIKit 与 OC 新旧的覆盖列表有主副标题、两项紧凑 Cell 及缩短的导航下间距。Swift UIKit 另为 UIButton 语法糖加入圈数字，iOS 模拟器两页用例通过，OC 新旧整包通过。 |
| 双轴刷新 | Swift UIKit、Flutter、RN、Android Java／Kotlin、Vue 3 和 uni-app 的实际页面先展示自述，再展示可折叠的动画选择，下面是横向和竖向演示。Swift UIKit 四个槽位接入独立的同款动画实例，复用 JobsSwiftRefresher 与 JobsFuseAnimation。Swift UIKit 工程未找到通用折叠 Section Pod。RN 用原生动画近似 GIF／Lottie 预设。仅有镜像目录的工程已移除对应重复的闭包入口。Swift UIKit 及 RN 通过模拟器交互，Android 双端实测四个触发方向与共用动画，Flutter 6 项组件回归，Vue 3／uni-app 通过移动视口。 |

## 七、<span id="demo-follow-up-20261129">2026-11-29 消息、语音与首页联动复核</span>

| 入口 | 当前状态 |
| --- | --- |
| Swift UIKit、SwiftUI 站内信 | 进阶 Demo 固定显示表格，框架保留独立的表格与集合 Cell 配置。Swift UIKit 普通、进阶站内信复用左滑和长按两项 Pod。默认左滑删除只显示图标，保留读屏名称。SwiftUI 工作区及三项 Pod 的 8 个运行时用例通过。 |
| 崩溃日志 | Swift UIKit、OC 新旧以连续列表显示三条内置测试数据及独立真实日志。组删空即移除，完全为空时隐藏工具栏。样本删除按安装保存。OC 新工程由本地 Pod 提供左滑及长按扩展，旧工程编入主 target，两套 OC 通过分组、详情返回、删除、空态与重启专项。 |
| 首页联动 | Swift UIKit 去掉第二条入口副标题，两条目的页调整明暗主题对比及长文字换行，保留原联动框架。iPhone 13 模拟器核对六个明暗画面。OC 新旧对应页面通过构建。Flutter 真实页面调整配色、换行与目录，19 项组件测试及主入口构建通过。Android 双端、RN、Vue、鸿蒙 ArkTS／仓颉的已有目录同步第二项文案，目的页依各工程盘点。 |
| Swift UIKit 语音 | 内容从实际 GK 导航栏下开始，iOS 27.2 模拟器截图核对波形、时长及播放入口完整可见。 |

## 八、<span id="inspection-and-websocket-20261201">自动巡检与 WebSocket 联调</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

内网终端继续使用 WebSocket 文本协议。新增运行入口保存各自的步骤、截图与结果。实际目标验证分列如下。

| 工程 | 入口、地址和运行 | 本轮验证 |
| --- | --- | --- |
| JavaScript、Vue 3、uni-app H5 | 功能目录的「WebSocket 双向通信」。浏览器选用当前页面的主机并可手工改 URL，运行状态随当前页面会话。各仓 `npm run automation` 产出截图和 JSON。 | 各有五项 Chrome 巡检通过，与原 Dart 终端真实双向收发并断开。JS、Vue 3 生产构建及 uni-app H5／微信小程序／App 编译通过。小程序和 App 的浏览器巡检不在本轮。 |
| Android Java、Android Kotlin | 功能实验室的 WebSocket 条目，可编辑本轮地址。独立 ADB 巡检启动已安装的应用，保存截图、界面树和结果。 | 两套均通过 Debug APK、Lint、模拟器启动巡检及与原 Dart 终端双向收发。通信实测使用 ADB 临时端口转发，物理 Wi-Fi 待验。 |
| HarmonyOS ArkTS、HarmonyOS 仓颉 | 功能实验室的 WebSocket 条目，按本轮地址连接。ArkTS 使用系统 WebSocket，仓颉宿主使用其随包网页。独立 HDC 巡检保存组件树、截图和结果。 | ArkTS unsigned HAP 构建通过。仓颉随包聊天逻辑和原 Dart 终端的文本往返通过，HAP 缺授权仓颉插件。两套 HDC 通过正常与失败夹具，实际目标运行待验。 |
| SwiftUI | 新的 WebSocket 条目、可编辑地址和 iOS 本地网络权限。沿用已有巡检工具的独立 WebSocket 专项。 | iPhone 17 Pro / iOS 27.2 模拟器两场景通过，含实际 WebSocket 握手、发收和主动断开。真机待验。 |
| Flutter | 「网络与存储 → 双向网络通信」。iOS 默认固定地址保留，其他目标继续可填地址。独立集成测试使用回环服务。 | macOS 实际运行，三步通信与三张截图通过。iOS 本轮未运行该专项。 |
| React Native | 现有 WebSocket 条目支持编辑地址。Dart 与 Maestro 专项记录 JUnit、服务日志和截图。 | 双端 Metro 打包、类型检查和目录检查通过。巡检编排已用夹具验证，Maestro 原生执行待验。 |

## 九、<span id="cross-platform-media-grid-20261204">跨端九宫格与朋友圈</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

「九宫格」用于单独核验组件，「朋友圈」复用只读九宫格。列表路由、示例动态及社交状态由宿主管理。九宫格展示最多九项，编辑时末尾留添加格，拖删后向前补齐。预览默认静音，图片、动图和视频共用一个浏览器。示例中的列表、草稿、点赞和评论只保存于当前演示会话。视频使用现有开屏视频。

| 工程与入口 | 模块和本轮验收 |
| --- | --- |
| Swift UIKit、OC 新旧 | 保留 UIKit／JobsAsyncUIKit 两套九宫格演示及 JobsAsyncUIKit 的朋友圈。Swift 与 OC 新工程使用本地 Pod，OC 旧工程编入主 target。 [Swift UIKit](../JobsBaseConfig@JobsSwiftBaseConfigDemo/.项目相关报告/App骨架功能盘点.md) · [OC 旧](../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md) |
| SwiftUI | `JobsSwiftUIMediaGrid` 本地 Pod 复用 UIKit 行为。iPhone 17 Pro 模拟器已打开两个页面，Stability 两项通过。 [组件与页面](../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/.项目相关报告/App骨架功能盘点.md#media-grid-and-moments) |
| Android Java、Android Kotlin | 两个宿主都集成独立的 `jobsmediagrid` Gradle 模块，各提供两个独立入口。两套 Debug APK 和 Lint 通过，手势、相机及触感待设备验证。Android API 26–27 的 GIF 显示静态帧。 [Java](<../JobsBaseConfig@JobsAndroidJavaBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md>) · [Kotlin](<../JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo/.项目相关报告/Android App 骨架资产盘点.md>) |
| HarmonyOS ArkTS、仓颉 | 各用独立的本地模块和各自的两个路由。ArkTS 签名 HAP 构建通过。仓颉目录、模块引用和资源检查通过，缺配套仓颉 SDK 及 `@ohos/cangjie-build-support`，尚未执行源码编译。 [ArkTS](<../JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md>) · [仓颉](<../JobsBaseConfig@JobsHarmonyOSCangjieBaseConfigDemo/.项目相关报告/HarmonyOS App 骨架资产盘点.md>) |
| Flutter | 本地 `JobsMediaGridByPub` 用于新九宫格和更新后的朋友圈页面。iOS 模拟器 App、Android Debug APK 及四项 Widget 回归通过，覆盖添加尾格、容量、长按交换和删除、阅览及评论。 [Flutter](../JobsBaseConfig@JobsFlutterBaseConfigDemo/.项目相关报告/Flutter-App骨架资产盘点.md#media-grid-and-moments) |
| 原生 JavaScript、Vue 3、uni-app | 各以私有 workspace 安装。JavaScript／Vue 3 通过生产构建及移动尺寸 Chromium 的拖删、尾格、视频静音和菜单测试。JavaScript 的两套 WebView 宿主均构建通过。uni-app 的 H5、微信小程序和 App 构建通过，H5 实测模式切换、视频预览和菜单收起，小程序与 App 手势待验。 [JavaScript](<../JobsBaseConfig@JobsJavaScriptBaseConfigDemo/.项目相关报告/JavaScript App 骨架资产盘点.md>) · [Vue 3](<../JobsBaseConfig@JobsVue3BaseConfigDemo/.项目相关报告/Vue 3 App 骨架资产盘点.md>) · [uni-app](<../JobsBaseConfig@JobsUniAppBaseConfigDemo/.项目相关报告/uni-app App 骨架资产盘点.md>) |
| React Native | 私有 `@jobs-rn/media-grid` workspace，九宫格及朋友圈均已注册。双端 Metro、iOS Release 模拟器构建启动及 Android Debug APK 通过。两个 Demo 的原生逐项触控待验。 [React Native](<../JobsBaseConfig@JobsRNBaseConfigDemo/.项目相关报告/RN App 骨架资产盘点.md>) |
| JobsIM 移动端 | iOS、Android、HarmonyOS 的发起申请使用编辑九宫格，接收确认使用只读九宫格。iOS 四项本地回归通过，Android APK、55 项单测及测试 APK 构建通过，HarmonyOS 未签名 HAP 构建通过。 [三端业务盘点](../../JobsProds/JobsIM/.项目相关报告/资产盘点/README.md#mobile-friend-request-grid-20261204) |

## 十、<span id="demo-sections-20261212">Demo 按首页 Section 整理</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 工程 | 源码与分组 | 本轮验收 |
| --- | --- | --- |
| Flutter | 首页 23 组对应顶层 Section。405 个原有 Demo 目录归入现有组，另有 25 个 Flutter／GetX Builder 独立示例。每组 README 提供入口。主题和导航沿用功能实验室。 | 工作区分析、完整 Widget 回归及主入口 Debug bundle 另见 [Flutter 资产盘点](../JobsBaseConfig@JobsFlutterBaseConfigDemo/.项目相关报告/Flutter-App骨架资产盘点.md#demo-sections-and-builder-20261212)。 |
| iOS Swift UIKit、SwiftUI、OC 新旧 | 根据四个原生首页注册表整理 48 个 Section 和 334 项自维护源码路径。复用、第三方与生成代码由分组 README 引用。 | 4 个 Xcode 配置可解析，目标成员、README 链接和 Swift 语法通过检查。整包构建与模拟器运行待验。 |
| Android Java、Kotlin；鸿蒙 ArkTS、仓颉；JavaScript、React Native、uni-app、Vue 3 | 共 143 个首页 Section，移动 132 个实现文件。按平台现有注册表整理，仓颉的分组数据可生成随包目录。共享或依赖固定包结构的实现由分组说明指向。 | README 链接与迁移后的引用通过核对。RN 3 项、uni-app 4 项通过，两套鸿蒙目录检查各通过 170 条。Android 与部分 Web 整包受工具链和依赖限制。 |

跨仓仍使用各仓原来的路由 ID、分组顺序和偏好键。Swift UIKit 目录迁移后，下游活动注册表一并更新，1,172 条 Swift 源码引用已核对可达。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
