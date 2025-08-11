#!/bin/bash

# 设置UTF-8编码
export LANG=zh_CN.UTF-8

echo ""
echo "========================================"
echo "   🚀 ACM实验室官网 - 快速启动脚本"
echo "========================================"
echo ""

echo "📋 检查系统环境..."

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未检测到 Node.js"
    echo "请先安装 Node.js 18.0.0 或更高版本"
    echo "下载地址: https://nodejs.org/"
    echo ""
    read -p "按回车键退出..."
    exit 1
fi

echo "✅ Node.js 已安装 (版本: $(node --version))"
echo ""

echo "📦 检查项目依赖..."
if [ ! -d "node_modules" ]; then
    echo "⏳ 正在安装项目依赖，请稍候..."
    echo "首次安装可能需要 5-10 分钟..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败，请检查网络连接"
        read -p "按回车键退出..."
        exit 1
    fi
    echo "✅ 依赖安装完成"
else
    echo "✅ 项目依赖已存在"
fi

echo ""
echo "🔨 检查生产构建..."
if [ ! -d ".next" ]; then
    echo "⏳ 正在构建生产版本，请稍候..."
    echo "构建过程可能需要 3-5 分钟..."
    npm run build
    if [ $? -ne 0 ]; then
        echo "❌ 构建失败，请检查错误信息"
        read -p "按回车键退出..."
        exit 1
    fi
    echo "✅ 生产版本构建完成"
else
    echo "✅ 生产版本已构建"
fi

echo ""
echo "🌐 启动网站服务..."
echo "网站将在浏览器中自动打开"
echo "如果未自动打开，请手动访问: http://localhost:3000"
echo ""
echo "按 Ctrl+C 可以停止服务"
echo ""

# 根据操作系统打开浏览器
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    open http://localhost:3000
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    if command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:3000
    elif command -v gnome-open &> /dev/null; then
        gnome-open http://localhost:3000
    fi
fi

npm start 