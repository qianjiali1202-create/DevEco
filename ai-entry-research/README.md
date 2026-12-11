# AI 功能入口设计研究

跨平台 UX 研究网站。覆盖 Figma、Apple Intelligence、Gemini、ChatGPT Images、Microsoft Copilot 等 12 个案例。每个案例收录原界面局部、操作路径、出处、视觉与交互观察，以及待验证的用户感知推断。视觉拆解收录图标形状、渐变和动效时机的细节证据；对照原型固定 28 px 高度和文案，在深浅 IDE 中同步切换视觉变量。

## 本地查看

直接用浏览器打开 `index.html`，或者运行 `python3 -m http.server 8741` 后访问 `http://localhost:8741/`。页面无需安装依赖或构建；截图、视频和交互脚本都随项目提供。案例可通过 `#case-figma` 等链接直达。

## 更新与发布

案例分析与引用链接在 `cases.js`，截图在 `assets/`。研究总结、视觉拆解、对比和 IDE 启示在 `index.html`，原型控件在 `visual-study.js`。仓库按 GitHub Pages 项目子路径设计，选择默认分支的根目录作为 Pages 源即可。参考的目录组织方式来自 [鸿蒙开发工具体验](https://cinnnnnnndy.github.io/DevEco/)。

## 组件与资料说明

- 复用 DevEco Int UI Kit 本地代码库 `src/tokens.css` 中的色板、语义变量与字体栈，以及 `src/icons.svg` 的搜索和关闭图标。字体使用系统回退，网页样式层实现导航选中、筛选、搜索和焦点提示。
- 目录、卡片、媒体、案例弹窗与 IDE 示意是基于现有 token 的网页扩展。标题、正文、排版间距与深蓝首屏为研究站设计参数。组件来源见 [JetBrains Int UI Kit Community](https://www.figma.com/design/3q89XhaMGImDOPJwvfEpd7/Int-UI-Kit--Community-?node-id=733-46971) 和 DevEco Int UI Kit 本地 `tokens/SOURCES.md`。
- 各产品截图的标题和来源保留在案例内。截图为原界面裁切；案例库中的感知判断来自公开证据推断，Figma 社区反馈作为个案引用。视频含 ChatGPT 和 Slack 的公开动图片段及其他案例的静态标注。视觉拆解中的动效证据为官方演示截帧和发布说明；原型中的 160 ms、240 ms 和 3 px 是设计参数。


## 独立发布

[公开研究总览](https://qianjiali1202-create.github.io/DevEco/ai-entry-research/#overview) · [GitHub 源码](https://github.com/qianjiali1202-create/DevEco/tree/main/ai-entry-research)

此版本从含 `#overview` 的研究网站备份恢复，独立保存在 `ai-entry-research/`。恢复备份缺失的同源截图与样式依赖，保留 12 个案例、视觉拆解、对比、动效视频与 IDE 对照原型。署名钱佳丽位于首页首屏。
