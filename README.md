# 🪐 Biliverse: ⚙️ Enhanced

开发版 Loon 订阅已改用 [Biliverse.Enhanced.dev.lpx](https://gist.githubusercontent.com/VirgilClyne/97d7611df1c0b29a254ce8f527137576/raw/Biliverse.Enhanced.dev.lpx)。原 `.dev.plugin` 用户请重新订阅。

Enhanced 为 BiliBili 提供首页、分区页、我的页面及底部导航栏自定义功能，并为各代理平台生成正式版、开发版和 Rewrite 订阅。

## 配置生成

[参数构建与 2.x 迁移](./docs/arguments-builder.md)列出了各渠道命令和独立生成面板的方法。`arguments-builder.full.config.ts` 定义共享字段，`release` 和 `dev` 配置分别输出模块与对应的 PreferencePanes 数组。`npm run build` 和 `npm run dev` 会继续生成业务脚本。

同一个 `args` 数组中有两条 `Home.Tab`。页面 ID 多选项排除 `preferences`，跳转项通过 `preferenceUrl` 提供链接并排除 `surge`、`loon`、`boxjs` 和 `dts`。`Storage` 排除 `boxjs` 与 `preferences`，仅用于模块参数。

## 本地设置产物

正式版输出 `dist/boxjs.settings.json`，其中 `Home.Tab` 使用当前页面 ID 的 `checkboxes`。`Biliverse.Enhanced.PreferencePanes.json` 用于应用内设置，其中 `Home.Tab` 是打开 `bilibili://main/regionv2` 的 URL 项。

正式版 Release 和开发版 Gist 都使用 `Biliverse.Enhanced.PreferencePanes.json`。模板引用与业务脚本相同版本的发布地址，`biliverse.github.io` 不托管配置快照。

App 中的 Biliverse 入口由 Enhanced 注入，通过 Common WebView 打开 `https://app.bilibili.com/settings/`。完整页面接入和读写说明见托管仓库的 `README.md`。

## 模板与 Mock

模板将当前版本的 BoxJS JSON Mock 到 `/api/Enhanced`，映射 PreferencePanes 的内联首页和 Biliverse 内容资源，并安装固定存储 API。

Surge 和 Loon 使用原生远程 JSON Mock：先拉取同版本远程资源，再将其作为本地响应。Loon 使用旧版 URL `data-path` 响应 Mock。其它平台由 `config[.dev].bundle.js` 返回同版本 JSON。

`/settings/` 映射 PreferencePanes 的内联 `home.html`；模块和字段子页直接在同一文档中渲染，不再映射模块 HTML 或 JS。Enhanced 安装的 `api.js` 只处理固定的 `POST /api/get|set|delete`；`/api/Enhanced` 由 Enhanced 模块直接返回 BoxJS 配置。

设置 API 同时匹配 `biliverse.github.io` 与 `app.bilibili.com`。Enhanced 唯一映射共用首页、Biliverse 的 `home.json`、`theme.css` 和 `bridge.mjs`；请求地址与网站真实文件地址保持分离，避免远程资源自引用。Global、Redirect 和 ADBlock 只提供各自配置。

共用 `api.js` 使用 PreferencePanes 的 `releases/latest/download/`，独立获取最新正式版。除 Stash 外，`home.html` 也从该 Release 地址获取。

Stash 正式／开发模板将 `https://app.bilibili.com/settings/` 透明映射到官网直接提供的 `https://biliverse.github.io/settings/index.html`，避免 GitHub Release 下载链接的 302 跳转和附件响应影响 WebView 加载。官网首页应直接返回 HTTP 200 与 `Content-Type: text/html; charset=utf-8`；客户端入口仍保持原地址，供相对资源及本机设置 API 使用。Stash 首页随官网部署更新，不直接跟随 PreferencePanes Release 下载地址。

正式／开发模板的 `home.json`、`theme.css` 和 `bridge.mjs` 直接引用 `https://biliverse.github.io/settings/` 下的对应文件；静态 Mock 仅匹配 `app.bilibili.com` 的虚拟入口，不拦截官网资源地址。五张图标由 JSON 中的官网完整 URL 直接加载，不设置图标 Mock。


Enhanced 构建不拉取网站源码，也不打包前端资源。业务脚本和配置仍按现有 tag／Gist 流程发布；Bilibili 官方 SDK 与官方 CSS 继续由页面直接引用。

## 设置 API 与存储

Enhanced 不依赖 PreferencePanes npm 包，也不生成或发布 `settings.bundle.js`。设置前端与存储实现来自 PreferencePanes Release；页面脚本调用 Bilibili 官方 JSBridge SDK，并使用 PreferencePanes 提供的客户端无关网页组件。

存储请求使用 form 编码和完整的 `@root.path`，字段授权来自当前 Enhanced 版本的 BoxJS JSON。要使用页面保存的值，应通过模块 argument 选择 `PersistentStore`；业务请求继续由 `setENV` 合并设置，缺失值使用默认配置，空数组保持为空。首页标签页也遵循 `Storage` 的来源规则：`Argument` 优先模块参数，`PersistentStore` 优先持久化设置，`database` 只使用默认配置。

配置探测响应头 `X-PreferencePanes-Version` 与当前脚本构建版本一致：开发版为 `dev.<commit>`，正式版为发布版本。主页只发送 HEAD 请求，不读取设置。

## 发布

正式版文件由 Release 工作流上传，资源 URL 固定到对应 tag。开发版工作流通过一次 Gist API 请求更新业务脚本、JSON、配置响应和订阅；开发版继续按现有业务脚本惯例滚动更新。

通用 PreferencePanes API 独立升级，不与 Enhanced 业务配置版本绑定。旧的独立设置模块和 `settings.dev.bundle.js` 已完成迁移并删除。
