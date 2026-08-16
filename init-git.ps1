# Git 初始化和 GitHub 上传脚本

$ErrorActionPreference = "Stop"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Git 初始化和 GitHub 上传" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查是否安装了 Git
try {
    git --version | Out-Null
} catch {
    Write-Host "错误: 未安装 Git" -ForegroundColor Red
    Write-Host "请先安装 Git: https://git-scm.com/" -ForegroundColor Red
    exit 1
}

# 获取 GitHub 用户名和仓库名
$githubUser = Read-Host "请输入你的 GitHub 用户名"
$repoName = Read-Host "请输入仓库名 (默认: dsh-workbench-panel)"

if ([string]::IsNullOrWhiteSpace($repoName)) {
    $repoName = "dsh-workbench-panel"
}

Write-Host ""
Write-Host "仓库地址: https://github.com/$githubUser/$repoName" -ForegroundColor Yellow
Write-Host ""

# 确认
$confirm = Read-Host "确认继续? (y/N)"
if ($confirm -ne "y" -and $confirm -ne "Y") {
    Write-Host "已取消" -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "初始化 Git 仓库..." -ForegroundColor Green

# 初始化 Git
git init

# 配置 Git（如果需要）
$userName = git config user.name
$userEmail = git config user.email

if ([string]::IsNullOrWhiteSpace($userName)) {
    $userName = Read-Host "请输入 Git 用户名"
    git config user.name "$userName"
}

if ([string]::IsNullOrWhiteSpace($userEmail)) {
    $userEmail = Read-Host "请输入 Git 邮箱"
    git config user.email "$userEmail"
}

# 更新 package.json 中的仓库地址
Write-Host "更新 package.json..." -ForegroundColor Green
$packageJson = Get-Content -Path "package.json" -Raw | ConvertFrom-Json
$packageJson.repository.url = "https://github.com/$githubUser/$repoName.git"
$packageJson.bugs.url = "https://github.com/$githubUser/$repoName/issues"
$packageJson.homepage = "https://github.com/$githubUser/$repoName#readme"
$packageJson | ConvertTo-Json -Depth 10 | Set-Content -Path "package.json" -Encoding UTF8

# 更新 README.md 中的链接
Write-Host "更新 README.md..." -ForegroundColor Green
$readme = Get-Content -Path "README.md" -Raw
$readme = $readme -replace "YOUR_USERNAME", $githubUser
$readme = $readme -replace "dsh-workbench-panel", $repoName
Set-Content -Path "README.md" -Value $readme -Encoding UTF8

# 添加所有文件
Write-Host "添加文件到 Git..." -ForegroundColor Green
git add .

# 提交
Write-Host "创建初始提交..." -ForegroundColor Green
git commit -m "Initial commit: DeepSeek Harness Workbench Panel v1.0.0"

# 添加远程仓库
Write-Host "添加远程仓库..." -ForegroundColor Green
git remote add origin "https://github.com/$githubUser/$repoName.git"

# 重命名主分支
git branch -M main

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Git 仓库初始化完成!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "下一步:" -ForegroundColor Cyan
Write-Host "  1. 在 GitHub 上创建仓库: https://github.com/new" -ForegroundColor White
Write-Host "     仓库名: $repoName" -ForegroundColor Yellow
Write-Host "     不要初始化 README、.gitignore 或 LICENSE" -ForegroundColor Yellow
Write-Host ""
Write-Host "  2. 推送代码:" -ForegroundColor White
Write-Host "     git push -u origin main" -ForegroundColor Yellow
Write-Host ""
Write-Host "  3. 创建 Release (可选):" -ForegroundColor White
Write-Host "     git tag v1.0.0" -ForegroundColor Yellow
Write-Host "     git push origin v1.0.0" -ForegroundColor Yellow
Write-Host ""
Write-Host "或者运行以下命令自动推送:" -ForegroundColor Cyan
Write-Host "  .\push-to-github.ps1" -ForegroundColor Yellow
Write-Host ""
