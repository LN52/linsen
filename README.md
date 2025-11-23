# 学习笔记平台

一个基于 React + Supabase + Netlify 的现代化学习笔记管理平台。

## 功能特性

- 📝 **笔记管理**：创建、编辑、删除笔记
- 📂 **分类系统**：为笔记添加分类，方便组织管理
- 🏷️ **标签系统**：使用标签标记笔记，支持多标签
- 🔍 **筛选功能**：按分类筛选笔记
- 📱 **响应式设计**：支持桌面和移动设备

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **路由**: React Router
- **后端服务**: Supabase (PostgreSQL + REST API)
- **部署平台**: Netlify

## 项目结构

```
study-notes-platform/
├── src/
│   ├── components/        # 公共组件
│   │   ├── Layout.jsx     # 布局组件
│   │   └── Layout.css
│   ├── pages/             # 页面组件
│   │   ├── Home.jsx       # 首页（笔记列表）
│   │   ├── NoteDetail.jsx # 笔记详情页
│   │   ├── CreateNote.jsx # 创建笔记页
│   │   └── Categories.jsx # 分类管理页
│   ├── lib/
│   │   └── supabase.js    # Supabase 客户端配置
│   ├── App.jsx            # 主应用组件
│   ├── main.jsx           # 入口文件
│   └── index.css          # 全局样式
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 页面说明

本项目包含 4 个独立页面（满足至少 3 个页面的要求）：

1. **首页（笔记列表）** (`/`)
   - 显示所有笔记
   - 按分类筛选
   - 支持删除笔记

2. **笔记详情页** (`/note/:id`)
   - 查看笔记详情
   - 编辑笔记
   - 删除笔记

3. **创建笔记页** (`/create`)
   - 创建新笔记
   - 选择分类
   - 添加标签

4. **分类管理页** (`/categories`)
   - 管理分类
   - 管理标签

## 数据表设计

本项目在 Supabase 中创建了 4 张数据表（满足至少 3 张表的要求）：

1. **categories** - 分类表
2. **tags** - 标签表
3. **notes** - 笔记表
4. **note_tags** - 笔记标签关联表（多对多关系）

详细的数据表设计请参考 `SUPABASE_SETUP.md` 文件。

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 Supabase

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 按照 `SUPABASE_SETUP.md` 中的说明创建数据表
3. 获取项目的 URL 和 API Key
4. 创建 `.env` 文件，添加：

```
VITE_SUPABASE_URL=你的项目URL
VITE_SUPABASE_ANON_KEY=你的anon key
```

### 3. 运行开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 4. 构建生产版本

```bash
npm run build
```

## 部署到 Netlify

### 方法一：通过 Netlify 网站部署

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 登录 [Netlify](https://netlify.com)
3. 点击 "New site from Git"
4. 选择你的代码仓库
5. 配置构建设置：
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. 在 "Environment variables" 中添加：
   - `VITE_SUPABASE_URL`: 你的 Supabase 项目 URL
   - `VITE_SUPABASE_ANON_KEY`: 你的 Supabase anon key
7. 点击 "Deploy site"

### 方法二：通过 Netlify CLI 部署

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 初始化项目
netlify init

# 部署
netlify deploy --prod
```

## 环境变量

在 Netlify 部署时，需要在 Netlify 控制台的 "Site settings" > "Environment variables" 中添加：

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 注意事项

1. 确保 Supabase 项目已正确配置数据表
2. 确保环境变量已正确设置
3. 首次使用前，建议先在分类管理页面创建一些分类和标签

## 许可证

MIT

