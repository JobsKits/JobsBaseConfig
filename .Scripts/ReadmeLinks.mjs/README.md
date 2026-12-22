# <span id="前言">JobsBaseConfig README 链接过滤器</span>

![Jobs出品，必属精品](https://picsum.photos/1500/400)

## 🔥 前言

> 当前总行数：18（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

## 一、预览项目链接 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

在父仓根目录运行，使用 [**Git**](https://git-scm.com/) 和 [**Node.js**](https://nodejs.org)。预览读取当前 [README.md](../../README.md) 并将整份 Markdown 输出到终端。

```shell
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs preview github
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs preview gitee
```

维护项目表时只写「项目仓库」「本地目录与 README」两列。源文档填写 GitHub 的项目与 README 链接，实际 Gitee 仓库地址登记在 [remotes.json](./remotes.json)。OC 两个版本对外按 `main` 和 `byPods` 分支表示。

父仓根 [README.md](../../README.md) 由 [目录过滤器](../../.jobs-markdown-toc/README.md) 管理。本地保留 `[toc]`，整文件暂存时生成可展开的目录，检出时恢复标签。预览命令先生成同一份目录，再转换项目表，不改磁盘文件。

两种发布入口只在计算 README 对象时叠加站点映射。提交中须已包含与标题一致的折叠目录和 `filter=jobs-markdown-toc` 属性。GitHub 版校验源文档，Gitee 版改用实际仓名及同平台链接，并去掉 GitHub 专有的工作流链接。Gitee 版保留已记录的运行结果。发现其它跨站引用时，命令报出文档问题并停止。

父仓标题下的徽标写在同一行，徽标之间用空格分隔，页面按可用宽度自动换行。GitHub 版展示全部徽标。Gitee 版保留项目导航等通用徽标，仅从封面前的纯徽标行中移除图片地址以 `https://img.shields.io/github/` 开头的徽标。移除 `github-only:start` 和 `github-only:end` 之间的持续集成章节后，脚本会重算目录。预览时确认两版都能从导航进入项目表。

## 二、发布父仓 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

从 GitHub 线路维护本地 `main`。正常审查和提交后，分别发布到 `GitHub/main` 和 `码云/main`。

```shell
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs push-github --dry-run
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs push-github
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs push-gitee --dry-run
node ./.Scripts/ReadmeLinks.mjs/ReadmeLinks.mjs push-gitee
```

需要使用 Gitee 的 HTTPS 凭据时，可在任一 Gitee 发布命令后加 `--https`。该选项保留配置中的仓库路径，只对当前命令换用 HTTPS。

两条命令都读取本地 `main` 已提交的 README 和地址映射。`push-github` 校验已提交的 README 并推送源提交。`push-gitee` 先核对远端 `main`，再用临时索引生成仅包含 README 变更的发布提交，保留其他文件和子模块指针。演练会联网检查推送并生成未引用的本地对象。真实发布使用普通快进推送。Gitee 远端已有同一版本时结束，检测到独立改动时停止。

父仓日常从 GitHub 拉取，维护一个本地开发分支。向 Gitee 发布时使用专用入口。SourceTree 的通用双端同步和 `git push 码云 main` 会直接发送已有提交。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
