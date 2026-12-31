# Enhanced 参数构建与迁移指南

使用 Node.js 24 和 `npm ci` 安装锁定的 [`@nsnanocat/arguments-builder` 2.0.1](https://github.com/NSNanoCat/engineering-solutions/tree/2157957/packages/arguments-builder)。生成 Egern 时需提供 Puppeteer 可用的 Chrome。

`arguments-builder.full.config.ts` 只提供共享字段。正式版和开发版分别在空目录构建，均生成 `dist/Biliverse.Enhanced.PreferencePanes.json`。正式版随 Release 发布并另输出 `dist/boxjs.settings.json`，开发版通过 Gist 提供面板。开发版模块标题保留 β，面板名称不加后缀。

每个产品在渠道配置中使用一份有序的 `args`。同一键的文案、候选值或控件有差异时，在数组中分别声明，用 `exclude` 互斥，确保每个输出只保留一项。

两个渠道均输出含 19 项的字段数组。`Home.Tab` 在模块和 BoxJs 中使用页面 ID 数组，在面板中只打开分区页。跳转地址不参与存储或业务类型推导。

| 命令 | 用途 |
| --- | --- |
| `npm run build:args` | 使用 `arguments-builder.release.config.ts` 构建正式版参数产物 |
| `npm run build:dev-args` | 使用 `arguments-builder.dev.config.ts` 构建开发版参数产物 |
| `npm run dts` | 根据开发版配置更新业务类型 |
| `npm run build:args:rewrite` | 使用独立的 `rewrite` 配置生成订阅 |

仅构建面板时执行 `npx arguments-builder preferences -c arguments-builder.dev.config.ts`。将文件名中的 `dev` 换为 `release` 即可生成正式面板。此命令只写入 `output.preferencePanes` 指定的文件。

## 构建变更记录

### [Unreleased]

#### Changed

- 将参数构建器从 `@iringo/arguments-builder` 1.8.5 迁移至 `@nsnanocat/arguments-builder` 2.0.1 并锁定版本。各命令通过 `-c` 显式指定配置。BoxJs 输出改用 `output.boxjs`。
- 模块和面板由同一渠道配置生成，移除独立的面板配置与后处理。

[Unreleased]: https://github.com/Biliverse/Enhanced/compare/81e9dbb9e9c4844a000f9eef66f8cd71716faa2d...dev
