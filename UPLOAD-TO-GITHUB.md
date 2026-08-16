# 上传到 GitHub 指南

本指南将帮助你将 Workbench Panel 插件上传到 GitHub，以便其他人可以使用。

## 📋 前提条件

1. 已安装 Git - [下载 Git](https://git-scm.com/)
2. 拥有 GitHub 账户 - [注册 GitHub](https://github.com/join)
3. 已配置 Git 用户信息

## 🚀 快速上传（推荐）

### 方法 1：使用自动化脚本

1. **运行初始化脚本**
   ```powershell
   .\init-git.ps1
   ```
   
   脚本会：
   - 初始化 Git 仓库
   - 更新 package.json 和 README.md 中的链接
   - 创建初始提交
   - 配置远程仓库

2. **在 GitHub 上创建仓库**
   - 访问 https://github.com/new
   - 输入仓库名（例如：`dsh-workbench-panel`）
   - **不要**初始化 README、.gitignore 或 LICENSE
   - 点击 "Create repository"

3. **推送代码**
   ```powershell
   .\push-to-github.ps1
   ```

### 方法 2：手动上传

1. **初始化 Git 仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Workbench Panel v1.0.0"
   ```

2. **在 GitHub 上创建仓库**
   - 访问 https://github.com/new
   - 创建新仓库（不要初始化任何文件）

3. **关联远程仓库**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/dsh-workbench-panel.git
   git branch -M main
   ```

4. **推送代码**
   ```bash
   git push -u origin main
   ```

## 📝 上传前检查清单

在上传之前，请确保：

- [ ] 已更新 `package.json` 中的仓库地址
- [ ] 已更新 `README.md` 中的 `YOUR_USERNAME`
- [ ] 已填写作者信息
- [ ] 已测试插件功能
- [ ] 已添加适当的 `.gitignore`
- [ ] 已包含 LICENSE 文件

## 🏷️ 创建 Release

上传代码后，建议创建一个 Release：

### 使用 Git 命令

```bash
# 创建 tag
git tag v1.0.0

# 推送 tag
git push origin v1.0.0
```

### 使用 GitHub 网页

1. 访问仓库页面
2. 点击 "Releases" → "Create a new release"
3. 输入 tag 版本（例如：`v1.0.0`）
4. 填写 Release 标题和描述
5. 上传构建文件（可选）
6. 点击 "Publish release"

### 自动化 Release

本项目包含 GitHub Actions 工作流，当你推送 tag 时会自动创建 Release：

```bash
git tag v1.0.0
git push origin v1.0.0
```

GitHub Actions 会自动：
- 打包插件文件
- 创建 Release
- 上传 zip 文件

## 📢 分享你的插件

上传到 GitHub 后，其他人可以通过以下方式使用你的插件：

### 方法 1：Git Clone

```bash
# Windows
cd %USERPROFILE%\.dsh\plugins\
git clone https://github.com/YOUR_USERNAME/dsh-workbench-panel.git workbench-panel

# macOS/Linux
cd ~/.dsh/plugins/
git clone https://github.com/YOUR_USERNAME/dsh-workbench-panel.git workbench-panel
```

### 方法 2：下载 Release

1. 访问 Releases 页面
2. 下载最新的 `dsh-workbench-panel.zip`
3. 解压到 DSH 插件目录

### 方法 3：安装脚本

**Windows:**
```powershell
# 下载并运行安装脚本
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/YOUR_USERNAME/dsh-workbench-panel/main/install.ps1" -OutFile "install.ps1"
.\install.ps1
```

**macOS/Linux:**
```bash
# 下载并运行安装脚本
curl -o install.sh https://raw.githubusercontent.com/YOUR_USERNAME/dsh-workbench-panel/main/install.sh
chmod +x install.sh
./install.sh
```

## 🔧 维护和更新

### 发布新版本

1. 更新 `CHANGELOG.md`
2. 更新 `package.json` 中的版本号
3. 提交更改
4. 创建新的 tag
5. 推送 tag

```bash
# 更新版本号
npm version patch  # 或 minor, major

# 推送更改和 tag
git push origin main
git push origin --tags
```

### 接受贡献

当其他人提交 Pull Request 时：

1. 审查代码更改
2. 测试功能
3. 合并 PR
4. 发布新版本

## 📊 推广你的插件

1. **添加主题标签** - 在 GitHub 仓库设置中添加：
   - `deepseek`
   - `dsh`
   - `workbench`
   - `plugin`

2. **分享到社区**
   - DeepSeek Harness 论坛
   - Reddit
   - Twitter/X

3. **写文章介绍**
   - Medium
   - Dev.to
   - 个人博客

## ❓ 常见问题

### Q: 如何更改仓库名？

A: 在 GitHub 仓库设置中点击 "Rename"，然后更新本地远程地址：

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/NEW_NAME.git
```

### Q: 如何添加协作者？

A: 在仓库设置的 "Collaborators" 中添加 GitHub 用户名。

### Q: 如何删除仓库？

A: 在仓库设置的底部点击 "Delete this repository"。

## 🎉 完成！

现在你的插件已经上传到 GitHub，其他人可以发现、使用和贡献你的项目了！

记得：
- ⭐ 给自己的仓库点个星
- 📝 保持 README 更新
- 🐛 及时回复 Issues
- 🔄 定期发布更新

**感谢你的贡献！** 🙏
