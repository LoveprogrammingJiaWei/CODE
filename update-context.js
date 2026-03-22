// update-context.js - 更新上下文状态
// 被 PostToolUse hook 调用，更新 token 使用情况

const fs = require('fs');
const path = require('path');

// 读取 stdin 中的输入
const stdin = fs.readFileSync(0, 'utf-8');
let input = {};

if (stdin.trim()) {
    try {
        input = JSON.parse(stdin);
    } catch (e) {
        input = {};
    }
}

// 上下文文件路径
const contextFile = path.join(__dirname, '.claude', 'context-state.json');

// 默认的上下文限制（根据模型）
const DEFAULT_LIMIT = 200000;

// 尝试从工具使用结果中获取 token 使用情况
let usedTokens = 0;

// 如果是 PostToolUse，尝试从 toolResult 中获取
if (input.toolResult) {
    // 尝试从各种可能的位置提取 token 信息
    const toolResult = input.toolResult;

    // 检查是否有 usage 信息
    if (toolResult.usage) {
        usedTokens = toolResult.usage.total_tokens ||
                     toolResult.usage.prompt_tokens + toolResult.usage.completion_tokens || 0;
    }
}

// 如果已经有上下文文件，读取当前的使用情况
let currentUsed = 0;
if (fs.existsSync(contextFile)) {
    try {
        const context = JSON.parse(fs.readFileSync(contextFile, 'utf-8'));
        currentUsed = context.used || 0;
    } catch (e) {
        // 忽略
    }
}

// 更新使用的 token 数（累加）
const newUsed = currentUsed + usedTokens;
const percentage = ((newUsed / DEFAULT_LIMIT) * 100).toFixed(2);

// 写入更新后的状态
const newState = {
    used: newUsed,
    limit: DEFAULT_LIMIT,
    percentage: percentage,
    timestamp: new Date().toISOString()
};

fs.writeFileSync(contextFile, JSON.stringify(newState, null, 2));

console.log(`Context updated: ${percentage}%`);
