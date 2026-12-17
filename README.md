# 个人开发者展示页

一个简洁的静态个人主页，用于展示独立开发服务与联系方式。通过 GitHub Pages 免费托管。

🔗 **在线访问：** https://qqbn2020.github.io/dev/

## 项目介绍

面向个人开发者的静态展示页面，主打四类开发服务，并提供 QQ / 微信扫码与一键复制联系方式。

### 服务内容

- **PHP 开发** — 管理系统、API 接口、业务流程定制（PHP / Laravel / ThinkPHP / MySQL）
- **前端开发** — 响应式官网、后台界面、H5 页面（HTML/CSS/JS / Vue / React）
- **Android 开发** — 原生应用、TV 端、设备交互（Java / Kotlin / Android SDK）
- **WordPress 定制** — 主题开发、插件编写、外贸站与电商站（WooCommerce）

### 功能特性

- 响应式布局，适配桌面与手机
- 深色科技风视觉，卡片式服务展示
- QQ / 微信二维码点击放大查看
- 联系方式一键复制
- 无框架、无构建步骤，纯静态文件

## 技术栈

纯 HTML5 + CSS3 + 原生 JavaScript，无第三方依赖。

## 目录结构

```
.
├── index.html          # 页面主体
├── css/
│   └── style.css       # 样式与响应式布局
├── js/
│   └── main.js         # 复制联系方式、二维码弹窗交互
├── assets/
│   ├── qq-qr.png       # QQ 扫码图片
│   └── wechat-qr.png   # 微信扫码图片
└── README.md
```

## 本地预览

直接用浏览器打开 `index.html`，或启动一个本地服务器：

```bash
python -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 部署方式

使用 GitHub Pages 的分支部署：

1. 将代码推送到仓库 `main` 分支
2. 打开仓库 **Settings → Pages**
3. **Source** 选择 `Deploy from a branch`
4. 分支选 `main`，目录选 `/ (root)`，点击 Save
5. 等待约 1～2 分钟，访问 https://qqbn2020.github.io/dev/

> 由于仓库名为 `dev`（而非 `用户名.github.io`），访问地址带有 `/dev/` 路径后缀。

## 自定义修改

- **个人信息 / 服务文案**：编辑 `index.html` 中对应文字
- **联系方式**：修改 `index.html` 里 `data-copy` 属性的值，以及二维码 `img` 与 `data-qr` 指向的图片
- **配色**：调整 `css/style.css` 顶部 `:root` 中的 CSS 变量

## 联系方式

- QQ：1445023846
- 微信：Ijiad666

---

© 2026 别和我抢辣条 · 独立开发者
