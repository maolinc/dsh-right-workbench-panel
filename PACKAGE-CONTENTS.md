# 插件包内容说明

本目录包含完整的 DeepSeek Harness Workbench Panel 插件，可以直接上传到 GitHub。

## 📁 目录结构

```
workbench-panel-full/
├── src/                          # 源代码目录
│   ├── host.js                   # Host 端代码（14KB）
│   └── client.js                 # Client 端代码（63KB，已修复图标）
├── .github/
│   └── workflows/
│       └── release.yml           # GitHub Actions 自动发布配置
├── package.json                  # 插件元数据和依赖
├── README.md                     # 完整的项目文档
├── CHANGELOG.md                  # 版本更新日志
├── LICENSE                       # MIT 许可证
├── .gitignore                    # Git 忽略文件配置
├── install.ps1                   # Windows 安装脚本
├── install.sh                    # Linux/macOS 安装脚本
├── init-git.ps1                  # Git 初始化脚本
├── push-to-github.ps1            # GitHub 推送脚本
└── UPLOAD-TO-GITHUB.md           # 上传指南
```

## 📦 核心文件

### src/host.js (14KB)
Host 端代码，提供以下 RPC 方法：
- `list` - 列出目录内容
- `read` - 读取文件（支持多种格式）
- `chat-send` - 侧边聊天 AI 对话
- `term-init` - 初始化终端
- `term-poll` - 轮询终端输出
- `term-write` - 写入终端命令
- `term-close` - 关闭终端会话

**特点：**
- 文件类型自动识别和分类
- 支持 50+ 种文件格式
- 图片/音视频/PDF Base64 内联
- 完整的终端模拟
- LLM 集成

### src/client.js (63KB)
Client 端代码，提供完整的 UI 界面：
- 文件浏览器（树形目录 + 预览）
- 侧边聊天界面
- 内置浏览器
- 终端模拟器

**已修复：**
- ✅ 菜单图标清晰显示
- ✅ 文件树完美对齐
- ✅ 图标尺寸统一

**特点：**
- React 组件
- 语法高亮
- Markdown 渲染
- JSON 树形视图
- CSV/TSV 表格视图
- 响应式布局
- 明暗主题适配

## 📋 配置文件

### package.json
插件元数据，包括：
- 名称、版本、描述
- DSH 插件入口点配置
- 仓库链接
- 关键词和许可证

### .gitignore
Git 忽略配置，排除：
- node_modules
- IDE 配置文件
- 操作系统临时文件
- 构建输出
- 日志文件

## 📖 文档文件

### README.md (5.5KB)
完整的项目文档，包括：
- 功能特性介绍
- 安装方法（3种）
- 使用说明
- 开发指南
- 故障排除
- 贡献指南

### CHANGELOG.md (1.3KB)
版本更新日志，遵循 Keep a Changelog 格式。

### UPLOAD-TO-GITHUB.md
详细的上传到 GitHub 指南，包括：
- 快速上传步骤
- Release 创建方法
- 分享和推广建议
- 维护和更新流程

## 🛠️ 脚本文件

### install.ps1 (Windows)
自动安装脚本，功能：
- 检测 DSH 目录
- 创建插件目录
- 复制文件
- 友好的中文提示

### install.sh (Linux/macOS)
Bash 安装脚本，功能同上。

### init-git.ps1
Git 初始化脚本，功能：
- 初始化 Git 仓库
- 更新配置文件中的用户名
- 创建初始提交
- 配置远程仓库

### push-to-github.ps1
GitHub 推送脚本，功能：
- 检查未提交更改
- 推送到 GitHub
- 创建 Release tag

## 🚀 快速开始

### 上传到 GitHub

1. **进入目录**
   ```powershell
   cd workbench-panel-full
   ```

2. **运行初始化脚本**
   ```powershell
   .\init-git.ps1
   ```

3. **在 GitHub 创建仓库**
   - 访问 https://github.com/new
   - 创建新仓库

4. **推送代码**
   ```powershell
   .\push-to-github.ps1
   ```

详细步骤请查看 [UPLOAD-TO-GITHUB.md](UPLOAD-TO-GITHUB.md)。

### 安装到 DSH

**Windows:**
```powershell
.\install.ps1
```

**Linux/macOS:**
```bash
chmod +x install.sh
./install.sh
```

## 📊 文件统计

- **总文件数**: 13 个
- **代码文件**: 2 个 (host.js + client.js)
- **文档文件**: 4 个 (README + CHANGELOG + UPLOAD + LICENSE)
- **脚本文件**: 4 个 (install × 2 + init-git + push-to-github)
- **配置文件**: 3 个 (package.json + .gitignore + release.yml)

- **总大小**: ~95KB
- **代码大小**: ~77KB
- **文档大小**: ~8KB
- **脚本大小**: ~10KB

## ✅ 检查清单

上传前请确认：

- [x] Host 端代码完整
- [x] Client 端代码完整（已修复图标）
- [x] package.json 配置正确
- [x] README.md 内容完整
- [x] LICENSE 文件存在
- [x] .gitignore 配置正确
- [x] 安装脚本可用
- [x] 文档齐全
- [ ] 已更新 GitHub 用户名
- [ ] 已测试插件功能

## 🎯 下一步

1. 更新 `package.json` 和 `README.md` 中的 `YOUR_USERNAME`
2. 运行 `init-git.ps1` 初始化 Git
3. 在 GitHub 创建仓库
4. 推送代码
5. 创建 Release
6. 分享给社区

## 📞 支持

如有问题，请查看：
- [README.md](README.md) - 项目文档
- [UPLOAD-TO-GITHUB.md](UPLOAD-TO-GITHUB.md) - 上传指南
- [CHANGELOG.md](CHANGELOG.md) - 更新日志

---

**准备好了吗？开始上传吧！** 🚀
