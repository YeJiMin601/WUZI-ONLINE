# WUZI-ONLINE · 五子棋 Gomoku

在线联机五子棋项目。当前为 **Phase 1.1：本地双人对弈 + 交叉点落子**。

## 项目结构

```text
RADIO/
├── docs/PRD.md          # 产品需求文档
├── shared/              # 前后端共享类型与棋局逻辑
├── client/              # React 前端
└── server/              # 后端（Phase 2 实现）
```

## Phase 1 功能

- 15×15 标准棋盘（棋子落于线交叉点）
- 本地双人轮流落子（黑先白后）
- 横 / 竖 / 斜五连判胜
- 满盘平局
- 再来一局 / 重新开始

## 快速开始

**无需 Node.js**：双击根目录 `play.html` 即可游玩。

**React 开发版**：

```bash
cd client
npm install
npm run dev
```

浏览器打开终端显示的本地地址（通常是 `http://localhost:5173`）。

## 构建

```bash
cd client
npm run build
npm run preview
```

## 功能 PR 记录

每个功能变更对应一条 PR 文档，见 [docs/PR/](./docs/PR/README.md)。

| PR | 说明 | 状态 |
|----|------|------|
| [PR-001](./docs/PR/PR-001-phase1-local-game.md) | Phase 1 本地双人对弈 | done |
| [PR-002](./docs/PR/PR-002-phase1.1-intersection-placement.md) | Phase 1.1 交叉点落子 | done |

## 后续计划

详见 [docs/PRD.md](./docs/PRD.md)：

- **Phase 2**：房间 + WebSocket 后端
- **Phase 3**：联机闭环、断线重连
- **Phase 4**：部署与体验优化
