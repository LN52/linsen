# 部署指南

## 部署到 Netlify 的详细步骤

### 第一步：准备 Supabase 数据库

1. **创建 Supabase 项目**
   - 访问 https://supabase.com
   - 注册/登录账号
   - 创建新项目（选择免费计划即可）

2. **创建数据表**
   - 在 Supabase 控制台，进入你的项目
   - 点击左侧菜单的 "SQL Editor"
   - 复制 `SUPABASE_SETUP.md` 中的 SQL 语句
   - 依次执行创建表的 SQL（注意顺序：先 categories 和 tags，再 notes，最后 note_tags）

3. **获取 API 密钥**
   - 在 Supabase 控制台，点击 "Settings" > "API"
   - 复制以下信息：
     - **Project URL** (例如: `https://xxxxx.supabase.co`)
     - **anon public key** (一个很长的字符串)

### 第二步：准备代码

1. **安装依赖**
   ```bash
   npm install
   ```

2. **配置环境变量（本地测试）**
   - 复制 `env.example` 文件为 `.env`
   - 填入你的 Supabase URL 和 Key
   ```bash
   # Windows PowerShell
   Copy-Item env.example .env
   
   # 或者手动创建 .env 文件，内容如下：
   VITE_SUPABASE_URL=你的项目URL
   VITE_SUPABASE_ANON_KEY=你的anon key
   ```

3. **本地测试**
   ```bash
   npm run dev
   ```
   - 访问 http://localhost:5173
   - 测试功能是否正常

### 第三步：部署到 Netlify

#### 方法一：通过 GitHub 部署（推荐）

1. **推送代码到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git push -u origin main
   ```

2. **在 Netlify 部署**
   - 访问 https://netlify.com
   - 注册/登录账号
   - 点击 "Add new site" > "Import an existing project"
   - 选择 GitHub，授权 Netlify 访问你的仓库
   - 选择你的仓库
   - 配置构建设置：
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - 点击 "Show advanced"，添加环境变量：
     - Key: `VITE_SUPABASE_URL`, Value: 你的 Supabase URL
     - Key: `VITE_SUPABASE_ANON_KEY`, Value: 你的 Supabase anon key
   - 点击 "Deploy site"

3. **等待部署完成**
   - Netlify 会自动构建和部署
   - 部署完成后会显示网站链接（例如: `https://xxxxx.netlify.app`）

#### 方法二：通过 Netlify CLI 部署

1. **安装 Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **登录 Netlify**
   ```bash
   netlify login
   ```

3. **初始化项目**
   ```bash
   netlify init
   ```
   - 选择 "Create & configure a new site"
   - 输入站点名称（或使用默认）
   - 构建命令：`npm run build`
   - 发布目录：`dist`

4. **设置环境变量**
   ```bash
   netlify env:set VITE_SUPABASE_URL "你的Supabase URL"
   netlify env:set VITE_SUPABASE_ANON_KEY "你的Supabase anon key"
   ```

5. **部署**
   ```bash
   netlify deploy --prod
   ```

### 第四步：验证部署

1. 访问 Netlify 提供的网站链接
2. 测试以下功能：
   - 创建分类和标签
   - 创建笔记
   - 编辑笔记
   - 删除笔记
   - 按分类筛选

### 常见问题

**Q: 部署后页面显示空白？**
- 检查环境变量是否正确设置
- 检查浏览器控制台是否有错误
- 确认 Supabase 数据表已正确创建

**Q: 无法连接 Supabase？**
- 检查 Supabase URL 和 Key 是否正确
- 检查 Supabase 项目是否正常运行
- 检查网络连接

**Q: 数据表不存在错误？**
- 确认已按照 `SUPABASE_SETUP.md` 创建所有数据表
- 检查表名是否正确（注意大小写）

**Q: 如何更新代码？**
- 推送新代码到 GitHub，Netlify 会自动重新部署
- 或使用 `netlify deploy --prod` 手动部署

## 提交作业

部署完成后，将 Netlify 提供的网站链接提交给老师即可。

例如：`https://your-site-name.netlify.app`

