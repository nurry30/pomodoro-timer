# 番茄钟 (Pomodoro Timer)

一个简洁高效的桌面番茄钟应用，使用 Electron 和 React 构建。

## 功能特性

- ⏱️ 标准番茄钟计时（25分钟工作 + 5分钟休息）
- ⏸️ 暂停/继续功能
- ⏭️ 跳过当前阶段
- 🔄 重置计时器
- 📊 统计已完成的番茄钟数量
- 🔔 完成时系统通知

## 安装

```bash
npm install
```

## 开发

启动开发服务器和 Electron 应用：

```bash
npm start
```

或者分别运行：

```bash
# 终端1：启动 Webpack 开发服务器
npm run dev

# 终端2：启动 Electron
npm run electron
```

## 构建

构建生产版本：

```bash
npm run build
```

## 项目结构

```
.
├── src/
│   ├── main.js           # Electron 主进程
│   ├── preload.js        # 预加载脚本
│   ├── index.jsx         # React 入口
│   ├── components/
│   │   └── App.jsx       # 主应用组件
│   └── styles/
│       └── App.css       # 样式文件
├── public/
│   └── index.html        # HTML 模板
├── webpack.config.js     # Webpack 配置
└── package.json          # 项目配置
```

## 使用说明

1. 点击"开始"按钮开始计时
2. 工作时间结束后会自动切换到休息时间
3. 可以随时点击"暂停"暂停计时
4. 点击"跳过"可以跳过当前阶段
5. 点击"重置"可以重新开始

## 技术栈

- **Electron** - 跨平台桌面应用框架
- **React** - UI 框架
- **Webpack** - 模块打包工具
- **Babel** - JavaScript 编译器

## 许可证

ISC
