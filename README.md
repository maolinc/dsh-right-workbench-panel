# DeepSeek Harness Workbench Panel

功能完整的 Codex 风格工作台面板，为 DeepSeek Harness Web GUI 提供文件浏览、侧边聊天、浏览器和终端功能。

## ✨ 功能特性

### 📁 文件浏览器
- 完整的目录树浏览
- 文件预览（代码、Markdown、JSON、CSV、图片、PDF、音视频）
- 语法高亮
- 文件搜索和筛选
- 面包屑导航
- 系统应用打开支持

### 💬 侧边聊天
- 独立的 AI 助手对话
- 支持多轮对话
- 使用当前默认模型
- 消息历史记录

### 🌐 内置浏览器
- 简单的网页浏览
- 前进/后退导航
- URL 输入
- 页面刷新

### 💻 集成终端
- 完整的终端模拟
- 支持 PowerShell/cmd
- 命令历史
- 输出滚动
- Ctrl+C 中断支持

### 🎨 界面优化
- 清晰的图标设计
- 完美对齐的文件树
- 统一的视觉风格
- 响应式布局
- 明暗主题适配

## 📦 安装

> ⚠️ **重要**：本仓库不是"克隆后复制到某个目录即可生效"的静态插件包。
> `src/host.js` 与 `src/client.js` 是 DSH 动态 Cordis 插件（`cordis_define`）的**函数体源码**，
> 不是 npm 入口模块；DSH 也**不存在** `~/.dsh/plugins/` 自动扫描目录（旧版 README 的方法 1/2 无效，已删除）。
> 目前唯一可用的加载方式是让会话中的 agent 通过动态插件系统定义并运行。

### 方法 1：让当前会话的 agent 加载（推荐）

1. 克隆或复制本仓库到本地，例如 `D:\workspace\dsh-right-workbench-panel`
2. 在 DSH Web GUI 的会话中直接告诉 agent：

   ```
   请用 cordis_define 加载 dsh-right-workbench-panel 插件：
   代码在 <仓库路径>/src/host.js（host 端）和 <仓库路径>/src/client.js（client 端）
   ```

3. agent 会用这两个文件的内容定义插件并激活，右侧面板随即出现

### 方法 2：手动调用 cordis 工具

如果当前会话暴露了 `cordis_define` / `cordis_run` 工具，也可以自己操作：

1. 复制 `src/host.js` 的完整内容作为 `code.host`
2. 复制 `src/client.js` 的完整内容作为 `code.client`
3. 调用 `cordis_run` 激活返回的 `pluginId` / `packageId`

完整说明见 [docs/dynamic-loading.md](docs/dynamic-loading.md)。

> ⚠️ **注意**：动态插件只存在于当前 DSH 进程，**重启后失效**，需要重新加载。
> 若需要长期安装，应把本仓库改造成标准静态插件包（npm 包 + Client bundle + 在
> profile 的 `cordis.patch.yml` / `cordis.yml` 中加入 loader 行），本仓库暂未提供该形态。

## 🚀 使用

安装后，面板会自动出现在右侧：

1. **打开/关闭面板**：点击会话头部工具栏的面板图标
2. **新建标签页**：点击 `+` 按钮，选择文件/聊天/浏览器/终端
3. **切换标签页**：点击标签页标题
4. **关闭标签页**：点击标签页上的 `×`

### 文件浏览器

- 点击文件夹展开/收起
- 点击文件查看预览
- 使用搜索框筛选文件
- 点击面包屑导航切换目录
- 使用"打开"按钮在系统应用中查看

### 侧边聊天

- 输入消息并按 Enter 发送
- Shift+Enter 换行
- 点击"清空"重置对话

### 浏览器

- 输入 URL 并按 Enter 或点击"打开"
- 使用 ← → 按钮导航历史
- 点击 ⟳ 刷新页面

### 终端

- 输入命令并按 Enter 或点击"执行"
- 点击"中断"或按 Ctrl+C 中断命令
- 查看完整输出历史

## 🛠️ 开发

### 项目结构

```
dsh-workbench-panel/
├── src/
│   ├── host.js       # Host 端代码（RPC 处理）
│   └── client.js     # Client 端代码（UI 界面）
├── package.json      # 插件元数据
├── README.md         # 本文件
└── LICENSE           # MIT 许可证
```

### Host 端 API

Host 端提供以下 RPC 方法：

- `list` - 列出目录内容
- `read` - 读取文件内容
- `chat-send` - 发送聊天消息
- `term-init` - 初始化终端
- `term-poll` - 轮询终端输出
- `term-write` - 写入终端输入
- `term-close` - 关闭终端

### Client 端 Slot

Client 端注册到以下 Slot：

- `details` - 右侧面板主容器
- `conversation.session.header.utilities` - 会话头部工具栏按钮

## 🎨 自定义

### 修改样式

所有样式都在 `src/client.js` 的 `styles.insert()` 中定义。你可以：

1. 修改 CSS 变量来自定义颜色
2. 调整尺寸和间距
3. 更改图标样式

### 扩展功能

要添加新功能：

1. 在 `src/host.js` 中添加新的 RPC 处理器
2. 在 `src/client.js` 中添加对应的 UI 组件
3. 使用 `host.call()` 在 Client 端调用 Host 方法

## 📝 文件类型支持

### 预览支持
- **代码**：JavaScript, TypeScript, Python, Java, C/C++, Go, Rust 等
- **文档**：Markdown（渲染预览）
- **数据**：JSON（树形视图）、CSV/TSV（表格视图）
- **文本**：纯文本、日志、配置文件
- **图片**：PNG, JPG, GIF, WebP, SVG 等
- **媒体**：MP3, MP4, WebM 等
- **PDF**：内嵌预览

### 图标分类
- 📄 代码文件
- 📋 JSON/表格
- 📝 Markdown
- 🖼️ 图片
- 🎵 音频
- 🎬 视频
- 📕 PDF
- 📦 压缩包
- 🔤 字体
- 📃 文本/其他

## 🐛 故障排除

### 面板不显示

1. 检查插件是否正确安装
2. 查看浏览器控制台是否有错误
3. 确认 DSH 版本兼容

### 文件无法预览

- 检查文件大小（文本限制 1.5MB，媒体限制 5MB）
- 确认文件格式受支持
- 尝试使用系统应用打开

### 终端无法启动

- 确认系统有 PowerShell 或 cmd
- 检查 subprocess 服务是否可用
- 查看 Host 端日志

### 聊天无响应

- 确认已配置默认模型
- 检查网络连接
- 查看 LLM 服务状态

## 🤝 贡献

欢迎贡献代码、报告问题或提出建议！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- DeepSeek Harness 团队
- 所有贡献者

## 📮 联系方式

- Issue: https://github.com/YOUR_USERNAME/dsh-workbench-panel/issues
- Discussions: https://github.com/YOUR_USERNAME/dsh-workbench-panel/discussions

## 🗺️ 路线图

- [ ] 文件编辑功能
- [ ] 多终端会话
- [ ] 文件拖拽上传
- [ ] 自定义主题
- [ ] 插件扩展系统
- [ ] 文件搜索（内容）
- [ ] Git 集成
- [ ] 快捷键自定义

---

**享受使用！** 如果这个项目对你有帮助，请给个 ⭐️
IMPORTANT: This repository contains the complete dynamic Cordis Package source. src/host.js and src/client.js are function bodies for cordis_define, not ordinary static Node entry modules.
