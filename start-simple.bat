@echo off
chcp 65001 > nul
title 非遗手作AI小导师

echo.
echo ========================================
echo    非遗手作AI小导师 - 本地服务器
echo ========================================
echo.

:: 使用Python启动（如果可用）
where python >nul 2>nul
if %errorlevel% equ 0 (
    echo 使用 Python 启动服务器...
    start http://localhost:8888
    python -m http.server 8888
    goto :end
)

:: 使用Node.js启动
where node >nul 2>nul
if %errorlevel% equ 0 (
    echo 使用 Node.js 启动服务器...
    start http://localhost:8888
    npx http-server . -p 8888 -c-1
    goto :end
)

:: 如果都没有，显示错误
echo.
echo 错误：未检测到 Python 或 Node.js
echo.
echo 请安装以下任一软件：
echo   Python: https://www.python.org/downloads/
echo   Node.js: https://nodejs.org/
echo.

:end
pause
