# Design Studio

AI 驱动的设计双向转换工具 — 图片 ↔ 文字描述 ↔ HTML/CSS 代码，支持在每个环节人工编辑。

## 工作流

```
图片 ──[AI 视觉分析]──→ 文字描述 ──[用户编辑]──→ 文字描述
                            │                        │
                            │                        ↓
                            │              [AI 代码生成] → HTML/CSS 代码
                            │                                  │
                            │                        [用户编辑代码]
                            │                                  │
                            ←─── [截图 + AI 视觉逆向] ←────────
```

1. **上传图片** → AI 视觉模型分析 → 生成 UI 设计文字描述
2. **编辑描述** → 人工修改描述内容
3. **描述 → 代码** → AI 根据描述生成完整的 HTML/CSS
4. **编辑代码** → 实时预览渲染效果
5. **逆向分析** → 渲染截图 → AI 分析 → 回到文字描述（形成闭环）

## 特性

- **双向转换**：图片 ↔ 文字 ↔ 代码，任意方向流转
- **可视化编辑**：文字描述和代码均可人工修改
- **实时预览**：HTML/CSS 代码改动即时渲染
- **多 API 兼容**：支持任意 OpenAI 兼容接口（千问、OpenAI、Ollama 等）
- **隐私优先**：API Key 仅在浏览器本地存储，不上传到服务端
- **暗色主题**：护眼的深色界面

## 技术栈

| 层 | 技术 |
|---|---|
| 前端 | React 18 + TypeScript + Vite + Tailwind CSS + Zustand |
| 后端代理 | Express (Node.js) |
| AI | 任意 OpenAI 兼容 API（视觉模型 + 文本模型） |
| 截图 | html2canvas |

## 快速开始

### 1. 安装依赖

```bash
# 服务端
cd server
npm install

# 客户端
cd ../client
npm install
```

### 2. 启动服务

```bash
# 终端 1 - 启动后端代理（端口 3001）
cd server
npm run dev

# 终端 2 - 启动前端开发服务器（端口 5173）
cd client
npm run dev
```

### 3. 配置 API

打开浏览器访问 `http://localhost:5173`，点击右上角 **⚙ API设置**：

- 填入你的 API Base URL 和 Key
- 选择视觉模型和文本模型
- 配置自动保存到浏览器本地存储

#### 常用 API 配置

| 服务商 | Base URL |
|---|---|
| 阿里云 DashScope | `https://dashscope.aliyuncs.com/compatible-mode/v1` |
| OpenAI | `https://api.openai.com/v1` |
| Ollama (本地) | `http://localhost:11434/v1` |

### 4. 使用

1. 上传一张 UI 截图或设计稿
2. 点击 **→ 分析→文字**，AI 生成设计描述
3. 编辑描述，点击 **→ 文字→代码**，AI 生成 HTML/CSS
4. 切换左侧面板到"预览"查看渲染效果
5. 点击 **← 代码→文字** 进行逆向分析

## 项目结构

```
design-studio/
├── client/                     # React 前端
│   └── src/
│       ├── components/
│       │   ├── ImagePanel.tsx      # 图片展示/上传/预览
│       │   ├── TextEditor.tsx      # 文字描述编辑器
│       │   ├── CodeEditor.tsx      # HTML/CSS 代码编辑器
│       │   ├── PipelineBar.tsx     # 流水线操作栏
│       │   └── ApiSettings.tsx     # API 配置面板
│       ├── stores/
│       │   ├── pipelineStore.ts    # 流水线状态
│       │   └── apiSettingsStore.ts # API 配置（localStorage 持久化）
│       ├── services/api.ts         # API 调用
│       └── types/index.ts
├── server/                     # Express 后端代理
│   └── src/
│       ├── routes/
│       │   ├── vision.ts           # 图片 → 文字
│       │   ├── generate-code.ts    # 文字 → 代码
│       │   └── reverse.ts          # 代码 → 文字
│       └── services/qianwen.ts     # AI API 封装
└── README.md
```

## License

MIT