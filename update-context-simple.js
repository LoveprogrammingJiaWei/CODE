// update-context-simple.js - 简单版本：固定百分比用于演示
// 由于无法从外部获取实际 token 使用情况，这个脚本保持现有的状态

const fs = require('fs');
const path = require('path');

const contextFile = path.join(__dirname, '.claude', 'context-state.json');
const DEFAULT_LIMIT = 200000;

// 如果文件不存在，创建初始状态
if (!fs.existsSync(contextFile)) {
    const initialState = {
        used: 0,
        limit: DEFAULT_LIMIT,
        percentage: "0.00",
        timestamp: new Date().toISOString()
    };
    fs.writeFileSync(contextFile, JSON.stringify(initialState, null, 2));
    console.log('Context initialized: 0%');
} else {
    try {
        const context = JSON.parse(fs.readFileSync(contextFile, 'utf-8'));
        console.log(`Context: ${context.percentage || '0'}%`);
    } catch (e) {
        console.log('Context: error reading state');
    }
}
