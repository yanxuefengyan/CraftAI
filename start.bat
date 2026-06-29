@echo off
chcp 65001 > nul
title 🎨 非遗手作AI小导师 - 本地服务器

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║        🎨  非遗手作AI小导师 - 本地服务器启动器              ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

:: 检查Node.js是否安装
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ 错误：未检测到 Node.js
    echo.
    echo 请先安装 Node.js：
    echo    https://nodejs.org/
    echo.
    pause
    exit /b 1
)

:: 检查端口是否被占用
netstat -ano | findstr ":8888" > nul
if %errorlevel% equ 0 (
    echo ⚠️  警告：端口 8888 已被占用
    echo.
    echo 请先关闭占用端口的程序，或等待其他服务释放端口。
    echo.
    set /p choice=是否尝试终止占用进程？(Y/N):
    if /i "%choice%"=="Y" (
        for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8888" ^| findstr "LISTENING"') do (
            echo 正在终止进程 PID: %%a
            taskkill /F /PID %%a >nul 2>&1
        )
    ) else (
        echo 启动取消。按任意键退出...
        pause > nul
        exit /b 1
    )
)

:: 获取本机IP地址
setlocal enabledelayedexpansion
set "ip_address="
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4"') do (
    for %%b in (%%a) do (
        if not defined ip_address (
            echo %%b | findstr /r "^192\.\|^10\.\|^172\." > nul
            if !errorlevel! equ 0 set "ip_address=%%b"
        )
    )
)
if not defined ip_address set "ip_address=127.0.0.1"

:: 启动服务器
echo.
echo 🚀 正在启动服务器...
echo.

:: 打开浏览器
start http://localhost:8888

:: 启动HTTP服务器
npx http-server . -p 8888 -c-1 --cors -o

:: 如果npx失败，尝试使用node内置模块
if %errorlevel% neq 0 (
    echo.
    echo ⚠️  npx http-server 不可用，尝试使用备用方案...
    node -e "const http=require('http'),fs=require('fs'),path=require('path');const server=http.createServer((req,res)=>{let p=path.join('.',req.url==='/'?'index.html':req.url);if(fs.existsSync(p)&&fs.statSync(p).isFile()){res.writeHead(200,{'Content-Type':p.endsWith('.js')?'application/javascript':p.endsWith('.css')?'text/css':'text/html','Access-Control-Allow-Origin':'*'});fs.createReadStream(p).pipe(res);}else{res.writeHead(404);res.end('Not Found');}});server.listen(8888,()=>console.log('Server running at http://localhost:8888'));"
)

pause
