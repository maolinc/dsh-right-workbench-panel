# DeepSeek Harness Workbench Panel 安装脚本
# 自动安装插件到 DSH 插件目录
#
# ⚠️ 已废弃：DSH 不存在 ~/.dsh/plugins/ 自动扫描目录，本脚本复制出的文件
# 不会被 DSH 加载。正确用法见 README「安装」与 docs/dynamic-loading.md
# （让会话 agent 通过 cordis_define / cordis_run 动态加载）。

$ErrorActionPreference = "Stop"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DeepSeek Harness Workbench Panel" -ForegroundColor Cyan
Write-Host "  安装脚本 v1.0.0" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 确定 DSH 目录
$dshHome = if ($env:DSH_HOME) { 
    $env:DSH_HOME 
} else { 
    Join-Path $env:USERPROFILE ".dsh"
}

Write-Host "DSH 目录: $dshHome" -ForegroundColor Yellow

# 检查 DSH 目录是否存在
if (-not (Test-Path $dshHome)) {
    Write-Host "错误: DSH 目录不存在: $dshHome" -ForegroundColor Red
    Write-Host "请确保已安装 DeepSeek Harness" -ForegroundColor Red
    exit 1
}

# 创建插件目录
$pluginsDir = Join-Path $dshHome "plugins"
if (-not (Test-Path $pluginsDir)) {
    Write-Host "创建插件目录: $pluginsDir" -ForegroundColor Green
    New-Item -ItemType Directory -Path $pluginsDir -Force | Out-Null
}

$pluginDir = Join-Path $pluginsDir "workbench-panel"

# 检查插件是否已存在
if (Test-Path $pluginDir) {
    Write-Host "警告: 插件目录已存在: $pluginDir" -ForegroundColor Yellow
    $response = Read-Host "是否覆盖? (y/N)"
    if ($response -ne "y" -and $response -ne "Y") {
        Write-Host "安装已取消" -ForegroundColor Yellow
        exit 0
    }
    Write-Host "删除旧版本..." -ForegroundColor Yellow
    Remove-Item -Path $pluginDir -Recurse -Force
}

# 创建插件目录
Write-Host "创建插件目录: $pluginDir" -ForegroundColor Green
New-Item -ItemType Directory -Path $pluginDir -Force | Out-Null

# 复制文件
Write-Host "复制插件文件..." -ForegroundColor Green

$files = @(
    @{Source = "src\host.js"; Dest = "host.js"},
    @{Source = "src\client.js"; Dest = "client.js"},
    @{Source = "package.json"; Dest = "package.json"},
    @{Source = "README.md"; Dest = "README.md"},
    @{Source = "LICENSE"; Dest = "LICENSE"}
)

foreach ($file in $files) {
    $sourcePath = Join-Path $PSScriptRoot $file.Source
    $destPath = Join-Path $pluginDir $file.Dest
    
    if (Test-Path $sourcePath) {
        Copy-Item -Path $sourcePath -Destination $destPath -Force
        Write-Host "  ✓ $($file.Dest)" -ForegroundColor Green
    } else {
        Write-Host "  ✗ 警告: 文件不存在: $($file.Source)" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  安装完成!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "插件已安装到: $pluginDir" -ForegroundColor Green
Write-Host ""
Write-Host "下一步:" -ForegroundColor Cyan
Write-Host "  1. 重启 DeepSeek Harness" -ForegroundColor White
Write-Host "  2. 或刷新 Web GUI 页面 (Ctrl+R)" -ForegroundColor White
Write-Host ""
Write-Host "验证安装:" -ForegroundColor Cyan
Write-Host "  - 打开右侧面板" -ForegroundColor White
Write-Host "  - 检查文件/聊天/浏览器/终端标签页" -ForegroundColor White
Write-Host "  - 确认图标清晰且对齐" -ForegroundColor White
Write-Host ""
Write-Host "如需帮助，请访问:" -ForegroundColor Cyan
Write-Host "  https://github.com/YOUR_USERNAME/dsh-workbench-panel" -ForegroundColor White
Write-Host ""
