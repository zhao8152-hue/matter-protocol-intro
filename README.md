# 读懂 Matter 协议

<p align="center">
  <img src="https://img.shields.io/badge/Matter-1.4-10b981?style=flat-square" />
  <img src="https://img.shields.io/badge/React-19-61dafb?style=flat-square" />
  <img src="https://img.shields.io/badge/Vite-6-646cff?style=flat-square" />
  <img src="https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square" />
</p>

## 概览

一份交互式科普演示页面，以直观的可视化方式讲解 **Matter 智能家居协议**的核心概念与网络拓扑。

Matter 是智能家居行业的公共通信标准，旨在打破品牌生态壁垒，实现跨设备、跨平台的无缝协同。本项目通过图文结合 + 动态动画，帮助读者快速理解设备接入 Matter 生态的两种核心途径：

- **桥接接入 (Bridged)** — 通过 Matter 网关桥接传统 Zigbee/Z-Wave 设备
- **原生支持 (Native)** — 内置 Matter 协议栈的 Wi-Fi/Thread 设备直连

并深入分析了局域网内设备间的指令传递路径与 Multi-Admin 权限机制。

## 功能特性

| 模块 | 说明 |
|------|------|
| 双情景对比 | 桥接 vs 原生架构的并排可视化对比 |
| 网络通信动画 | 自动轮播的设备联动控制演示（音箱→空调、语音灯→空调、风扇群发） |
| 拓扑剖析图 | Wi-Fi 与 Thread 双区域网络拓扑 + 数据包动效 |
| 单文件导出 | 生产构建输出为独立 HTML，浏览器直接运行，无需服务端部署 |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器 (默认 :3000)
npm run dev

# 生产构建（输出单文件 dist/index.html）
npm run build
```

## 技术栈

- **框架** — React 19 + TypeScript
- **构建** — Vite 6 + vite-plugin-singlefile（构建单文件输出）
- **样式** — Tailwind CSS 4
- **动画** — motion (Framer Motion)
- **图标** — Lucide React
- **主题色** — Emerald / Teal 翡翠青绿

## 构建产物

运行 `npm run build` 后，所有资源（JS、CSS、字体、图标）会被内联到单个 HTML 文件中，位于 `dist/index.html`。可直接双击用浏览器打开，无需任何服务器或网络环境。

## 许可

MIT
