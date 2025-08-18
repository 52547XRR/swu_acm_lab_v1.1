# 比赛报名系统

## 系统概述

这是一个基于Next.js + Prisma + SQLite的比赛报名系统，具有以下特点：

- ✅ 轻量级：使用SQLite作为开发数据库，部署简单
- ✅ 功能完整：支持报名、数据验证、管理后台
- ✅ 可扩展：基于Prisma ORM，易于切换到其他数据库
- ✅ 现代化：使用Next.js 14 + React 18 + TypeScript

## 功能特性

### 1. 报名表单
- 学号验证（8-12位数字）
- 电话验证（支持手机号和座机号）
- 邮箱验证
- 防重复报名
- 实时表单验证
- 成功/错误提示

### 2. 数据管理
- 自动数据存储到SQLite数据库
- 管理后台查看所有报名数据
- 支持CSV数据导出
- 按时间排序显示

### 3. API接口
- POST `/api/contest-registration` - 提交报名
- GET `/api/contest-registration` - 获取报名列表

## 技术架构

```
前端 (Next.js + React) 
    ↓
API Routes (Next.js)
    ↓
Prisma ORM
    ↓
SQLite Database
```

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 初始化数据库
```bash
npx prisma generate
npx prisma db push
```

### 3. 启动开发服务器
```bash
npm run dev
```

### 4. 访问测试页面
- 报名测试：`http://localhost:3000/test-registration`
- 管理后台：`http://localhost:3000/admin/registrations`

## 使用方法

### 集成到比赛页面

在你的比赛页面中导入并使用报名组件：

```tsx
import RegistrationForm from '@/components/registration-form';

export default function ContestPage() {
  return (
    <div>
      {/* 其他比赛内容 */}
      
      {/* 在页面底部添加报名按钮 */}
      <div className="text-center py-8">
        <RegistrationForm />
      </div>
    </div>
  );
}
```

### 自定义样式

报名组件使用Tailwind CSS，你可以通过修改组件来调整样式：

```tsx
// 修改按钮样式
<button className="bg-red-600 text-white px-8 py-4 rounded-xl hover:bg-red-700">
  立即报名
</button>
```

## 数据库结构

```sql
CREATE TABLE contest_registrations (
  id TEXT PRIMARY KEY,
  studentId TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 部署说明

### 开发环境
- 使用SQLite数据库（`prisma/dev.db`）
- 数据存储在本地文件

### 生产环境
1. 修改 `prisma/schema.prisma`：
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. 设置环境变量：
```env
DATABASE_URL="postgresql://username:password@localhost:5432/database"
```

3. 运行数据库迁移：
```bash
npx prisma migrate deploy
```

## 扩展功能

### 1. 添加更多字段
在 `prisma/schema.prisma` 中添加新字段：

```prisma
model ContestRegistration {
  id        String   @id @default(cuid())
  studentId String
  phone     String
  email     String
  name      String   // 新增姓名字段
  major     String   // 新增专业字段
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### 2. 添加邮件通知
在报名成功后发送确认邮件：

```tsx
// 在 handleSubmit 中添加邮件发送逻辑
if (response.ok) {
  // 发送确认邮件
  await sendConfirmationEmail(formData.email);
  setMessage('报名成功！确认邮件已发送');
}
```

### 3. 添加状态管理
支持报名状态跟踪：

```prisma
model ContestRegistration {
  // ... 其他字段
  status    String   @default("pending") // pending, approved, rejected
  notes     String?  // 管理员备注
}
```

## 故障排除

### 常见问题

1. **数据库连接失败**
   - 检查 `prisma/schema.prisma` 配置
   - 确保数据库服务正在运行

2. **API接口404**
   - 检查文件路径是否正确
   - 确保Next.js服务器正在运行

3. **表单提交失败**
   - 检查浏览器控制台错误信息
   - 验证API接口是否正常工作

### 调试技巧

1. 使用Prisma Studio查看数据：
```bash
npx prisma studio
```

2. 检查API响应：
```bash
curl -X POST http://localhost:3000/api/contest-registration \
  -H "Content-Type: application/json" \
  -d '{"studentId":"12345678","phone":"13800138000","email":"test@example.com"}'
```

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 许可证

MIT License

---

如有问题，请查看项目Issues或联系开发团队。 