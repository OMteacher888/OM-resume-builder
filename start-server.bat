@echo off
echo ====================================
echo     智联简历 - 本地服务器启动器
echo ====================================
echo.

REM 检查 Python 是否安装
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo [1/2] 检测到 Python，正在启动服务器...
    echo.
    echo 服务器启动成功！
    echo 请在浏览器中访问：http://localhost:8080
    echo.
    echo 按 Ctrl + C 可以停止服务器
    echo ====================================
    echo.
    python -m http.server 8080
    goto end
)

REM 检查 Node.js 是否安装
node --version >nul 2>&1
if %errorlevel% == 0 (
    echo [1/2] 检测到 Node.js，正在启动服务器...
    echo.
    echo 正在检查 http-server...
    npx http-server -p 8080 -c-1
    goto end
)

echo 未检测到 Python 或 Node.js，请选择以下方法之一：
echo.
echo 方法 A：直接双击 index.html 打开使用（最简单）
echo 方法 B：安装 Python 3.x 后重新运行此脚本
echo 方法 C：安装 Node.js 后重新运行此脚本
echo 方法 D：使用 VS Code + Live Server 插件
echo.
echo 详细说明请查看 DEPLOYMENT.md 文件
echo.
pause

:end
