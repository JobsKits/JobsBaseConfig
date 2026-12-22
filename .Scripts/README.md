# <span id="前言">JobsBaseConfig 父仓脚本</span>

![Jobs出品，必属精品](https://picsum.photos/1500/400)

---

## 🔥 前言

> 当前总行数：9（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

## 一、Git 子模块维护

三条 macOS 入口可直接双击，也可从终端用绝对路径执行。脚本按自身位置解析父仓的 Git 工作区，日志位置以终端输出为准。完整菜单和配置见[父仓使用说明](../README.md#submodule-scripts)。

- [下载配置当前 Git 子模块](<./【MacOS】⏬下载配置当前Git子模块（可向下同步递归）.command>)使用 Git、zsh 和 fzf，按选定深度拉取子模块。默认只拉取。维护模式可登记子模块，并按照已有开关提交或推送关联变化。
- [更新父仓对子仓的引用](<./【MacOS】🧭更新引用Git父仓=%3E子仓.command>)从实际子仓目录修复 Git 关联。缺失路径对应的旧登记会列入清理计划，确认后备份并写入。可传 `--dry-run` 先预览。
- [更新 gitmodules](<./【MacOS】🧾更新gitmodules.command>)识别直属子 Git，补齐配置、gitlink 和本地登记。可传 `--dry-run` 预览关联计划。

## 二、README 项目链接

[README 链接过滤器](./ReadmeLinks.mjs/README.md)使用 Git 和 Node.js 20 及以上版本，先生成与[整文件暂存](../.jobs-markdown-toc/README.md)一致的折叠目录，再预览父仓根 `README.md` 在两个站点上的项目链接。只有显式调用发布命令才访问对应远端。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
