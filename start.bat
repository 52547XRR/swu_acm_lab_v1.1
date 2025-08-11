@echo off
chcp 65001 >nul
echo.
echo ========================================
echo    🚀 ACM实验室官网 - 快速启动脚本
echo ========================================
echo.

echo 📋 检查系统环境...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误: 未检测到 Node.js
    echo 请先安装 Node.js 18.0.0 或更高版本
    echo 下载地址: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js 已安装
echo.

echo 📦 检查项目依赖...
if not exist "node_modules" (
    echo ⏳ 正在安装项目依赖，请稍候...
    echo 首次安装可能需要 5-10 分钟...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ 依赖安装失败，请检查网络连接
        pause
        exit /b 1
    )
    echo ✅ 依赖安装完成
) else (
    echo ✅ 项目依赖已存在
)

echo.
echo 🔨 检查生产构建...
if not exist ".next" (
    echo ⏳ 正在构建生产版本，请稍候...
    echo 构建过程可能需要 3-5 分钟...
    npm run build
    if %errorlevel% neq 0 (
        echo ❌ 构建失败，请检查错误信息
        pause
        exit /b 1
    )
    echo ✅ 生产版本构建完成
) else (
    echo ✅ 生产版本已构建
)

echo.
echo 🌐 启动网站服务...
echo 网站将在浏览器中自动打开
echo 如果未自动打开，请手动访问: http://localhost:3000
echo.
echo 按 Ctrl+C 可以停止服务
echo.

start http://localhost:3000
npm start

pause 