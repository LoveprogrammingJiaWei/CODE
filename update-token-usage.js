// update-token-usage.js - 估算并更新 token 使用量
// 被 PostToolUse hook 调用，根据工具输入估算 token 消耗

const fs = require('fs');
const path = require('path');

const contextFile = path.join(__dirname, '.claude', 'context-state.json');
const DEFAULT_LIMIT = 200000;

// 读取 stdin 输入
let input = {};
try {
    const stdin = fs.readFileSync(0, 'utf-8');
    if (stdin.trim()) {
        input = JSON.parse(stdin);
    }
} catch (e) {
    // 忽略解析错误
}

// 估算 token 使用量的函数
function estimateTokens(text) {
    // 简单估算：每 4 个字符约 1 个 token（英文）
    // 中文每 1-2 个字符约 1 个 token
    if (!text) return 0;

    const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
    const otherChars = text.length - chineseChars;

    // 中文约 1.5 字符/token，英文约 4 字符/token
    return Math.round(chineseChars / 1.5 + otherChars / 4);
}

// 根据工具类型估算 token
function estimateToolUsage(toolName, toolInput) {
    let tokens = 0;

    const inputStr = JSON.stringify(toolInput || '');
    tokens += estimateTokens(inputStr);

    // 不同工具的额外开销估算
    switch (toolName) {
        case 'Bash':
            tokens += 50; // 命令执行开销
            break;
        case 'Read':
            tokens += 30;
            break;
        case 'Write':
        case 'Edit':
            tokens += 100;
            break;
        case 'Grep':
        case 'Glob':
            tokens += 40;
            break;
        case 'Agent':
            tokens += 500; // 子代理调用开销较大
            break;
        default:
            tokens += 20;
    }

    return tokens;
}

// 读取当前状态
let currentUsed = 0;
if (fs.existsSync(contextFile)) {
    try {
        const context = JSON.parse(fs.readFileSync(contextFile, 'utf-8'));
        currentUsed = context.used || 0;
    } catch (e) {
        // 忽略
    }
}

// 获取工具使用信息并估算
let newTokens = 0;
if (input.tool_name && input.tool_input) {
    newTokens = estimateToolUsage(input.tool_name, input.tool_input);
}

// 如果是响应结果，也估算回复 token
if (input.tool_result) {
    const resultStr = JSON.stringify(input.tool_result);
    newTokens += estimateTokens(resultStr);
}

// 更新状态
const totalUsed = currentUsed + newTokens;
const percentage = ((totalUsed / DEFAULT_LIMIT) * 100).toFixed(2);

const newState = {
    used: totalUsed,
    limit: DEFAULT_LIMIT,
    percentage: percentage,
    lastToolName: input.tool_name || 'unknown',
    estimatedTokens: newTokens,
    timestamp: new Date().toISOString()
};

fs.writeFileSync(contextFile, JSON.stringify(newState, null, 2));

// 输出到 stdout（显示在 transcript 中）
console.log(`Token usage updated: +${newTokens} -> ${totalUsed} (${percentage}%)`);
