# PR-001：Phase 1 — 本地双人对弈原型

| 字段 | 内容 |
|------|------|
| 状态 | `done` |
| 范围 | 仅前端 + 共享逻辑，无网络 |
| 关联 | [PRD](../PRD.md) Phase 1 |

---

## ① 标题

新增 Phase 1 本地双人对弈：15×15 棋盘、轮流落子、胜负判定与再来一局。

---

## ② 功能描述

### 作用

提供可单机运行的五子棋最小可玩版本，用于验证规则、UI 与共享棋局逻辑，为后续联机（Phase 2）打基础。

### 使用方式

1. 打开游戏页面（React 版：`client/` 运行 `npm run dev`；或双击根目录 `play.html`）
2. 黑方先行，两名玩家在同一设备上**轮流点击棋盘**落子
3. 顶部显示当前执子方（黑/白）与已下手数
4. 任意方向五连即结束，弹窗显示胜负；满盘无五连为平局
5. 点击「再来一局」或「重新开始」清空棋盘

### 功能清单

| 功能 | 说明 |
|------|------|
| 15×15 棋盘 | 木纹风格网格 |
| 轮流落子 | 黑先白后，已有子不可重复落 |
| 胜负判定 | 横 / 竖 / 斜五连 |
| 平局 | 棋盘满且无五连 |
| 视觉反馈 | 最后一手标记、获胜连线高亮 |
| 对局结束 | 弹窗 + 禁止继续落子 |

---

## ③ 实现思路

### 技术选型

| 层级 | 选型 |
|------|------|
| 前端 | React 19 + TypeScript + Vite |
| 样式 | CSS（`Game.css`） |
| 共享逻辑 | `shared/types.ts` + `shared/gameLogic.ts` |
| 免构建备用 | 根目录 `play.html`（无 Node 时可双击打开） |

### 目录结构

```text
shared/          # 类型与纯函数棋局逻辑（Phase 2 服务端复用）
client/src/
  components/    # Board, StatusBar, GameOverModal
  hooks/         # useLocalGame
  pages/         # Game
play.html        # 独立 HTML 备用入口
```

### 核心逻辑

1. **状态**：`GameState` 含 `board`（0/1/2）、`currentTurn`、`status`、`winner`、`winningLine`、`moveCount`
2. **落子**：`placeStone(state, x, y)` 校验 → 写盘 → `checkWin` 四方向扫描 → 切换回合或结束
3. **UI**：`useLocalGame` 持有 state，`Board` 渲染 15×15 可点击格，`GameOverModal` 在 `status === 'finished'` 时展示

### 涉及文件

| 文件 | 职责 |
|------|------|
| `shared/types.ts` | 类型与常量 |
| `shared/gameLogic.ts` | 建盘、落子、胜负、平局 |
| `client/src/hooks/useLocalGame.ts` | React 状态封装 |
| `client/src/components/Board.tsx` | 棋盘渲染与点击 |
| `client/src/components/StatusBar.tsx` | 回合与操作栏 |
| `client/src/components/GameOverModal.tsx` | 结束弹窗 |
| `client/src/pages/Game.tsx` | 页面组装 |
| `client/src/pages/Game.css` | 棋盘与页面样式 |
| `play.html` | 无构建依赖的同等玩法 |

### 已知限制（留给 PR-002）

- 棋子渲染在**格子中心**，与真实五子棋「线交叉点落子」的视觉习惯不完全一致
- 无联机、无房间、无账号

---

## ④ 测试方式

### 环境

- **方式 A**：`cd client && npm install && npm run dev`，浏览器打开 `http://localhost:5173`
- **方式 B**：双击 `play.html`（无需 Node.js）

### 验收 checklist

- [ ] 页面加载后显示 15×15 空棋盘，提示黑方回合
- [ ] 点击空位出现黑子，再次点击出现白子，严格交替
- [ ] 已有棋子位置点击无效
- [ ] 横向五连 → 弹窗「黑方/白方获胜」，获胜五子高亮
- [ ] 纵向、主对角、副对角五连均可判胜
- [ ] 下满 225 手且无五连 → 弹窗「平局」
- [ ] 对局结束后棋盘不可再落子
- [ ] 「再来一局」「重新开始」后棋盘清空，黑方先手
- [ ] 最后一手棋子有红色描边标记

### 快速验胜用例

在棋盘中央同一行连续下 5 颗同色子，应立刻结束并高亮该五子。

---

## 变更记录

| 日期 | 说明 |
|------|------|
| 2026-06-27 | 初版实现并合并（Phase 1 完成） |
