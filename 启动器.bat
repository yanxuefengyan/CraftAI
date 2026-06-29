@echo off
chcp 65001 > nul
title 非遗手作AI小导师

echo.
echo ═══════════════════════════════════════
echo    非遗手作AI小导师 - 启动器
echo ═══════════════════════════════════════
echo.

:: 检查Python
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ 检测到 Python
    echo.
    echo 正在启动服务器，请稍候...
    echo.
    start http://localhost:8888
    start qrcode.html
    python -m http.server 8888
    goto :end
)

:: 检查Node
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ 检测到 Node.js
    echo.
    echo 正在启动服务器，请稍候...
    echo.
    start http://localhost:8888
    start qrcode.html
    npx http-server . -p 8888 -c-1
    goto :end
)

:: 如果都没有
echo ✗ 未检测到 Python 或 Node.js
echo.
echo 请安装以下软件之一：
echo.
echo 1. Python (推荐)
echo    下载地址: https://www.python.org/downloads/
echo.
echo 2. Node.js
echo    下载地址: https://nodejs.org/
echo.
echo 安装后双击此脚本即可运行。
echo.

pause

:end
