# 推送到 GitHub 脚本

$ErrorActionPreference = "Stop"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  推送到 GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查是否有未提交的更改
$status = git status --porcelain
if ($status) {
    Write-Host "警告: 有未提交的更改" -ForegroundColor Yellow
    git status --short
    Write-Host ""
    $commit = Read-Host "是否先提交这些更改? (y/N)"
    if ($commit -eq "y" -or $commit -eq "Y") {
        $message = Read-Host "请输入提交信息"
        git add .
        git commit -m "$message"
    }
}

# 推送到 GitHub
Write-Host "推送到 GitHub..." -ForegroundColor Green
git push -u origin main

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  推送完成!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 询问是否创建 tag
$createTag = Read-Host "是否创建 Release tag? (y/N)"
if ($createTag -eq "y" -or $createTag -eq "Y") {
    $version = Read-Host "请输入版本号 (例如: 1.0.0)"
    
    Write-Host "创建 tag v$version..." -ForegroundColor Green
    git tag "v$version"
    
    Write-Host "推送 tag..." -ForegroundColor Green
    git push origin "v$version"
    
    Write-Host ""
    Write-Host "Release 已创建!" -ForegroundColor Green
    Write-Host "GitHub Actions 将自动构建并发布 Release" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "完成!" -ForegroundColor Green
