# Fastlane · 跨工程任务菜单

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、直接执行](#jobs-toc-heading-2)
- [二、环境与日志](#jobs-toc-heading-3)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：39（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

双击[【MacOS】🚀Fastlane.command](./【MacOS】🚀Fastlane.command)，按空回车继续。先选工程，再选任务。`OC` 对应主工程源码版，`OCByPods` 对应与父仓同级的 `JobsOCBaseConfigDemo@ByPods`。用 [**fzf**](https://formulae.brew.sh/formula/fzf) 的 ↑ / ↓ 移动，回车执行，← 退回上一级，Esc 或 Ctrl+C 取消。执行结束后保留本次临时日志。[任务与产物说明](../README.md)

## <span id="jobs-toc-heading-2" data-jobs-toc="v2">一、直接执行 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

以下命令从当前目录运行。提供参数时跳过菜单，适合自动化和排查。

```shell
launcher='./【MacOS】🚀Fastlane.command'
"$launcher" --projects
"$launcher" --project MacOSSwift --run check
"$launcher" --project MacOSSwiftUI --run test
"$launcher" --project MacOSOC --run build
"$launcher" --project OC \
    --list
"$launcher" --project OC \
    --version
"$launcher" --project OC \
    --lanes
"$launcher" --project OC \
    --run version
"$launcher" --project OCByPods \
    --run check
```

| 选项 | 行为 |
| --- | --- |
| 无参数 | 打开交互菜单，按下回车才会执行选中的任务 |
| `--help` | 查看用法，不启动 Fastlane |
| `--projects` | 列出父仓 `.gitmodules` 登记的工程和已检出的同级 `OCByPods`。以下选项前需加 `--project 工程短名` |
| `--list` | 读取工程的 `tasks.tsv`，无需安装 Fastlane |
| `--version` | 显示本次调用的 Fastlane 版本 |
| `--lanes` | 让 Fastlane 解析所选工程的 `Fastfile`，列出公开任务 |
| `--run 任务名` | 精确匹配菜单中的一项并直接执行，`version` 读取项目版本 |

## <span id="jobs-toc-heading-3" data-jobs-toc="v2">二、环境与日志 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

需要 macOS 原生 zsh、Git。菜单需 fzf，执行任务需 [**Fastlane**](https://docs.fastlane.tools/getting-started/ios/setup/)。默认使用 PATH 中的工具，并补查 Apple Silicon、Intel 的 [**Homebrew**](https://brew.sh/) 路径。缺少时可自行运行 `brew install fastlane fzf`。启动器不重复初始化工程，不自动安装工具或提交代码。

原生桌面工程使用 `MacOSSwift`、`MacOSSwiftUI`、`MacOSOC`。直接在 Mac 执行，使用本机临时签名。`check`、`build`、`release` 和 `archive` 使用各自的同名工作区，首次使用或依赖变更后先在对应子仓根目录运行 `pod install --no-repo-update`。`test` 独立执行各模块的 SwiftPM 测试。

<span id="ipad-simulator">**在 iPad 模拟器运行界面测试**</span>　先用 `xcrun simctl list devices available` 找到目标 iPad 的 UDID。将下方占位值换为该 UDID，工程短名可选 `OC`、`OCByPods`、`Swift` 或 `SwiftUI`。变量仅对这次命令生效。[各任务选机范围](../README.md#ipad-simulator)

```shell
JOBS_STABILITY_SIMULATOR='<iPad UDID>' ./【MacOS】🚀Fastlane.command --project Swift --run ui_test
```

需要版本可复现时，在子仓的 `Scripts/fastlane/`使用独立 Ruby 环境及 [**Bundler**](https://bundler.io/) 4.1.4 运行 `bundle install`，再回到此目录运行以下命令。选择锁定模式后，依赖检查失败会停止，不改用全局版本。

```shell
JOBS_FASTLANE_BUNDLE=1 ./【MacOS】🚀Fastlane.command --project OC \
    --run version
```

Fastlane 在所选配置目录运行，关闭自动更新检查、使用统计和 README 重写。终端显示具体路径，系统临时目录的 `JobsFastlane.*` 保存本次命令、纯文本输出和退出码。分享日志前检查本机路径与业务数据。菜单取消返回 130，错误参数返回 64，配置缺失返回 66，工具不可用返回 69。Fastlane 启动后保留其失败码，日志失败单独报错。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
