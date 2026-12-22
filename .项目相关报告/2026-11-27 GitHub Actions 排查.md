# <span id="前言">2026-11-27 GitHub Actions 排查</span>

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#jobs-toc-heading-1)
- [一、当前远端状态](#jobs-toc-heading-2)
- [二、原生构建的归档下载](#jobs-toc-heading-3)
- [三、Flutter 静态分析](#jobs-toc-heading-4)

</details>
<!-- jobs-toc:end -->

---

## <span id="jobs-toc-heading-1" data-jobs-toc="v2">🔥 前言</span><!-- jobs-toc:heading-end -->

> 当前总行数：21（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

## <span id="jobs-toc-heading-2" data-jobs-toc="v2">一、当前远端状态 <a href="#前言">🔼</a> <a href="#🔚">🔽</a></span><!-- jobs-toc:heading-end -->

以 [**GitHub Actions**](https://docs.github.com/en/actions) 运行详情和分支提交为准。四个仓库的五个分支当前提交对应的运行均已结束并失败。

| 项目与分支 | 提交 | 首个失败步骤 | 原始运行 |
| --- | --- | --- | --- |
| Swift UIKit `main` | `548044e` | OCR 源码构建下载 ONNX Runtime 时触发 `curl (60)` | [#61](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/actions/runs/46005961232) |
| SwiftUI `main` | `55738da` | Debug 和 Release 均在 OCR 源码构建时触发同一下载错误 | [#10](https://github.com/JobsKits/JobsSwiftUIBaseConfigDemo/actions/runs/46005781578) |
| Objective-C `main` | `4297689` | OCR 源码构建触发同一下载错误 | [#144](https://github.com/JobsKits/JobsOCBaseConfigDemo/actions/runs/46005541042) |
| Objective-C `byPods` | `b3f56a3` | OCR 源码构建触发同一下载错误 | [#145](https://github.com/JobsKits/JobsOCBaseConfigDemo/actions/runs/46007588248) |
| Flutter `main` | `5dd7aba` | `flutter analyze` 报 30 条依赖 API 不兼容错误 | [#9](https://github.com/JobsKits/JobsFlutterBaseConfigDemo/actions/runs/46007834610) |

## <span id="jobs-toc-heading-3" data-jobs-toc="v2">二、原生构建的归档下载 <a href="#前言">🔼</a> <a href="#🔚">🔽</a></span><!-- jobs-toc:heading-end -->

- 原始日志为 `curl: (60) SSL: no alternative certificate subject name matches target host name 'download.onnxruntime.ai'`。各运行未进入 CocoaPods 安装及 App 构建。Swift UIKit 以 `git archive` 干净导出的源码通过工具链预检，空缓存执行原有构建入口复现同一错误。
- 项目锁定 Microsoft ONNX Runtime `1.24.2` Apple Pod 归档，SHA-256 为 `f7100a992d2a8135168c8afd831e6a58b465349101982aa58b3e11d36e600b54`。上游 SwiftPM 声明的 URL 与校验值和项目一致。[Microsoft Package.swift](https://github.com/microsoft/onnxruntime-swift-package-manager/blob/main/Package.swift)
- 使用有效 HTTPS 探测相同版本和文件名。`onnxruntimepackages.z14.web.core.windows.net` 与 `onnxruntimepackages.azureedge.net` 返回 404，Azure Blob 静态站点容器直连返回 403。OC 既有 Actions 制品、缓存和 Release 未提供原始 ZIP，本机已查的工程与包缓存中也未找到。[Microsoft 使用的存储端点](https://github.com/microsoft/onnxruntime-extensions/blob/main/cmake/ext_ortlib.cmake)
- 同版 NuGet 包实际包含 iOS 真机与双架构模拟器静态框架，但缺少构建器需要的原生 macOS 双架构静态框架。原生构建恢复条件为取得与已锁定摘要一致的归档，或验证覆盖全部现有目标的替代发行方式。恢复后仍须按修复提交跑完各分支原有检查。[Microsoft.ML.OnnxRuntime 1.24.2](https://www.nuget.org/packages/Microsoft.ML.OnnxRuntime/1.24.2)
- OC 更早的 #143 和 #142 曾通过 OCR 准备。#143 在 `Libs` 测试构建超时，#142 在 `ApplicationTests Debug` 测试构建超时。当次证据对应各自提交。

## <span id="jobs-toc-heading-4" data-jobs-toc="v2">三、Flutter 静态分析 <a href="#前言">🔼</a> <a href="#🔚">🔽</a></span><!-- jobs-toc:heading-end -->

最新锁文件升级了 FilePicker、Riverpod、Device Preview 和 EasyLoading，业务和测试仍有旧 API 调用。该运行止于静态分析，测试、Web 及 iOS 检查未执行。后续 iOS 步骤调用的 Rust OCR 构建器也使用同一个 ONNX Runtime 下载地址。

本地修复迁移了 FilePicker 13.4.1 的四处选取和保存调用，并显式导入 Riverpod 3.5.0 的兼容 API。Device Preview 固定为 1.3.1，以保留路由内的预览工具栏。EasyLoading 固定为 3.0.5，以保留独立 Demo 对宿主提示浮层的接管与恢复。两者均与上一轮成功运行使用的版本一致。[Flutter #8](https://github.com/JobsKits/JobsFlutterBaseConfigDemo/actions/runs/44338605924)

隔离候选使用与远端失败运行一致的 [**Flutter**](https://flutter.dev/) 3.50.1 与 Dart 3.14.0。离线按锁文件安装和 21 项静态检查范围通过，回归测试通过 772 项，按原配置跳过 2 项截图测试，Web 构建成功。实际系统文件选择／保存交互与 iOS OCR、模拟器整包仍待验。修复尚未提交，远端最新运行仍是 #9。

<a id="🔚" href="#前言" style="color:green;font-weight:bold;">我是有底线的➤点我回到首页</a>
