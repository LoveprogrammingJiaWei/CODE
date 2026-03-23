# Skill Platform 项目更新日志

本文档总结了本项目从初始化到目前为止的所有核心修改与功能实现。

## 1. 核心架构与依赖
- **技术栈**：React 18 + TypeScript + Vite + Tailwind CSS。
- **路由管理**：引入 `react-router-dom` 实现前端路由（`/`, `/marketplace`, `/dashboard`），并添加 `ProtectedRoute` 实现控制台的路由鉴权。
- **状态管理**：引入 `zustand` 创建全局 Store (`useStore.ts`)，管理用户登录状态 (`user`) 和全局弹窗状态 (`authModal`)。
- **动画库**：引入 `motion` (Framer Motion) 处理页面滚动进入等高级动画。

## 2. 全局组件与服务
- **AuthModal (登录/注册弹窗)**：实现完整的 UI 界面，支持登录与注册模式切换，集成到全局状态中随处调用。
- **Logo & 基础组件**：提取可复用的 `Logo`、`SkillCard`、`StatCard` 等组件。
- **Mock API (`src/services/api.ts`)**：构建了模拟后端数据的接口，包含技能列表、分类、控制台统计、项目进度和近期动态，为前端提供真实的数据结构支撑。

## 3. 页面级功能实现

### 3.1 首页 (Landing Page)
- **内容丰富**：新增了“功能特性 (Features)”、“运作方式 (How it works)”和“用户评价 (Testimonials)”区块。
- **打字机动画**：自定义 `useTypewriter` Hook，在 Hero 区域实现了“自由职业者/顶尖设计师...”等词汇的循环输入、停顿与删除动画。
- **视差与滚动动画**：封装 `FadeIn` 组件，使页面向下滚动时，各个区块内容平滑淡入并向上浮动，提升视觉高级感。

### 3.2 技能市场 (Marketplace)
- **多维筛选系统**：
  - **分类筛选**：左侧边栏点击不同分类，右侧列表实时过滤。
  - **价格区间**：复选框支持多选价格区间（如 0-100, 100-500 等）。
  - **模糊搜索**：顶部搜索框支持对标题、作者、标签的实时模糊匹配。
- **动态排序**：实现“最新发布”、“最高评价”、“热门推荐”的真实排序逻辑，且选中时按钮有动态的蓝色高光与阴影反馈。
- **空状态 (Empty State)**：当筛选无结果时，展示友好的缺省提示界面。
- **卡片微交互**：`SkillCard` 右上角的收藏（心形）按钮添加了点击变红、图标填充 (`FILL 1`) 及缩放的微交互效果。

### 3.3 控制台 (Dashboard)
- **多视图切换**：实现左侧菜单控制右侧主内容区域的切换（目前实现了“总览 Overview”、“我的项目 Projects”、“消息 Messages”、“收益 Earnings”和“设置 Settings”面板）。
- **侧边栏导航优化**：
  - 增加未读消息/待办事项的红色徽标 (Badge)。
  - 鼠标悬浮时菜单项整体右移 (`translate-x-1`)，图标放大并填充实心。
- **顶部 CTA 按钮特效**：右上角“发布新技能”按钮增加了流光扫过 (Shimmer) 特效、Hover 时图标顺时针旋转 90 度以及整体悬浮上浮效果。
- **新增页面与视图**：
  - **发布新技能 (CreateSkill)**：新增独立的发布技能页面，包含表单验证、加载状态和提交动画。
  - **我的项目 (Projects)**：在控制台新增项目列表视图，展示项目进度条、状态标签和客户信息。
  - **消息中心 (Messages)**：重构了消息界面，抽离为独立的 `MessagesView` 组件。实现了真实的对话切换逻辑、未读消息红点清除、聊天记录自动滚动到底部，以及发送新消息的功能。界面采用现代化的聊天气泡设计，并支持回车发送、Shift+回车换行。
  - **收益统计 (Earnings)**：在控制台新增收益数据看板，包含可提现余额、预计收入、总收入统计卡片以及近期的交易记录表格。
- **头部导航动画**：“浏览市场”链接增加了 Hover 时的图标旋转 (`rotate-12`)、文字变色和整体上浮 (`-translate-y-0.5`) 的微交互动画。

## 4. UI/UX 设计规范
- **统一设计语言**：使用 Tailwind CSS 统一样式，提取了 `primary` 等品牌色 CSS 变量。
- **图标系统**：全面采用 Google Material Symbols，通过 `font-variation-settings` 灵活控制图标的粗细和填充状态。
- **响应式设计**：所有页面均适配移动端与桌面端（如侧边栏在移动端折叠，网格布局自适应列数）。

## 5. 后端与数据库集成 (2026-03-23)

### 5.1 前端 API 服务重构
- **移除模拟数据**：将 `src/services/api.ts` 中的硬编码模拟数据替换为真实 HTTP 请求。
- **API 客户端封装**：添加 `apiFetch` 通用函数，统一处理认证 header（从 localStorage 获取 token）和错误处理。
- **新增 API 函数**：
  - `fetchSkills(category?, search?, sort?)` - 支持分类、搜索、排序参数
  - `createSkill(data)` - 创建新技能
  - `fetchSkillById(id)` - 获取技能详情
  - `fetchCategories()` - 获取分类列表
  - `fetchDashboardStats()` - 获取控制台统计
  - `fetchProjects()` - 获取项目列表
  - `fetchActivities()` - 获取用户动态

### 5.2 创建技能功能
- **表单状态管理**：在 `src/pages/CreateSkill.tsx` 中添加 `formData` 状态和 `handleChange` 处理器。
- **真实 API 调用**：修改 `handleSubmit` 为异步函数，调用 `createSkill` API。
- **错误处理**：添加错误提示 UI，显示 API 返回的错误信息。
- **表单绑定**：所有输入框绑定到 formData 状态，支持受控组件模式。

### 5.3 市场页面优化
- **筛选参数传递**：更新 `Marketplace.tsx` 的 `useEffect`，将分类、搜索词、排序参数传递给 API。
- **依赖优化**：添加正确的依赖数组 `[activeCategory, activeSort]`，避免不必要的 API 调用。

### 5.4 后端路由修复
- **Skills 路由 (`server/routes/skills.ts`)**：
  - 修复字段映射：`reviews` → `review_count`（与数据库 schema 保持一致）
  - 修复 POST 请求：添加 `description` 字段插入，`author_id` 替代 `user_id`
  - 修复响应数据：返回正确的 `review_count` 字段
- **Categories 路由 (`server/routes/categories.ts`)**：
  - 修复排序字段：`sort_order` → `created_at`（数据库中不存在 sort_order）

### 5.5 Supabase 客户端配置
- **环境变量回退**：在 `server/supabaseAdmin.ts` 中添加回退逻辑，同时支持 `SUPABASE_` 和 `VITE_SUPABASE_` 前缀。
- **服务器端配置**：添加服务器端专用的 `SUPABASE_URL` 和 `SUPABASE_ANON_KEY` 环境变量。

### 5.6 环境变量配置
- **新增变量**：
  - `VITE_API_URL` - 前端 API 地址（默认 `http://localhost:3001/api`）
  - `SUPABASE_URL` - 服务器端 Supabase URL
  - `SUPABASE_ANON_KEY` - 服务器端 Supabase 匿名密钥

### 5.7 数据库 Schema
数据库表结构已完整定义在 `supabase/schema.sql`：
- `profiles` - 用户档案
- `categories` - 技能分类
- `skills` - 技能列表（含 `description`、`review_count` 字段）
- `reviews` - 用户评价
- `saved_skills` - 收藏记录
- `messages` - 消息记录
- `projects` - 项目记录
- `activities` - 用户动态
- `transactions` - 交易记录
