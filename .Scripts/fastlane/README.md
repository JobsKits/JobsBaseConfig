# JobsBaseConfig · [**Fastlane**](https://fastlane.tools/) 总入口

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、按工程选择任务](#jobs-toc-heading-2)
- [二、从当前目录运行](#jobs-toc-heading-3)
- [三、运行边界](#jobs-toc-heading-4)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：46（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

双击对应系统的入口，直接按回车，先选工程，再选任务。第一次用建议选 `AndroidJava → version` 读取应用版本，再用 `check` 检查本机环境。`--version` 查看 Fastlane 自身版本。[父仓脚本](../README.md)

| 系统 | 双击入口 | 可选工程 | 使用说明 |
| --- | --- | --- | --- |
| Windows | [【WindowsOS】🚀Fastlane.cmd](./【WindowsOS】🚀Fastlane.ps1/【WindowsOS】🚀Fastlane.cmd) | 9 个 Android、鸿蒙和跨端工程 | [PowerShell 参数和准备步骤](./【WindowsOS】🚀Fastlane.ps1/README.md) |
| macOS | [【MacOS】🚀Fastlane.command](./【MacOS】🚀Fastlane.command/【MacOS】🚀Fastlane.command) | 15 个直属工程和同级独立 OC 工程 | [zsh 参数和准备步骤](./【MacOS】🚀Fastlane.command/README.md) |

## <span id="jobs-toc-heading-2" data-jobs-toc="v2">一、按工程选择任务 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

两个入口从[子模块清单](../../.gitmodules)读取工程路径。Windows 跳过 iOS、原生 macOS 工程和 Flutter 的 `ios_simulator`。RN 的 `bundle_ios` 只导出 Metro 资源，Windows 也能使用。macOS 另查找父仓旁的 `JobsOCBaseConfigDemo@ByPods`，以 `OCByPods` 标识本地 Pod 版，`OC` 表示主工程源码版。

<span id="ipad-simulator">**选择 iPad 模拟器**</span>　在 macOS 上，`OC`、`OCByPods`、`Swift` 和 `SwiftUI` 的 `check` 和 `ui_test` 可用 `JOBS_STABILITY_SIMULATOR` 指定可用 iPad 的 UDID。`OC`、`OCByPods`、`Swift` 的 `test` 也按此选机。SwiftUI 的 `test` 为独立回归。指定设备不存在时停止。[选机示例](./【MacOS】🚀Fastlane.command/README.md#ipad-simulator)

未检出的子仓会显示「未就绪」。每次只运行一项。各工程的配置、锁文件、菜单、脚本和操作说明都在各自的 `Scripts/fastlane/`，单独检出后可直接使用。父仓命令不切换 Git 分支，不更新子模块。

| 工程短名 | `test` 覆盖范围 | `build` 产物 | 其他常用任务 |
| --- | --- | --- | --- |
| `OC`、`OCByPods`、`Swift` | 宿主模拟器单元测试 | Debug 模拟器 App | `ui_test`、`archive`、`export_ipa` |
| `SwiftUI` | 最近使用、时钟和 Core Data 的独立回归 | Debug 模拟器 App | `ui_test` 巡检、`archive`、`export_ipa` |
| `MacOSSwift`、`MacOSSwiftUI`、`MacOSOC` | 各工程的 `JobsSwiftModules` 或 `JobsOCModules` 包测试 | 同名工作区的 Debug 桌面 App | `release`、`archive` |
| `AndroidJava`、`AndroidKotlin` | Gradle Debug JVM 单测 | Debug APK | `lint`、`verify` |
| `Flutter` | 项目回归脚本 | Android Debug APK | `deps`、`analyze`、`web`、`ios_simulator`、`android_test` |
| `RN` | 组件、目录和平台检查 | iOS 和 Android 的 Metro 资源 | `typecheck`、`bundle_ios`、`bundle_android` |
| `HarmonyOSArkTS` | 依赖图谱与语言 | 未签名 HAP | `verify_components` |
| `HarmonyOSCangjie` | 图谱、语言和仓颉包 | 未签名 HAP | `test_packages` |
| `JavaScript`、`Vue3` | 工作区单元测试 | 生产页面 | `browser_test` |
| `UniApp` | 项目单元测试 | H5 | `browser_test`、`build_weixin`、`build_app_assets` |

## <span id="jobs-toc-heading-3" data-jobs-toc="v2">二、从当前目录运行 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

Windows PowerShell 示例

```powershell
$menu = ".\【WindowsOS】🚀Fastlane.ps1\【WindowsOS】🚀Fastlane.cmd"
& $menu --projects
& $menu --project AndroidJava --list
& $menu --project AndroidJava --run version
& $menu --project AndroidJava --run check
```

macOS 终端示例

```shell
launcher='./【MacOS】🚀Fastlane.command/【MacOS】🚀Fastlane.command'
"$launcher" --projects
"$launcher" --project OC \
    --list
"$launcher" --project OC \
    --run version
"$launcher" --project OCByPods \
    --run check
"$launcher" --project MacOSSwift --run build
"$launcher" --project AndroidJava \
    --run check
```

## <span id="jobs-toc-heading-4" data-jobs-toc="v2">三、运行边界 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

三个原生桌面工程各自使用同名工作区和 `My Mac`。运行 `check`、`build`、`release` 或 `archive` 前，先在对应子仓根目录执行 `pod install --no-repo-update`。产物位于该子仓的 `Scripts/fastlane/artifacts/`。`version` 和独立包的 `test` 可直接运行。详见 [Swift + AppKit](../../JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo/Scripts/fastlane/README.md)、[SwiftUI](../../JobsBaseConfig@JobsMacOSSwiftUIBaseConfigDemo/Scripts/fastlane/README.md)、[Objective-C + AppKit](../../JobsBaseConfig@JobsMacOSOCBaseConfigDemo/Scripts/fastlane/README.md)。

所有工程都支持 `check`、`version`、`test` 和 `build`。具体依赖、设备规则和产物位置见所选工程的说明。菜单默认选中体检，回车才执行。工程依赖准备、测试或构建可能访问网络、写缓存、更新测试设备数据或覆盖对应的构建产物。签名任务使用本机现有证书与描述文件。菜单不包含上传、提审或商店发布。

父仓菜单负责解析工程路径，所选工程提供任务清单与实现。独立 OC 工程无需登记为子模块，放在其他位置时直接使用该工程的本地入口。新增任务时同步修改目标工程的 `Fastfile`、`tasks.tsv` 和说明，在适用系统运行 `--list`、`--lanes` 和实际任务核对。更新启动器时同步父仓及可独立运行的同平台副本。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
