# JobsRemoteKits · 13 个宿主演练

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、菜单与验证证据](#hosts)
- [二、如何复核](#scope)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：23（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

在各工程首页搜索 JobsRemoteKits，打开离线示例。默认未共享，允许后仅练习画布可接收输入。先拒绝一次，再允许、点击、收回、重新点击、停止。收回不应清掉画面，停止要清屏。界面隐藏或销毁时停止，不写数据库。

## 一、<span id="hosts">菜单与验证证据</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

所有宿主共用一份 WebAssembly 示例。验证日期 2026-12-20。只有同时打开界面并操作才记作交互验证。

| 宿主 | 菜单和实现 | 验证状态 |
| --- | --- | --- |
| Android Java | 直播项目相关 · [页面](../../JobsBaseConfig@JobsAndroidJavaBaseConfigDemo/demos/src/main/java/com/jobs/androidjava/demos/Sections/live-media/JobsRemoteKitsLab.java) | API 36 模拟器搜索和点击通过 |
| Android Kotlin | 直播项目相关 · [页面](../../JobsBaseConfig@JobsAndroidKotlinBaseConfigDemo/demos/src/main/java/com/jobs/androidkotlin/demos/Sections/live-media/JobsRemoteKitsLab.kt) | API 36 模拟器搜索和点击通过 |
| Flutter | 微应用 · [页面](../../JobsBaseConfig@JobsFlutterBaseConfigDemo/lib/pages/demos/Section@微应用与容器技术学习/Demo@JobsRemoteKits/jobs_remote_kits.dart) | 47 项测试和 Web JS 版本交互通过。整包 WebAssembly 预检有旧音频库警告 |
| ArkTS | 直播项目相关 · [页面](../../JobsBaseConfig@JobsHarmonyOSArkTSBaseConfigDemo/entry/src/main/ets/ui/Sections/live-media/JobsRemoteKitsLab.ets) | 未签名 HAP 已构建。签名证书到期，未上机 |
| 仓颉 | 直播项目相关 · [页面](../../JobsBaseConfig@JobsHarmonyOSCangjieBaseConfigDemo/entry/src/main/cangjie/remote_kits_page.cj) | 注册和资源通过。缺 SDK 与构建插件，未编译 |
| JavaScript | 网络请求 · [页面](../../JobsBaseConfig@JobsJavaScriptBaseConfigDemo/src/Sections/networking/remote-kits.js) | 9 项测试和浏览器交互通过 |
| OC 老工程 | 数据、网络与文本 · [页面](../../JobsBaseConfig@JobsOCBaseConfigDemo/JobsOCBaseConfigDemo/业务逻辑/Demo@功能列表/Section@数据、网络与文本/Demo@JobsRemoteKits/JobsRemoteDemoVC.m) | iOS 27.3 模拟器调试路由和交互通过 |
| React Native | 微应用 · [页面](../../JobsBaseConfig@JobsRNBaseConfigDemo/JobsByRNPackages/JobsRNContainers/src/Sections/micro-apps/JobsRemoteKits.tsx) | 4 项路由测试、类型检查和双端 Metro 打包。原生 UI 待验 |
| Swift | 系统能力与硬件通信 · [页面](../../JobsBaseConfig@JobsSwiftBaseConfigDemo/JobsSwiftBaseConfigDemo/业务逻辑/控制器/Demo@功能列表根目录/Section@系统能力与硬件通信/Demo@JobsRemoteKits/JobsRemoteDemoVC.swift) | iOS 27.3 模拟器调试路由和交互通过 |
| SwiftUI | 实用 UI · [页面](../../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/JobsSwiftUIBaseConfigDemo/Demos/Section@实用UI@Sys/Demo@JobsRemoteKits/JobsRemoteDemoView.swift) | 同上，另核对暗色与自然到期 |
| uni-app | 微应用 · [页面](../../JobsBaseConfig@JobsUniAppBaseConfigDemo/JobsByUniPackages/JobsUniDemos/src/Sections/networking/RemoteKits.vue) | H5，5 项测试、类型检查和浏览器交互通过 |
| Vue 3 | 网络请求 · [页面](../../JobsBaseConfig@JobsVue3BaseConfigDemo/JobsByVuePackages/Demos/src/Sections/networking/RemoteKits.vue) | 8 项测试和浏览器交互通过 |
| OC 新工程 | 数据、网络与文本 · 同级独立工程 `JobsOCBaseConfigDemo@ByPods`，入口 `JobsRemoteDemoVC` | iOS 27.3 模拟器调试路由和交互通过 |

## 二、<span id="scope">如何复核</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

在同级产品目录 `JobsProds/JobsRemote` 执行 `node 测试/宿主/Verify.mjs`，按 .gitmodules 校对十二个子仓和独立 OC 新工程。核对 RN 的 JSON 解码内容及其他各端 HTML。首轮 13 份全部一致。移动真机及跨网未验。本地示例不连接远程设备，不注册系统级输入。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
