@echo off
set NODE_PATH=C:\Users\meyta\xamp\htdocs\event-app\nodejs-portable\node-v18.17.1-win-x64
set PATH=%NODE_PATH%;%PATH%

echo Installing React dependencies...
"%NODE_PATH%\npm.cmd" install

pause
