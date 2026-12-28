@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动美宸人力本地预览...
start "" /b python -m http.server 8090 --bind 127.0.0.1
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8090/"
echo.
echo 预览地址：http://127.0.0.1:8090/
echo 请保持本窗口打开；关闭窗口即可停止本地预览。
pause
