# Supabase 数据库设置指南

## 数据表设计

本项目需要创建以下 4 张数据表（满足至少 3 张表的要求）：

### 1. categories（分类表）

用于存储笔记的分类信息。

```sql
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**字段说明：**
- `id`: 主键，UUID 类型
- `name`: 分类名称，唯一
- `created_at`: 创建时间

### 2. tags（标签表）

用于存储标签信息。

```sql
CREATE TABLE tags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**字段说明：**
- `id`: 主键，UUID 类型
- `name`: 标签名称，唯一
- `created_at`: 创建时间

### 3. notes（笔记表）

用于存储笔记的主要内容。

```sql
CREATE TABLE notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**字段说明：**
- `id`: 主键，UUID 类型
- `title`: 笔记标题
- `content`: 笔记内容
- `category_id`: 分类ID，外键关联 categories 表
- `created_at`: 创建时间
- `updated_at`: 更新时间

### 4. note_tags（笔记标签关联表）

用于建立笔记和标签的多对多关系。

```sql
CREATE TABLE note_tags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  note_id UUID NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(note_id, tag_id)
);
```

**字段说明：**
- `id`: 主键，UUID 类型
- `note_id`: 笔记ID，外键关联 notes 表
- `tag_id`: 标签ID，外键关联 tags 表
- `created_at`: 创建时间
- `UNIQUE(note_id, tag_id)`: 确保同一笔记不会重复添加相同标签

## 在 Supabase 中创建表

### 方法一：使用 SQL Editor

1. 登录 Supabase 控制台
2. 进入你的项目
3. 点击左侧菜单的 "SQL Editor"
4. 将上面的 SQL 语句依次执行（先创建 categories 和 tags，再创建 notes，最后创建 note_tags）

### 方法二：使用 Table Editor

1. 登录 Supabase 控制台
2. 进入你的项目
3. 点击左侧菜单的 "Table Editor"
4. 点击 "New Table" 创建新表
5. 按照上面的字段定义逐个创建表和字段

## 设置 Row Level Security (RLS)

为了简化演示，本项目暂时不使用 RLS。如果需要启用，可以在 Supabase 控制台的 "Authentication" > "Policies" 中设置。

## 获取 API 密钥

1. 在 Supabase 控制台，进入你的项目
2. 点击左侧菜单的 "Settings" > "API"
3. 复制以下信息：
   - **Project URL**: 用于 `VITE_SUPABASE_URL`
   - **anon public key**: 用于 `VITE_SUPABASE_ANON_KEY`

## 环境变量配置

在项目根目录创建 `.env` 文件（或 `.env.local`），添加：

```
VITE_SUPABASE_URL=你的项目URL
VITE_SUPABASE_ANON_KEY=你的anon key
```

**注意：** 不要将 `.env` 文件提交到 Git 仓库！

