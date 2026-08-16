#!/bin/bash

# DeepSeek Harness Workbench Panel 安装脚本
# 自动安装插件到 DSH 插件目录
#
# ⚠️ 已废弃：DSH 不存在 ~/.dsh/plugins/ 自动扫描目录，本脚本复制出的文件
# 不会被 DSH 加载。正确用法见 README「安装」与 docs/dynamic-loading.md
# （让会话 agent 通过 cordis_define / cordis_run 动态加载）。

set -e

echo "========================================"
echo "  DeepSeek Harness Workbench Panel"
echo "  安装脚本 v1.0.0"
echo "========================================"
echo ""

# 确定 DSH 目录
if [ -n "$DSH_HOME" ]; then
    DSH_HOME_DIR="$DSH_HOME"
else
    DSH_HOME_DIR="$HOME/.dsh"
fi

echo "DSH 目录: $DSH_HOME_DIR"

# 检查 DSH 目录是否存在
if [ ! -d "$DSH_HOME_DIR" ]; then
    echo "错误: DSH 目录不存在: $DSH_HOME_DIR"
    echo "请确保已安装 DeepSeek Harness"
    exit 1
fi

# 创建插件目录
PLUGINS_DIR="$DSH_HOME_DIR/plugins"
if [ ! -d "$PLUGINS_DIR" ]; then
    echo "创建插件目录: $PLUGINS_DIR"
    mkdir -p "$PLUGINS_DIR"
fi

PLUGIN_DIR="$PLUGINS_DIR/workbench-panel"

# 检查插件是否已存在
if [ -d "$PLUGIN_DIR" ]; then
    echo "警告: 插件目录已存在: $PLUGIN_DIR"
    read -p "是否覆盖? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "安装已取消"
        exit 0
    fi
    echo "删除旧版本..."
    rm -rf "$PLUGIN_DIR"
fi

# 创建插件目录
echo "创建插件目录: $PLUGIN_DIR"
mkdir -p "$PLUGIN_DIR"

# 复制文件
echo "复制插件文件..."

files=(
    "src/host.js:host.js"
    "src/client.js:client.js"
    "package.json:package.json"
    "README.md:README.md"
    "LICENSE:LICENSE"
)

for file_pair in "${files[@]}"; do
    IFS=':' read -r source dest <<< "$file_pair"
    if [ -f "$source" ]; then
        cp "$source" "$PLUGIN_DIR/$dest"
        echo "  ✓ $dest"
    else
        echo "  ✗ 警告: 文件不存在: $source"
    fi
done

echo ""
echo "========================================"
echo "  安装完成!"
echo "========================================"
echo ""
echo "插件已安装到: $PLUGIN_DIR"
echo ""
echo "下一步:"
echo "  1. 重启 DeepSeek Harness"
echo "  2. 或刷新 Web GUI 页面 (Ctrl+R / Cmd+R)"
echo ""
echo "验证安装:"
echo "  - 打开右侧面板"
echo "  - 检查文件/聊天/浏览器/终端标签页"
echo "  - 确认图标清晰且对齐"
echo ""
echo "如需帮助，请访问:"
echo "  https://github.com/YOUR_USERNAME/dsh-workbench-panel"
echo ""
