# 🍅 番茄钟应用 - 快速开始指南

## 项目已成功创建！

你的 Electron + React 番茄钟应用已经完全搭建好了。

### 📁 项目结构

```
pomodoro-timer/
├── src/
│   ├── main.js              # Electron 主进程
│   ├── preload.js           # 预加载脚本（安全通信）
│   ├── index.jsx            # React 入口文件
│   ├── components/
│   │   └── App.jsx          # 主应用组件
│   └── styles/
│       └── App.css          # 应用样式
├── public/
│   └── index.html           # HTML 模板
├── webpack.config.js        # Webpack 打包配置
├── package.json             # 项目配置和依赖
└── README.md                # 详细文档
```

### 🚀 快速开始

#### 方式 1：使用 npm start（推荐）

```bash
npm start
```

这会同时启动 Webpack 开发服务器和 Electron 应用。

#### 方式 2：分别启动

**终端 1 - 启动开发服务器：**
```bash
npm run dev
```

**终端 2 - 启动 Electron 应用：**
```bash
npm run electron
```

### 📦 构建生产版本

```bash
npm run build
```

### ✨ 功能特性

- ⏱️ **标准番茄钟** - 25分钟工作 + 5分钟休息
- ⏸️ **暂停/继续** - 随时暂停计时
- ⏭️ **跳过** - 跳过当前阶段
- 🔄 **重置** - 重新开始计时
- 📊 **统计** - 显示已完成的番茄钟数量
- 🔔 **通知** - 完成时系统通知提醒

### 🎨 UI 特点

- 现代化设计，紫色渐变背景
- 圆形进度条显示剩余时间
- 响应式布局，适配不同屏幕
- 流畅的动画效果

### 🛠️ 技术栈

- **Electron 27** - 跨平台桌面应用框架
- **React 19** - UI 框架
- **Webpack 5** - 模块打包工具
- **Babel** - JavaScript 编译器

### 📝 使用说明

1. 启动应用后，你会看到番茄钟界面
2. 点击"开始"按钮开始 25 分钟的工作计时
3. 工作时间结束后会自动切换到 5 分钟的休息时间
4. 完成时会收到系统通知
5. 可以随时点击"暂停"、"跳过"或"重置"

### 🔧 常见问题

**Q: 如何修改工作/休息时间？**
A: 编辑 `src/components/App.jsx` 中的 `WORK_TIME` 和 `BREAK_TIME` 常量。

**Q: 如何自定义样式？**
A: 修改 `src/styles/App.css` 文件。

**Q: 如何打包成可执行文件？**
A: 可以使用 `electron-builder` 来打包应用。

### 📚 下一步

- 添加更多功能（如任务列表、数据持久化等）
- 自定义工作/休息时间
- 添加声音提醒
- 实现数据统计和导出

祝你使用愉快！🎉
