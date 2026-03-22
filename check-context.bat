@echo off
setlocal

REM check-context.bat - 输出当前上下文窗口占用百分比
REM 被状态行 hooks 调用

set "CONTEXT_FILE=%~dp0.claude\context-state.json"

if exist "%CONTEXT_FILE%" (
    powershell -Command "Get-Content '%CONTEXT_FILE%' | ConvertFrom-Json | ForEach-Object { 'Context: ' + $_.percentage + '%' }"
) else (
    echo Context: --
)
