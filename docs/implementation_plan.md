# Magic Potato — 全面 UI 重构 & 功能扩展方案 (v3)

## 目标

基于小红书 App 截图对齐首页 UI，构建完整的"魔法薯"产品功能体系，含 AI Chatbot "点点" 的引导交互。

核心用户旅程：
```
首页Feed → 点击帖子 → 帖子详情 → 悬浮入口 → 魔法薯首页
                                                  ↓
                                    ┌──────────────┴──────────────┐
                                    ↓ (首次/无档案)                ↓ (有档案)
                              引导进入"点点"              展示完整档案 + 功能
                                    ↓
                         AI 对话评估 MBTI/星座/八字
                                    ↓
                         一键生成 → 回到魔法薯首页
```

---

## 参考截图映射

| 截图文件 | 用途 |
|---------|------|
| `home_page_demo.png` | 首页 Feed 流 UI 对齐（深色主题） |
| `post_detail_1_demo.png` | 普通帖子详情页结构 |
| `post_detail_2_demo.png` | MBTI帖子详情 + 悬浮入口 |
| `mbit_demo.png` | "测一测" MBTI结果页参考 |
| **`ai_chat_demo.png`** | **"点点" AI Chatbot 页面参考** |
| `puzzle_card_demo.png` | "塔罗占卜"页面参考 |
| `星座解读_demo.png` | 星座信息展示参考 |
| `生辰截图_demo.png` | 八字信息展示参考 |

---

## User Review Required

> [!IMPORTANT]
> **新增"点点"页面**：这是一个 AI Chatbot 页面，首次用户会被引导到此页面。本阶段使用 Mock 对话（预设问答脚本），不接真实 AI 后端。

> [!IMPORTANT]
> **用户状态持久化**：用户的 MBTI、星座、八字信息将存储在 `localStorage` 中。首次进入魔法薯时检测为空 → 引导页 → 填写/通过点点生成 → 存储 → 刷新后保持。

> [!WARNING]
> **帖子封面全部用 CSS 文字帖**：不生成图片，所有帖子卡片使用 CSS 渲染标题文字 + 问题选项样式（如截图中"丛林探险"风格）。

---

## Proposed Changes

---

### Phase A：首页 Feed 深色主题 + Mock 数据

#### [MODIFY] [globals.css](file:///Users/dylan/Desktop/work/magic_potato/src/app/globals.css)
深色主题设计令牌重写。

#### [MODIFY] [XHSHome.tsx](file:///Users/dylan/Desktop/work/magic_potato/src/components/XHSHome.tsx)
对齐 `home_page_demo.png`：深色背景、新导航栏布局、新底栏文案。

#### [MODIFY] [PostCard.tsx](file:///Users/dylan/Desktop/work/magic_potato/src/components/PostCard.tsx)
重构为纯 CSS 文字帖卡片。支持不同背景色 + 标题文字 + 选项列表渲染。移除 `next/image` 依赖。

#### [MODIFY] [posts.ts](file:///Users/dylan/Desktop/work/magic_potato/src/data/posts.ts)
扩展数据模型 + 12-15 条 CSS 文字帖 Mock 数据。

```typescript
export interface Post {
  id: string;
  type: 'text' | 'quiz';           // text=纯文字, quiz=带选项的测试
  title: string;
  subtitle?: string;               // 副标题/描述
  textContent?: string;            // 正文内容
  options?: string[];              // 测试题选项
  bgColor: string;                 // 卡片背景色
  titleColor?: string;             // 标题文字色
  author: { name: string; avatar: string; };
  likes: number;
  comments?: number;
  isMagicPost: boolean;            // 命理/测试类 → 详情页显示悬浮入口
  tags?: string[];
  imageHeight: number;             // 瀑布流高度
}
```

---

### Phase B：帖子详情页 + 悬浮入口

#### [NEW] `src/app/post/[id]/page.tsx` + CSS module
帖子详情页，对齐 `post_detail_2_demo.png`：
- ← 作者头像 + 名字 + 关注按钮 + 分享
- 帖子内容区（全宽文字/图卡展示）
- 标题 + 正文 + #标签
- 底部栏：评论输入 + ❤️ + ⭐ + 💬

#### [NEW] `src/components/FloatingMagicButton.tsx` + CSS module
悬浮魔法薯入口按钮。仅 `isMagicPost` 详情页显示。紫色渐变 + 发光动画 + 点击到 `/magic-potato`。

#### [NEW] `src/components/DetailHeader.tsx`
详情页顶部导航组件。

#### [NEW] `src/components/InteractionBar.tsx`
详情页底部交互栏组件。

---

### Phase C：魔法薯首页 + 点点 + 功能子页

#### 用户状态管理

#### [NEW] `src/context/UserProfileContext.tsx`
React Context + localStorage 管理用户档案：

```typescript
interface UserProfile {
  mbtiType: string | null;         // e.g. "INTP"
  mbtiName: string | null;         // e.g. "建筑师"
  zodiac: string | null;           // e.g. "水瓶座"
  zodiacElement: string | null;    // e.g. "风象"
  birthChart: string | null;       // e.g. "木火相生"
  birthElement: string | null;     // e.g. "木"
  createdAt: string | null;
}

// 首次进入: 所有字段 null → 激活引导流程
// 点点生成/手动填写后: 字段填充 → 显示完整档案
```

---

#### 魔法薯首页

#### [NEW] `src/app/magic-potato/page.tsx` + `MagicPotato.module.css`

首页有**两种状态**：

**状态 A — 空档案（首次进入）**：
```
┌──────────────────────────────┐
│  ←              魔法薯        │
├──────────────────────────────┤
│                              │
│        🥔 通用薯形象           │  灰色/半透明占位角色
│      "还没有认识你呢~"         │
│                              │
├──────────────────────────────┤
│  ┌────────┬────────┬───────┐ │  三栏均显示"未知"
│  │ 🧠 MBTI │ ♒ 星座  │ 🏮 八字│ │
│  │   ???   │  ???   │  ???  │ │
│  └────────┴────────┴───────┘ │
├──────────────────────────────┤
│                              │
│    ┌────────────────────┐    │  引导区域
│    │  🌟 让点点来认识你吧  │    │  大按钮，跳转到点点页
│    │    开始AI对话 →      │    │
│    └────────────────────┘    │
│                              │
│    或者 [手动填写档案]         │  次要入口
│                              │
├──────────────────────────────┤
│    （功能区和签筒仍然可用）     │  功能卡片 + 签筒正常显示
└──────────────────────────────┘
```

**状态 B — 有档案**：
```
┌──────────────────────────────┐
│  ←              魔法薯    ⚙️  │
├──────────────────────────────┤
│     🧙‍♂️ MBTI对应的魔法薯角色   │  ← 按类型显示不同角色图
│    "INTP · 冷静的猫头鹰"      │
├──────────────────────────────┤
│  ┌────────┬────────┬───────┐ │
│  │ 🧠 INTP │ ♒ 水瓶座│ 🏮 木火 │ │  真实数据
│  └────────┴────────┴───────┘ │
├──────────────────────────────┤
│  ┌──────┐ ┌──────┐          │  2×2 功能网格
│  │每日运势│ │今日一问│          │
│  ├──────┤ ├──────┤          │
│  │塔罗占卜│ │测一测  │          │
│  └──────┘ └──────┘          │
├──────────────────────────────┤
│      🏮 摇签筒                │  签筒交互
│     [摇一摇抽签]              │
└──────────────────────────────┘
```

---

#### 点点 AI Chatbot 页面

#### [NEW] `src/app/magic-potato/diandian/page.tsx` + CSS module

对齐 `ai_chat_demo.png` 视觉风格。

**页面结构**：
```
┌──────────────────────────────┐
│  ×          🟢 点点       ···│  Header
├──────────────────────────────┤
│                              │
│      3月28日 18:00            │  时间戳
│                              │
│  ┌─────────────────┐         │
│  │ Hi，我是点点 🥔    │         │  点点欢迎语（左侧气泡）
│  │ 你的魔法薯AI助手。│         │
│  └─────────────────┘         │
│                              │
│  ┌─────────────────┐         │
│  │ 我可以帮你了解:    │         │  功能介绍气泡
│  │ · 你的MBTI人格    │         │
│  │ · 你的星座特质    │         │
│  │ · 你的生辰八字    │         │
│  └─────────────────┘         │
│                              │
│  ┌───────────────┐           │  快捷按钮（可选问题）
│  │ 测我的MBTI      │ ←────────│  点击自动发送该消息
│  ├───────────────┤           │
│  │ 查我的星座       │           │
│  ├───────────────┤           │
│  │ 算我的八字       │           │
│  └───────────────┘           │
│                              │
│         ┌──────────────┐     │
│         │ 测我的MBTI    │     │  用户消息（右侧气泡）
│         └──────────────┘     │
│                              │
│  ┌─────────────────┐         │  点点回复
│  │ 好的！请回答以下  │         │
│  │ 几个问题...      │         │
│  │ 你更喜欢:        │         │
│  │ A. 独处思考       │         │
│  │ B. 和朋友聊天     │         │
│  └─────────────────┘         │
│                              │
│  ... （多轮对话Mock）  ...    │
│                              │
│  ┌─────────────────┐         │
│  │ 你的MBTI是 INTP！ │         │  结果消息
│  │ 冷静的猫头鹰 🦉   │         │
│  │                  │         │
│  │ [✨ 生成到魔法薯]  │ ←──────│  一键生成按钮
│  └─────────────────┘         │
│                              │
├──────────────────────────────┤
│  ⌨️  说点什么...        📷    │  输入栏
└──────────────────────────────┘
```

**Mock 对话脚本系统**：
```typescript
// 三套预设对话脚本
const scripts = {
  mbti: [
    { role: 'bot', text: '好的！我来帮你测MBTI...' },
    { role: 'bot', text: '请回答：你更喜欢 A.独处思考 B.和朋友聊天？' },
    // ... 3-5个简化问题
    { role: 'bot', text: '根据分析，你的MBTI是 INTP！', result: { mbtiType: 'INTP', mbtiName: '建筑师' } },
  ],
  zodiac: [...],   // 询问生日 → 返回星座
  birthChart: [...], // 询问出生年月日时 → 返回八字
};
```

**核心功能**：
- 点击快捷按钮 → 自动发送消息 → 逐条播放 Mock 回复（打字机效果）
- 结果消息中包含「✨ 生成到魔法薯」按钮
- 点击按钮 → 写入 `UserProfileContext` → 跳转回 `/magic-potato`
- 返回后魔法薯首页自动切换到"有档案"状态

---

#### 功能子页面（4个）

#### [NEW] `src/app/magic-potato/fortune/page.tsx`
**每日运势** — 运势星级 + 宜/忌列表 + 今日赠语

#### [NEW] `src/app/magic-potato/daily-question/page.tsx`
**今日一问** — 随机问题展示 + 简化对话交互

#### [NEW] `src/app/magic-potato/tarot/page.tsx`
**塔罗占卜** — 参考 `puzzle_card_demo.png`，3张牌翻转动效 + 牌义

#### [NEW] `src/app/magic-potato/test/page.tsx`
**测一测** — 信息流形式的测试帖列表

---

### MBTI 角色图片生成计划

需生成 ** 1 张**魔法薯角色图片作为示意，可以参考 `src/app/magic-potato/public/character_demo.jpg` 这个图片文件

> AI生成，存储到 `public/characters/` 目录。

---

### 完整路由结构

```
/                                    → 首页Feed（深色XHS风格）
/post/[id]                           → 帖子详情页
/magic-potato                        → 魔法薯首页（空/有档案两态）
/magic-potato/diandian               → 点点AI Chatbot
/magic-potato/fortune                → 每日运势
/magic-potato/daily-question         → 今日一问
/magic-potato/tarot                  → 塔罗占卜
/magic-potato/test                   → 测一测
```

---

### 新增数据文件

| 文件 | 内容 |
|------|------|
| `src/data/fortune.ts` | 签文50+条 + 宜忌数据 |
| `src/data/tarot.ts` | 22张大阿卡纳牌数据 |
| `src/data/profile.ts` | MBTI类型描述 + 星座数据 + 八字数据 |
| `src/data/questions.ts` | 今日一问题库30+ |
| `src/data/chatScripts.ts` | 点点Mock对话脚本（MBTI/星座/八字） |

---

## Verification Plan

### 分阶段实施

| 阶段 | 内容 | 关键验证点 |
|------|------|----------|
| **A** | 深色主题 + Feed UI + CSS文字帖 | 截图对比 `home_page_demo.png` |
| **B** | 帖子详情页 + 悬浮入口 | 对比 `post_detail_2_demo.png` |
| **C1** | 用户状态管理 + 魔法薯首页(两态) | 空档案引导 → 点点 → 生成 → 有档案 |
| **C2** | 点点Chatbot页面 | 对比 `ai_chat_demo.png`，对话流完整 |
| **C3** | 16个MBTI角色图片生成 | 角色出现在魔法薯首页 |
| **C4** | 4个功能子页 + 摇签筒 | 各子页面可正常交互 |

### 全流程测试
首页 → 帖子 → 详情 → 悬浮入口 → 魔法薯(空) → 点点 → AI评估 → 一键生成 → 魔法薯(有档案) → 功能页 → 返回
