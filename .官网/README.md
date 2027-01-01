# JobsBaseConfig · 官网

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、从源码到网站](#publish)
- [二、在本机预览](#preview)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：27（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

[访问官网](https://jobskits.github.io/JobsBaseConfig/) · [产品说明](../README.md) · [查看发布进度](https://github.com/JobsKits/JobsBaseConfig/actions/workflows/website-pages.yml)

在[项目官网](./index.html#tools)按技术栈或设备查找 16 个工程。15 个直属子仓中包含 3 个独立的 [**MacOS**](https://www.apple.com/macos/) 工程。子仓卡片上点「官网」查看工程首页，点「组件目录」查找组件和用法，点项目名称或 GitHub 查看仓库源码。Objective-C 的 `main` 和 `byPods` 各占一行，分别提供官网和组件目录。各子站独立发布，父仓提供入口。

每个分类先列「PC 端」，再列「手机端」。按独立工程计数，平板随手机端，OC 的两个分支各计一个。分类内无项目的一端显示 0，搜索时只显示有结果的分区。选择「Apple」可查看 3 个 MacOS 工程和 4 个 iOS 工程。搜 `MacOS` 或 `桌面` 可单独对照 [Swift/AppKit](../JobsBaseConfig@JobsMacOSSwiftBaseConfigDemo/README.md)、[SwiftUI](../JobsBaseConfig@JobsMacOSSwiftUIBaseConfigDemo/README.md) 和 [Objective-C/AppKit](../JobsBaseConfig@JobsMacOSOCBaseConfigDemo/README.md)。在卡片上点「官网」直达项目站，点「组件目录」直达该工程的 JobsModules 站。点系统版本旁的信息按钮可查看 [**Xcode**](https://developer.apple.com/xcode/) 运行方案、四个实验快捷键和各工程独有的五个本地包。按 Esc 关闭后继续筛选。直接双击源码里的 [index.html](./index.html)，弹窗还可打开该工程的 `README.md` 和 `JobsModules/README.md`。独立导出页和 HTTP 预览链接到子仓各自发布的 Pages，访问时无需本地源码。

[首页](./index.html)的「平板工程」按目录统计数量。点击 iPad、Android 或鸿蒙，分别显示 9、2、2 个工程。切换语言时保留所选设备，点「全部」清除快捷筛选。搜 `Safari` 只显示 JavaScript、Vue 3 和 uni-app。搜 `平板` 或 `tablet` 显示 13 个工程。OC 的 `main` 和 `byPods` 均支持 iPad，搜 `iPad byPods` 可单独查看后者。各卡片注明应用或浏览器入口，鸿蒙平板尚待设备验证。[按设备运行](../README.md#tablet-support) · [官网验收记录](../.项目相关报告/工程官网交互体验验收.md#tablet-portal)

## 一、<span id="publish">从源码到网站</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

每张[工程卡片](./index.html#tools)的绿色方框表示已接入的能力。勾选项按构建、AI/测试、外源工具、iOS 工具分行。同一能力在不同卡片上占同一列，缺项保留列位，空类不占行。窄卡采用两列，同类内部换行。组合名称用斜杠分隔，如 `AI/AGENTS.md`。鸿蒙设备行显示「鸿蒙平板（待实测）」。搜索 `Flutter互动` 只看能与 Flutter 交互的宿主，`WebGL` 只看使用 Unity WebGL 的入口。未带 Web 后缀的引擎走原生接口。Web 接入需要[配套构建](../.Scripts/README.md#bridge-demo)，勾选只代表工程已有接入代码。原生模块、设备与实跑结果见[盘点](<../.项目相关报告/大前端 Demo 聚合与本地公共包巡检.md#engine-bridge>)。

卡片的 `data-checks` 保存接入清单，[脚本](./app.js)生成可搜索的标签。Flutter 的 Bazel 仅构建 OCR。跨端工程的 CocoaPods 和 SPM 带 iOS 前缀。「单元测试」依据宿主或自研组件已执行过的单测记录。CodeGraph 依据核对时本机工作树的索引。新增能力时同步[清单核对](../.Scripts/VerifyProjectChecks.mjs)，再复验源码、导出页及手机布局。

在仓库根目录执行 `node .github/Pages/Build.mjs 新目录` 本地导出。Windows 先按[脚本说明](../.Scripts/README.md#publish)自动补装或升级 Git for Windows。直接打开网页无需 Git。

1. 在仓库 Settings → Pages 选择 GitHub Actions。只有推送到该仓库的 `main` 分支才自动发布。
2. 在 `.官网/` 更新正文和目录链接。页面使用相对资源路径。添加静态文件时同时登记[属性](../.gitattributes)中的 `jobs-pages` 和[导出清单](../.github/Pages/Build.mjs)。Markdown 自述沿用仓库的 `jobs-markdown-toc` 过滤器，整文件暂存时处理目录，正文与清单不进入站点。
3. 推送 `main` 后，[工作流](../.github/workflows/website-pages.yml)从该次提交读取已登记的普通文件。先验收再发布，文件缺失、为空、仍是 LFS 指针或变为链接时构建失败。仅部署步骤有 Pages 写入权限。也可以在 Actions 选 `main` 手动运行。
4. 新增或改名子仓时，同步更新[首页](./index.html)内的项目卡片和[导出脚本](../.github/Pages/Build.mjs)的组件目录表。按子仓实际导出路径填写地址。iOS 的 OC 两分支、Swift UIKit 和 SwiftUI 均使用 `JobsModules/`，三个 MacOS 工程各自维护 `JobsModules/`，uni-app 的本地目录为 `JobsByUniPackages/.官网/`，线上为 `.官网/`。导出时对照同一 Git 索引中的[子模块清单](../.gitmodules)，逐项检查工程名、源码、工程首页、组件目录及 OC 分支，拦截遗漏、重复和错链。发布前在桌面和窄屏切换语言，逐项点击并刷新确认分组标题可见。

在线访问、HTTP 预览或打开独立导出页时，子仓卡片接近可视区域才分别检查官网和组件目录。官网返回 404、410 或旧首页只跳转到组件库时，点「官网说明」可在 GitHub 阅读对应分支的 `.官网/README.md`。组件目录返回 404、410 时，点「组件源码」可查看对应包目录。超时或网络异常时保留原链接。检查结果不写入本地存储，子站发布后刷新父页即可重新检查。

## 二、<span id="preview">在本机预览</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

首屏的「项目官网」按钮和顶栏同名链接均直达[项目目录](./index.html#tools)。顶栏、项目卡片和页脚的 GitHub 入口在文字前显示[本地打包的品牌图标](https://thesvg.org/icon/github)，与外链箭头分别表示来源和打开方式。[页面脚本](./app.js)在加载和切换语言后按正文标题同步导航，窄屏下链接另起一行。按 `/` 搜索设备、技术栈、仓库名或组件目录名。例如搜 `JobsByGradle` 可找到两个 Android 工程，搜 `byPods` 只显示对应的 OC 分支。子仓数和工程数随筛选更新。搜索框内按 Esc 清空文字，无匹配时点「显示全部」同时重置分类。外链在新标签页打开，父页保留筛选结果。

顶栏右侧并排放置主题和语言菜单，窄屏可点半圆和地球图标。两项默认跟随系统。主题可固定为白天或黑夜，语言可选简体中文、繁体中文、藏文、英文、日文、法文、西班牙文、德文、俄文或韩文。浏览器在允许本地存储时记住选择。

在父仓根目录运行 `node .Scripts/VerifyWebsitePreferences.mjs`，按子模块清单[离线检查](../.Scripts/VerifyWebsitePreferences.mjs)本机工程首页、组件目录、独立站点和接入说明。依赖与检查范围见[脚本说明](../.Scripts/README.md#publish)。

只验桌面工程时，运行 `node .Scripts/VerifyWebsiteLabs.mjs --macos` 检查三个工程站的五个实验和组件跳转，再运行 `node .Scripts/VerifyWebsitePreferences.mjs --macos` 检查父站与六个子站的主题、语言及窄屏布局。

滚动时顶栏始终可见，当前分组标题贴在顶栏下方，直到本组结束。右下角箭头立即跳到页首或页尾。页面中间可选两个方向，到达端点后只显示可用方向，整页可见时隐藏。验证范围见[官网资产盘点](<../.项目相关报告/大前端 Demo 聚合与本地公共包巡检.md#website-navigation>)。

首屏展示八台设备。后排为 WindowsOS 显示器和 MacOS 笔记本，中排为 iPad、Android 平板和鸿蒙平板，前排为 iOS、Android 和鸿蒙手机。可以对照电脑上的代码和 Web 预览，观察移动端图文消息的发送与回执。设备图用于演示平台，工程数以目录为准。选择 Apple、Android 与鸿蒙、跨端与 Web 时，模型会突出对应的设备。只显示桌面工程时突出电脑。本地和在线访问都可拖动模型，或用左右键旋转、Home 复位。设备无法使用 WebGL 2 时显示[中文静态预览](./Preview.png)。

双击父仓源码中的 [index.html](./index.html) 可离线操作。工程首页读取各子仓的 `.官网/index.html`，组件目录读取包目录下的 `.官网/index.html`。须在本机备好对应子仓及站点资源。OC 的 `byPods` 使用与父仓同级的 `JobsOCBaseConfigDemo@ByPods`。独立导出和 HTTP 预览使用各子仓的公开 Pages 地址。在仓库根执行以下命令后打开[本机预览](http://127.0.0.1:8765/)，按 `Ctrl+C` 停止。

```shell
python3 -m http.server 8765 --bind 127.0.0.1 --directory ".官网"
```

使用 [**Three.js**](https://threejs.org/) 0.180.0，模块和圆角几何体随站点本地提供，保留 [MIT 许可](./Vendor/LICENSE)。[页面交互](./app.js)与[三维场景](./Scene.js)分离。预览图取自本场景。修改场景后，在本目录执行以下命令并将 [离线脚本](./Scene.runtime.js) 一起提交。浏览器直接加载同一份普通脚本。

```shell
npm exec --yes --package=esbuild@0.28.2 -- esbuild Scene.js --bundle --alias:three=./Vendor/three.module.min.js --format=iife --target=es2020 --minify --legal-comments=inline --outfile=Scene.runtime.js
```

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
