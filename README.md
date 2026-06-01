# Suunto Sleep Dashboard

## 开发栈

- React 18
- TypeScript
- Vite
- Tailwind CSS v3
- shadcn/ui 风格基础组件

## 运行方式

```bash
npm.cmd install
npm.cmd run dev
```

开发入口：

- `dashboard.html`：独立桌面 Dashboard 页面入口
- `index.html`：自动跳转到 `dashboard.html`

注意：

- 源码目录下的 `dashboard.html` 是 Vite 入口页，不能直接用 `file://` 双击打开
- 开发时请访问本地开发服务器
- 如果要直接打开静态文件，请先运行 `npm.cmd run build`，再打开 `dist/index.html` 或 `dist/dashboard.html`

## 项目说明

- 所有视觉样式都由 Tailwind 原子类实现
- 不使用独立业务 CSS 文件
- Dashboard 组件均拆分为小组件，便于后续继续演进
- `docs/` 保留 PRD 与技术架构文档
