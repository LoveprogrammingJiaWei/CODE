// status-line.js - Claude Code 状态行脚本
// 显示上下文窗口占用百分比

const fs = require('fs');
const path = require('path');

// 读取上下文状态文件
const contextFile = path.join(__dirname, '.claude', 'context-state.json');
let percentage = '--';
let used = 0;
let limit = 200000;

if (fs.existsSync(contextFile)) {
    try {
        const context = JSON.parse(fs.readFileSync(contextFile, 'utf-8'));
        percentage = context.percentage || '--';
        used = context.used || 0;
        limit = context.limit || 200000;
    } catch (e) {
        // 忽略解析错误
    }
}

// 输出状态行内容 - 使用简洁格式
// 显示：已用 token 数/限制 和 百分比
console.log(`${(used / 1000).toFixed(1)}k/${(limit / 1000).toFixed(0)}k (${percentage}%)`);
