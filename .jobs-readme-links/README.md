# <span id="前言">JobsBaseConfig README 链接过滤器</span>

![Jobs出品，必属精品](https://picsum.photos/1500/400)

## 一、预览项目链接 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

在父仓根目录运行，使用 [**Git**](https://git-scm.com/) 和 [**Node.js**](https://nodejs.org)。预览读取当前 [README.md](../README.md) 并将整份 Markdown 输出到终端。

```shell
node ./.jobs-readme-links/ReadmeLinks.mjs preview github
node ./.jobs-readme-links/ReadmeLinks.mjs preview gitee
```

维护项目表时，在 GitHub 和 Gitee 两列填入真实仓库地址，将项目名链接写成 GitHub 地址。`.gitattributes` 把 `jobs-readme-links` 限定在父仓根 `README.md`。Gitee 发布命令只在计算发布对象时启用 `clean` 驱动，按两列地址转换项目名链接。

## 二、发布父仓 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

从 GitHub 线路维护本地 `main`。正常审查和提交后，分别发布到 `GitHub/main` 和 `码云/main`。

```shell
git push GitHub main
node ./.jobs-readme-links/ReadmeLinks.mjs push-gitee --dry-run
node ./.jobs-readme-links/ReadmeLinks.mjs push-gitee
```

需要使用 Gitee 的 HTTPS 凭据时，可在任一 Gitee 发布命令后加 `--https`。该选项保留配置中的仓库路径，只对当前命令换用 HTTPS。

`push-gitee` 读取本地 `main` 的已提交版本。它先从 `码云` 的推送地址核对远端 `main`，再用临时索引生成 Gitee 提交。发布提交的文件树仅替换项目表中的项目名链接，保留源提交中的文档正文、其他链接及子模块指针。演练会联网检查推送并生成未引用的本地对象，真实发布使用普通快进推送。远端已有同一版本时结束，检测到独立改动时停止。准备过程不需要另建本地分支。

父仓发布 Gitee 版时使用这个入口。SourceTree 的通用双端同步和 `git push 码云 main` 直接发送已有的本地提交，Git 不会按远端重新计算 README。Gitee 发布头包含自有的文档提交，日常开发从 GitHub 线路拉取。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
