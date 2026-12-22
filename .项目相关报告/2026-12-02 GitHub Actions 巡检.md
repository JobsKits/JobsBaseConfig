# <span id="前言">2026-12-02 GitHub Actions 巡检</span>

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#jobs-toc-heading-1)
- [一、逐仓结果](#jobs-toc-heading-2)
- [二、本地修复与验证](#jobs-toc-heading-3)
- [三、仍待解决](#jobs-toc-heading-4)
- [四、2026-12-03 iOS 构建修复](#jobs-toc-heading-5)
- [五、2026-12-03 Windows 测试修复](#jobs-toc-heading-6)

</details>
<!-- jobs-toc:end -->

---

## <span id="jobs-toc-heading-1" data-jobs-toc="v2">🔥 前言</span><!-- jobs-toc:heading-end -->

> 当前总行数：37（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

## <span id="jobs-toc-heading-2" data-jobs-toc="v2">一、逐仓结果 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

巡检覆盖 15 个仓库、16 个目标分支与 22 个分支和工作流组合。目标提交上有 13 条已结束失败、6 条成功、2 条按路径条件未触发。另有 1 条 Windows 工作流仍运行，其中主测试 job 已失败。下表按 GitHub 目标分支 HEAD、工作流 ID、`head_sha` 和尝试次数对账，所列运行均为第 1 次尝试。

| 仓库与分支 | 目标提交 | 工作流结果和首错 |
| --- | --- | --- |
| JobsBaseConfig `main` | `ee40cdc` | 5 条失败。checkout 日志显示 `submodules: false`。Android 缺 Gradle Wrapper JAR，HarmonyOS 缺 ArkTS 构建脚本和仓颉 postinstall，RN、uni-app、Web 缺缓存所需的锁文件。[Android](https://github.com/JobsKits/JobsBaseConfig/actions/runs/46585378335) · [HarmonyOS](https://github.com/JobsKits/JobsBaseConfig/actions/runs/46585378321) · [RN](https://github.com/JobsKits/JobsBaseConfig/actions/runs/46585378346) · [uni-app](https://github.com/JobsKits/JobsBaseConfig/actions/runs/46585378339) · [Web](https://github.com/JobsKits/JobsBaseConfig/actions/runs/46585378351) |
| Android Java `main` | `5482841` | 失败。Wrapper 校验通过，安装固定 SDK 时 `sdkmanager: command not found`。[运行](https://github.com/JobsKits/JobsAndroidJavaBaseConfigDemo/actions/runs/46834105520) |
| Android Kotlin `main` | `6cd2c74` | 失败。与 Java 子仓同一命令缺失。[运行](https://github.com/JobsKits/JobsAndroidKotlinBaseConfigDemo/actions/runs/46834095354) |
| React Native `main` | `7df39b8` | 失败。类型与目录预检、Android JS bundle、iOS Simulator Release 通过，Android Debug APK 在 SDK 准备时找不到 `sdkmanager`。[运行](https://github.com/JobsKits/JobsRNBaseConfigDemo/actions/runs/46833825681) |
| JavaScript `main` | `9027d42` | 通过。[运行](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/actions/runs/46833843206) |
| Vue 3 `main` | `7b28ce4` | 通过。[运行](https://github.com/JobsKits/JobsVue3BaseConfigDemo/actions/runs/46833683320) |
| uni-app `main` | `fbeee0a` | H5、微信小程序及 App 离线资源编译通过。[运行](https://github.com/JobsKits/JobsUniAppBaseConfigDemo/actions/runs/46833747471) |
| HarmonyOS ArkTS `main` | `958899c` | 命令行工具摘要校验、未签名 HAP 构建及上传通过。[运行](https://github.com/JobsKits/JobsHarmonyOSArkTSBaseConfigDemo/actions/runs/46834005672) |
| HarmonyOS 仓颉 `main` | `3c3ddae` | 源码输入检查通过。原生 HAP 需要手动触发和授权的自托管 runner，本次推送按条件跳过。[运行](https://github.com/JobsKits/JobsHarmonyOSCangjieBaseConfigDemo/actions/runs/46833937780) |
| Flutter `main` | `2c0b42d` | 失败。Dart 分析、807 项测试及 Web 构建通过，2 项测试按配置跳过。Rust OCR 下载遇到 TLS 证书域名错误，iOS 模拟器构建未执行。[运行](https://github.com/JobsKits/JobsFlutterBaseConfigDemo/actions/runs/46833587959) |
| Objective-C `main` | `2a902a4` | 模拟器构建失败，Rust OCR 下载遇到同一 TLS 错误。协议图工作流按过滤条件未触发。[构建](https://github.com/JobsKits/JobsOCBaseConfigDemo/actions/runs/46344844023) · [旧提交的协议图](https://github.com/JobsKits/JobsOCBaseConfigDemo/actions/runs/44063217409) |
| Objective-C `byPods` | `f9548ac` | 模拟器构建失败，Rust OCR 下载遇到同一 TLS 错误。协议图工作流按过滤条件未触发。[构建](https://github.com/JobsKits/JobsOCBaseConfigDemo/actions/runs/46344733181) · [旧提交的协议图](https://github.com/JobsKits/JobsOCBaseConfigDemo/actions/runs/44169353395) |
| Swift UIKit `main` | `eb9814e` | 模拟器构建失败，Rust OCR 下载遇到同一 TLS 错误。[运行](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/actions/runs/46584579309) |
| SwiftUI `main` | `5bb414f` | Debug、Release 均在 Rust OCR 下载遇到同一 TLS 错误。[运行](https://github.com/JobsKits/JobsSwiftUIBaseConfigDemo/actions/runs/46833592914) |
| MacOS_Extension `main` | `3715b7d` | 通过。[运行](https://github.com/JobsKits/MacOS_Extension/actions/runs/46833095504) |
| WindowsOS_Extension `main` | `8ec1925` | 主测试 job 已失败，Flutter runner 测试仍在运行。Architecture 打印 873 项断言通过后以 1 退出，其余失败详见下节。[运行](https://github.com/JobsKits/WindowsOS_Extension/actions/runs/46833298054) |

## <span id="jobs-toc-heading-3" data-jobs-toc="v2">二、本地修复与验证 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

- 父仓 5 份工作流的各 job 在读取锁文件或执行脚本前，从父仓根目录检出该 job 消费的子模块。路径触发显式覆盖子模块指针和 `.gitmodules`。本机父仓 HEAD 为 `fd93082`，比远端 `ee40cdc` 多了已有未推送提交。在前者的干净检出中从 GitHub 初始化 8 个子模块，全部匹配父仓指针和必需输入，仓颉 postinstall 也通过。远端 `ee40cdc` 的 8 项必需输入均按其 gitlink 通过 GitHub API 核对。[checkout 的子模块配置](https://github.com/actions/checkout#usage) · [工作流路径过滤](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#filter-pattern-cheat-sheet)
- 父仓和子仓的 Android Java、Kotlin、RN Android 建置显式准备命令行工具，记录 `sdkmanager` 版本，沿用各构建既有 SDK 包版本及构建步骤。父仓 5 份和子仓 3 份工作流通过 `actionlint 1.7.12`，55 个 Bash 步骤通过语法检查。GitHub 上的 SDK 安装、Gradle、Lint 与制品待修复提交触发后验收。[实际 runner 镜像清单](https://github.com/actions/runner-images/blob/ubuntu24/20261122.23/images/ubuntu/Ubuntu2404-Readme.md#android) · [SDK 准备 action](https://github.com/android-actions/setup-android/tree/be39fa834029ff78f1a44aa3bb0819b8fc2bd8fd)
- 独立检出中的 JavaScript 8 项、Vue 3 7 项测试及生产构建均通过。双子模块检出复现了 uni-app 独立运行会跳过的 RN 目录一致性失败。父仓 uni-app 工作流现同时检出 RN，uni-app 的「首页联动切换子页面」条目按 Swift UIKit 和 RN 只显示标题。联合候选 4 项目录测试全部通过且无跳过，类型检查、H5、微信小程序和 App 资源编译及关键制品校验通过。Chrome 402 px 视口实点该条目，确认导航标题。正式验收需要父仓引用含此改动的 uni-app 提交。[uni-app 资产盘点](../JobsBaseConfig@JobsUniAppBaseConfigDemo/.项目相关报告/uni-app%20App%20骨架资产盘点.md)
- Windows 扩展修订 1 个 workflow 和 4 份测试，覆盖 Architecture 的 PowerShell 进程退出码、Flutter 工具入口和注册断言、OpenHarmony 测试仓库路径。隔离候选通过 `actionlint 1.7.12`，macOS PowerShell 7.7 的 1,469 项断言通过，并验证了预期子命令失败和真实断言失败的退出行为。Windows PowerShell 5.1 和实际 runner 待验。
- 复盘已写入现行 `jobs-github-actions`。补充父仓子模块检出与触发验证、Android SDK 命令准备、运行中工作流的单 job 取证，以及 PowerShell 测试退出码隔离。各补丁当前在本地，远端表格仍指向原运行。

## <span id="jobs-toc-heading-4" data-jobs-toc="v2">三、仍待解决 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

- Swift UIKit、SwiftUI、Objective-C 两分支和 Flutter 共 5 条工作流遇到相同的 ONNX Runtime C `1.24.2` 下载错误。本机无缓存请求也触发 `curl (60)`，候选端点未取得与锁定 SHA-256 `f7100a992d2a8135168c8afd831e6a58b465349101982aa58b3e11d36e600b54` 一致的原始归档。取得经校验的归档后，现有 `JOBS_OCR_ORT_ARCHIVE` 可接收本地路径，随后仍须跑完相应 iOS 构建。[上游归档声明](https://github.com/microsoft/onnxruntime-swift-package-manager/blob/main/Package.swift) · [上次排查](./2026-11-27%20GitHub%20Actions%20排查.md)
- Windows 主测试 job 的 11 项失败中，6 项仍待处理，涉及 WinForms 事务、带方括号的模块路径、Git 回退及 Flutter 打包的 fzf 夹具、Android AVD 启动、Git 代理的目录保护。独立 `runner-tests` 仍报告 `in_progress`，日志暂不可取。[主测试 job](https://github.com/JobsKits/WindowsOS_Extension/actions/runs/46833298054/job/143295448472) · [Flutter runner job](https://github.com/JobsKits/WindowsOS_Extension/actions/runs/46833298054/job/143295448689)

## <span id="jobs-toc-heading-5" data-jobs-toc="v2">四、2026-12-03 iOS 构建修复 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

- Swift UIKit、SwiftUI、Objective-C `main`／`byPods` 和 Flutter 的 CI 明确选用 `--ios-only`。供应仍是 Microsoft ONNX Runtime `1.24.2`，从官方 NuGet 取得 iOS arm64 真机及 arm64／x86_64 模拟器的静态库。NuGet 制品 SHA-256 为 `782564d3d68e87269ea1812cc94710ad06fe014faf093f01a6f89d0bd58719d3`。含 macOS 的五架构冷构建仍依赖 Apple Pod 归档。[Microsoft.ML.OnnxRuntime 1.24.2](https://www.nuget.org/packages/Microsoft.ML.OnnxRuntime/1.24.2)
- SwiftUI 和 Flutter 的隔离候选从空缓存下载并校验官方制品，完成原生 Rust OCR XCFramework 构建，产物包含全部预期 iOS 切片。错误摘要和离线缺包均在产物发布前被拒绝。真机 arm64 及两种模拟器架构均通过链接验证，真实 arm64 模拟器执行了 OCR。Flutter 按原锁文件离线恢复依赖，OCR 定向测试通过 14 项，1 项按既有配置跳过。Flutter 3.50.0、Xcode 27.2 的整包构建通过，`Runner.app` 含 arm64／x86_64 模拟器切片，CocoaPods 实际链接的静态库与新制品逐字节一致。
- SwiftUI 另修复部署锁与 CI 的 CocoaPods CDN 来源不一致。锁文件只调整 `SPEC REPOS` 的来源键，依赖版本、spec 校验值与 Podfile 摘要比对一致。隔离候选的部署锁定安装和 Xcode 27.2 Debug／Release 模拟器整包构建均通过，两份 ZIP 通过完整性校验，安装和启动成功。Debug App 的自动化 OCR 入口识别 35 行、1,326 个字符。OC `byPods` 的构建产物门禁同时支持显式 iOS 模式，已用与 runner 一致的 Ruby 3.4.13 跑过 19 项负向门禁和 30 项来源指纹验证，并对实际 SDK 校验 29 个文件。Swift UIKit 与 OC 两分支的完整托管构建待验。

## <span id="jobs-toc-heading-6" data-jobs-toc="v2">五、2026-12-03 Windows 测试修复 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

- 上一轮 `runner-tests` 最终在默认六小时上限取消。第一套用例通过。第二套在空设备列表反复选中索引 0，该位置现为「刷新设备」。本机复现后修正 Android 和 Harmony 的夹具，两端各验证一次刷新和返回。修复后，macOS PowerShell 7.7 的基础 Runner 套件通过 65 项，`FlutterRunnerVirtualStart` 通过 467 项断言。独立 job 增加有界时限和每套脚本的阶段输出。[原始运行](https://github.com/JobsKits/WindowsOS_Extension/actions/runs/46833298054/job/143295448689)
- 本地修复覆盖主 job 的 11 个失败步骤，包括 PowerShell 退出码、同名脚本包装寻址、WinForms 托盘语义、fzf 传输及菜单夹具、Flutter 工具和注册断言、Android AVD 创建与 Git 动态代理的平铺安装。Android AVD 和 Git 动态代理的隔离回归分别通过 47 和 135 项断言。WinForms、Windows PowerShell 5.1 和 MSVC 的目标 runner 验收仍待执行。[主测试 job](https://github.com/JobsKits/WindowsOS_Extension/actions/runs/46833298054/job/143295448472)
- Windows 精确候选树 `f64b0e6e856685e11e0a082664d77c2117611a0d` 包含 33 个修复文件，已排除工作区其余 21 个并行改动。原失败的 11 组测试及独立 Runner 的两套用例均在 macOS PowerShell 7.7 完成回归。候选通过 `actionlint`、45 段内联 PowerShell 解析、554 个 PowerShell 文件的语法和 BOM 校验。Git 代理在批测时静默超时，同一候选按工作流退出码语义单独复跑通过。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
