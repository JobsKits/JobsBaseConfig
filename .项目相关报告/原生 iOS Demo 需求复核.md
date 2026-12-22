# <span id="前言">原生 iOS Demo 需求复核</span>

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#jobs-toc-heading-1)
- [一、Swift 数据库、CONNECT 与交付范围](#remaining)
- [二、逐项核对](#checklist)
- [三、搜索、导航和 Demo 交互回归](#native-demo-interaction-20261126)
- [四、UIKit 首页数据库与 WCDB 交互](#database-home-20261126)
- [五、首页弹层与 Swift UIKit 日间外观](#demo-menu-theme-20261126)

</details>
<!-- jobs-toc:end -->

---

## <span id="jobs-toc-heading-1" data-jobs-toc="v2">🔥 前言</span><!-- jobs-toc:heading-end -->

> 当前总行数：63（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

2026-11-25 更新。覆盖本聊天此前点名的 OC 新旧工程、Swift UIKit，以及 SwiftUI 已有同类功能。逐项核对源码、模拟器通过记录和仍待验收的条件。

## 一、<span id="remaining">Swift 数据库、CONNECT 与交付范围</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 事项 | 复核结果 |
| --- | --- |
| Swift 数据库目录 | Swift UIKit 展开首页「数据库」直接进入示例。原生组为 Core Data，第三方组依次为 FMDB、Realm、WCDB。FMDB 的独立动态框架绑定系统 SQLite，宿主内 WCDB 绑定自带 SQLCipher。iPhone 13／iOS 27.2 已在同一进程验证 FMDB 和 WCDB 分别写入、读取，以及 FMDB 和 Realm 增删改查和重启回读。SwiftUI 的列表包含 FMDB、Realm、Core Data，并已从首页实测两种新增数据库的查询、写入、改名、重启回读和删除。 |
| 公共 HTTP CONNECT | OC 新旧和 Swift UIKit 已在 iPhone 13／iOS 27.2 模拟器实际通过接力的两步和并发的两项。每个请求使用专属的回环端口，真正建立到 httpbin.org:443 的 CONNECT 隧道，分别获得 CONNECT 200 和公网 HTTPS 200，并核对接力值和并发回显。系统校验公网 TLS，任务结束或取消时清理监听与连接。 |
| 真机包 | Swift UIKit 工程内现有 `build/真机.ipa` 早于本批修改。检查可执行文件发现其中缺少新版图片字符串主标题、Core Text、会话减法和朋友圈评论弹层的实现。已验证的 Swift 成品为隔离构建副本中的模拟器包。OC 老工程真机包的可执行文件包含新版图片字符串主标题及后续代码，真机实际显示待验。OC 新工程当前有模拟器包。 |

## 二、<span id="checklist">逐项核对</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 原需求 | 对照结果与验证范围 |
| --- | --- |
| 图片与字符串导航 | 从三个 UIKit App 首页搜索并点击真实入口，均看到主标题「图片 <==> 字符串」和下一行副标题「加盐」。本轮同步了各页面的系统导航标题，消除进入页面后仍继承列表旧名称的差异。 |
| 图片与字符串的列表、选图和详情 | 三端各有六种算法，列表行至少 72 点。详情按钮主文案为「点击按钮」，副标题分别为「选取相册图片」「编码转译成图片」。使用系统照片选择器。已有 OC 老工程的十六进制选图、编码和解码往返用例，其余算法及三个工程的真机相册未逐项点击。 |
| Excel 冻结区域、Gantt 崩溃和目录分隔线 | 两套 OC 与 Swift UIKit 的通用 Excel 增加冻行入口，首张示例同时冻结表头、首条数据行和首列，冻结区与滚动区共边。三个 UIKit 工程已在 iPhone 13 验证纵拖时普通行移动、表头及固定行保持位置和相接。OC 的 Gantt 使用按日计算和本地化星期，ByPods 的日期列、任务条与冻结列此前已实测。OC Excel 目录使用主题分隔线，另通过项目自维护的入口适配 ZMJClassData、ZMJTimeable、ZMJSchedule 的旧数据源、边缘回弹和深色模式文字对比。OC 新旧均实测三个入口，截图已检查浅底文字正常显示。 |
| 公共主题菜单 | UIKit 三端普通 Demo 共用主题菜单，采用图标加「白天」「黑夜」「跟随系统」，设置页沿用现有统一入口。Core Text、ARKit 已在三端实点明暗。SwiftUI 共用主题入口也使用图标和短标题。 |
| 搜索无结果 | OC 新旧已有带 `tray` 图标的空态，Swift UIKit 沿用 Jobs 空态组件，SwiftUI 使用带图标的无结果视图。此前仅做了部分页面运行验证。 |
| 首页侧滑菜单 | 四端源码均显示 App 图标、蓝色菜单图标和 `yyyy.MM.dd HH:mm:ss` 时间。时间采用 App 沙盒 Documents 目录创建时间，备份恢复或迁移后可能与实际安装时间有差异。 |
| 用户与设备信息 | UIKit 三端使用统一导航和主题分隔线，复制后用约 1.5 秒自动消失的 Jobs 提示。从侧滑菜单进入已在 iPhone 13 模拟器验证首组留白；OC 新旧版同时验了「本次采集设备」的非导航行无箭头。三端复制和明暗分隔线已核对源码，页面交互待补全。 |
| 返回键语言 | 四端共用导航入口从 App 语言取默认返回文案。已有 SwiftUI 英文返回的交互证据。仍需逐一覆盖自行创建返回键的页面与全部语言。 |
| Core Data 和数据库目录 | Swift UIKit 与 OC 新旧首页数据库组均直达 Core Data、FMDB、Realm 和 WCDB 四个示例。SwiftUI 沿用 FMDB、Realm、Core Data 三项入口。Core Data 提供新增、删除、修改和查询，沿用历史数据库。SQLite、MySQL、WAL 与 WCDB 连接池说明放在同页文本区。四个工程同页说明的模拟器用例通过。OC 新旧版的 Core Data 入口图标已实测缩小。 |
| Rust 离线 OCR 取消 | 四端均从识别运行状态决定取消按钮能否点击，运行结束后禁用。SwiftUI 已实际验证识别结束后禁用，另三端为源码核对。 |
| 字符串压缩与解压 | OC 新旧使用封装的 JXCategoryView，Swift UIKit 使用对应的 JXSegmentedView。每页独立纵向滚动，包含对应的输入、输出和开始按钮。本轮三端改用带 `JobsZlib1:` 标记的 DEFLATE 与 Base64，仍能解码此前生成的归档。跨 OC 与 Swift 互解、多语言、旧格式和非法输入的六项检查通过。OC 老工程已按新格式实际执行压缩、切换标签和解压还原。 |
| 猿题库九种方法 | 三个 UIKit 工程均有九种 HTTP 方法入口和独立请求构造方法，接力与并发使用公共回显 API，加载复用 Jobs 等待指示器。CONNECT 接力和并发结果见本报告第一节。OC 老工程此前通过 GET 接力与并发，Swift UIKit 在最终链接修复后复验通过 GET 接力。 |
| 首页区组编号与长标题 | UIKit 三端用蓝色圆圈显示按当前排序计算的编号，拖动落定后更新。OC 老工程已实测拖动。SwiftUI 本轮补上整组拖动、即时重编号与重启恢复。第 1、4、6、11 组可按宽度和字号撑高，计数独立保持单行。OC 新旧、Swift UIKit 有 iPhone 13 的窄宽及计数验收记录。OC 新版另在 iPhone SE 验证长标题和副标题完整。 |
| Core Text | OC 新旧和 Swift UIKit 均有段落、行内图、窄栏和基线的交互演示，三端各有实际切换并观察渲染变化的测试。 |
| ARKit 空间实验室 | 三端验证白天／黑夜按钮更新并保留模型状态。真机摄像头与空间追踪待验。 |
| Native–JS Bridge | 三端均有页内接入说明、消息格式、回包和错误示例。三端自述与宿主回包的模拟器用例通过。 |
| 多账户／会话隔离 | 三端均通过 A/B 加减与连续读取测试，读取次数和原生计数可见。原生计数按账户保存，Web 会话按账户临时隔离。 |
| 朋友圈 | OC 新旧与 Swift 的 UIKit、Texture 两个入口均实测连续打开、点蒙板关闭两次，弹层无导航标题和返回按钮。源码同时核对了紧凑按钮、首条间距、本地作者头像和回复背景。 |
| 编辑个人资料与生日规则 | OC 新旧和 Swift UIKit 均通过相册选图、三列生日滚轮确认、重启后头像及日期恢复。源码核对两处间距减半。OC 使用 BRPickerView，Swift 使用 BRPickerViewSwift，规则已写入现行 `jobs-gui` 和对应平台附件。 |
| 设备安全入口图标与手势解锁 | 设备安全盾牌用固定图标尺寸，已在 ByPods 首页实测。手势解锁选中滑块随应用实际主题着色，OC 新旧与 Swift UIKit 都有白天模式分段对比的模拟器验收。 |
| 仪表盘 | 已接入随数值移动的表针和刻度绘制，移除下方状态行。新 OC 已实测刷新后指针和数值改变。 |
| 轻量提示与系统确定／取消弹框 | 去掉页面底部的状态行，保留原交互。新 OC 已验证两页。 |
| 键盘遮挡、手写板 | 密码和代码占位跟随 App 主题。手写板画纸和笔迹随深浅主题更新。新 OC 已验证占位对比、以及手写画纸在切主题后变化。 |
| 骨架屏与长按点赞冒泡 | 骨架屏离页后取消延迟更新，重新加载取消旧请求；停止冒泡允许在动画尚未开始或已停止时调用。新 OC 已实测快速离页及重进重载，以及未长按、长按前后都可以返回。 |
| 2026-11-25 的七项 | OC 新旧版分别通过下拉列表、两种分类弹框、消息详情标题、可伸缩头部、全宽复制表、JX 独立分组和 Masonry 长标题回归。Swift UIKit 通过消息标题和 JXSegmentedView 入口。两套 OC 的 VIP 页面分别通过白天、黑夜切换。 |

## 三、<span id="native-demo-interaction-20261126">搜索、导航和 Demo 交互回归</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

2026-11-26，覆盖 OC 新旧、Swift UIKit 和 SwiftUI。所有 Demo 从原有首页／搜索入口进入。Swift UIKit 的约束动画使用 SnapKit，SwiftUI 使用原生状态驱动动画，并在目录增加对应入口。

| 事项 | 行为、默认值与状态 |
| --- | --- |
| 搜索历史 | 空查询显示已有历史。每条尾部保持右对齐，红色垃圾桶图标在本地化「删除」左侧。单项删除更新原有历史存储。 |
| 仪表盘 | 数值移入表盘，锚定在表针中心正下方，沿用各端原数值和刷新行为。 |
| 约束动画 | 位置移动、尺寸变化、对齐切换各有独立方法和入口，同页集中装配。两套 OC 的组合按钮改用主题色并为图文留出完整高度。回到新实例时回到初始布局。 |
| 环境变化监听 | 由主题／环境变化驱动预览，移除页面内独立的状态输出。 |
| 首页侧滑 | 首页可用左缘右滑打开侧栏。具体 Demo 的左缘右滑交由其导航栈返回，抽屉已打开时保留关闭手势。 |
| PDF 浏览 | 初始显示「点我加载PDF」。点击后用本地 PDF 的渲染视图替换点击区域，读取失败保留入口并短暂反馈。离开再打开以空白提示起步。 |
| 外部 URL | 说明下直接放 Apple 官网按钮，下一行是可粘贴的 URL 文本框和「打开」。输入仅随页面实例存在，系统无法打开时短暂反馈。 |
| 长按 Cell 出 3D | 列表标题、行内容、箭头、分隔线和预览表面随有效主题变化。保留长按与后续菜单选择。 |
| 正计时 | 正计时标签完整显示。从暂停继续后累加至原已用时间，保留原停止或重置行为。 |
| 倒计时按钮 | 同页临时设置开始文案、结束文案、起始与结束整数秒。默认范围是 7 到 0。运行时按钮禁止再触发，结束后可再次使用，离页销毁计时。 |

在 iPhone 13／iOS 27.2 模拟器中，Swift UIKit 和 SwiftUI 已通过搜索单删保留相邻记录、清空、PDF 点按加载与滚动，以及外链输入框和按钮布局检查。外链检查覆盖编辑地址，浏览器实际跳转未演练。OC ByPods 的三个约束预览均单独响应。OC ByPods 的长按预览在 App 白天、黑夜主题中均可打开，预览背景与文案随主题更换。OC 老工程的仪表盘已验证刷新后表针与数值更新。

四套工程均通过首页侧滑开抽屉、蒙层关闭、从真实子页左缘返回以及回到首页后再次打开。SwiftUI 另通过搜索页左缘返回。四套均通过正计时暂停续跑、倒计时运行中禁点与到期恢复，SwiftUI 另通过修改临时配置及重进恢复默认值。四套均实测打开长按菜单，其中 OC 新旧和 Swift UIKit 验证了 App 深色，SwiftUI 验证了深浅两种外观。Swift UIKit 的仪表盘也已实测拖动滑块时表针、进度弧和圆心下方的百分比同步更新。

四套 Debug arm64 模拟器整包和签名 iPhoneOS 整包均已构建成功。签名通过 `codesign --verify --deep --strict`。模拟器中的交互证据按上述场景逐项记载，实体 iPhone 安装与运行未执行。

项目源码及历次验收记录见 [OC 老工程资产盘点](../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md)、[OC 新工程资产盘点](../../JobsOCBaseConfigDemo@ByPods/项目相关报告.md/App骨架功能盘点.md)、[Swift UIKit 资产盘点](../JobsBaseConfig@JobsSwiftBaseConfigDemo/项目相关报告.md/App骨架功能盘点.md)和 [SwiftUI 资产盘点](../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/.项目相关报告/App骨架功能盘点.md)。

## 四、<span id="database-home-20261126">UIKit 首页数据库与 WCDB 交互</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

Swift UIKit 和 OC 新旧从首页直接打开数据库示例。原生组展示 Core Data，第三方组按 FMDB、Realm、WCDB 排列。Swift 首页组序号采用与 OC 一致的蓝色圆圈，FMDB 与 Realm 的记录数量跟随主题。

WCDB 导航主标题是「WCDB」，简体中文副标题为「腾讯微信二开：SQLite+SQLCipher」。点击数据库路径复制完整路径，并显示当前语言的复制成功提示。上排操作左右等宽，下排清空操作横跨两列。按钮和无边框打印台都随主题切换，写入成功立即显示该行。三套工程的源码、持久化及验证范围见各自的盘点。[Swift UIKit](<../JobsBaseConfig@JobsSwiftBaseConfigDemo/项目相关报告.md/App骨架功能盘点.md#database-home-20261126>) · [OC 新工程](<../../JobsOCBaseConfigDemo@ByPods/项目相关报告.md/App骨架功能盘点.md#database-home-20261126>) · [OC 老工程](<../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md#database-home-20261126>)

2026-11-27，OC 新旧与 Swift UIKit 的 ObjectBox 入口统一为「首页 → 数据库 → 第三方数据库 → ObjectBox」，位于 WCDB 之后。Swift UIKit 复用已有的姓名和年龄增删改查页面及原数据库，并修正列表记录 ID 的显示。OC 新旧新增同一 Objective-C 页面与 Swift 数据桥接。OC 新工程通过本地 JobsObjectBox Pod 依赖官方 SDK，老工程直接编译桥接源码并通过 Swift Package Manager 接入官方 SDK。记录保存在各 App 沙盒的 Application Support 目录内，空库打开时不预置记录，重启读取既有记录。

三套工程的 arm64 Debug App 均通过构建。iPhone 13／iOS 27.2 模拟器从首页进入，均通过新增、查询、编辑、重启回读和删除。OC 新旧另验证编辑保留记录 ID，删除后再次重启仍为空。Swift UIKit 另验证首页搜索只有一条 ObjectBox 结果，列表完整显示记录 ID。各工程的入口、装配和验收记录见资产盘点。[Swift UIKit](<../JobsBaseConfig@JobsSwiftBaseConfigDemo/项目相关报告.md/App骨架功能盘点.md#objectbox-demo-20261127>) · [OC 新工程](<../../JobsOCBaseConfigDemo@ByPods/项目相关报告.md/App骨架功能盘点.md#objectbox-demo-20261127>) · [OC 老工程](<../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md#objectbox-demo-20261127>)

## 五、<span id="demo-menu-theme-20261126">首页弹层与 Swift UIKit 日间外观</span>

- OC 新旧、Swift UIKit 和 SwiftUI 的首页菜单统一在文字前显示动作图标，移除末行按压区域下方的多余留白。SwiftUI 的搜索、全部展开或收缩、设置集中在首页右上角。
- Swift UIKit 缩短设置首行顶部间距，统一设置分割线与二级导航按钮外观。数据库、阿里巴巴矢量图标库、数字标签、Label 表现列表、下拉三角菜单、播放器、钱包、马赛克和直播留言的改动与按项实测位于各工程盘点。
- 四套 Debug 模拟器构建通过。首页菜单验证覆盖四套工程的白天和黑夜，Swift UIKit 设置首行间距实测由 35 pt 减至 17.5 pt，图标库验证了 App 手动主题和前台跟随系统。其余主题页的实测范围见 Swift UIKit 盘点。

[Swift UIKit](<../JobsBaseConfig@JobsSwiftBaseConfigDemo/项目相关报告.md/App骨架功能盘点.md#demo-menu-theme-20261126>) · [SwiftUI](<../JobsBaseConfig@JobsSwiftUIBaseConfigDemo/.项目相关报告/App骨架功能盘点.md#demo-menu-theme-20261126>) · [OC 新工程](<../../JobsOCBaseConfigDemo@ByPods/项目相关报告.md/App骨架功能盘点.md#demo-menu-theme-20261126>) · [OC 老工程](<../JobsBaseConfig@JobsOCBaseConfigDemo/.项目相关报告/App骨架功能盘点.md#demo-menu-theme-20261126>)

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">返回首页</a>
