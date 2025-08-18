# SWU ACM Lab Website v1.1

西南大学ACM实验室官方网站

## 技术栈

- **前端框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **数据库**: SQLite + Prisma ORM
- **开发工具**: ESLint, PostCSS

## 快速开始

### 安装依赖

```bash
npm install
```

### 环境配置

复制 `.env.example` 为 `.env.local` 并配置环境变量：

```bash
cp .env.example .env.local
```

### 数据库设置

```bash
# 生成 Prisma 客户端
npm run db:generate

# 推送数据库模式
npm run db:push
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 项目结构

```
├── src/
│   └── app/                 # Next.js App Router
│       ├── layout.tsx       # 根布局
│       ├── page.tsx         # 首页
│       └── globals.css      # 全局样式
├── prisma/
│   ├── schema.prisma        # 数据库模式
│   └── dev.db              # SQLite 数据库
├── public/                  # 静态资源
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 开发脚本

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run start` - 启动生产服务器
- `npm run lint` - 代码检查
- `npm run db:generate` - 生成 Prisma 客户端
- `npm run db:push` - 推送数据库模式
- `npm run db:studio` - 打开 Prisma Studio

## 贡献

欢迎提交 Issue 和 Pull Request！
