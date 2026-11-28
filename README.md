# 办公工具箱 (Office Toolkit)

基于浏览器的 Office 常用文件处理工具：PDF、图片、文本。**所有处理均在本地完成，文件不会上传到任何服务器，可完全离线运行。**

基于 [OmniTools](https://github.com/iib0011/omni-tools)（MIT License）二次开发，面向中文办公场景精简与重构。

## 功能

| 类别 | 工具 |
| --- | --- |
| PDF（7） | 合并、拆分、压缩、旋转、加密、图片转 PDF、PDF 转 PNG |
| 图片（9） | 压缩、调整尺寸、裁剪、旋转、加水印、透明化、调整透明度、分页拆分、二维码 |
| 文本（8） | 字数统计、去除重复行、文本替换、拆分、合并、大小写转换、文本比较、邮箱提取 |

## 技术要点

- **零外网依赖**：图标通过 `scripts/build-icons.mjs` 预打包到 `src/assets/icons.ts`（`@iconify/react/dist/offline`），Ghostscript WASM 本地托管，图片压缩运行在主线程。
- **中文搜索**：支持中文子串、中英混排（`PDF合并`）和英文模糊匹配，每个工具在 `meta.ts` 的 `keywords` 中维护中文别名。
- **品牌集中配置**：`src/config/site.ts`。
- **设计 token**：`src/config/muiConfig.ts`（明/暗主题、圆角、边框、字体栈）。

## 开发

```bash
npm install
npm run dev          # http://localhost:5173
npm run typecheck    # tsc --noEmit
npm test -- --run    # vitest
npm run lint         # eslint（允许 ≤10 个历史 hooks 警告；lint:strict 为 0 警告）
npm run build        # 生产构建到 dist/
npm run icons        # 新增/删除图标名后重新生成本地图标数据
```

## 部署

`dist/` 为纯静态文件，可部署到任意静态托管或内部服务器。SPA 路由需要将未知路径回退到 `index.html`（见 `public/_redirects`、`Dockerfile` 中的 Nginx 配置）。

```bash
docker build -t office-toolkit .
docker run -d -p 8080:80 office-toolkit
```

## License

MIT。图标来自 [Iconify](https://iconify.design/) 各开源图标集，遵循各自许可证。
