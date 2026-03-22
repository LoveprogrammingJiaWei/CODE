@echo off
setlocal enabledelayedexpansion

REM 获取 Claude Code 的上下文信息
REM 这个脚本需要被 Claude Code hooks 调用

REM 读取当前 context-state.json 如果存在
if exist ".claude\context-state.json" (
    for /f "tokens=*" %%a in ('type ".claude\context-state.json"') do (
        set "content=%%a"
    )

    REM 简单解析 JSON 获取 percentage
    for %%i in (!content!) do (
        echo %%i
    )
) else (
    echo {"percentage": "N/A", "used": 0, "limit": 0}
)
