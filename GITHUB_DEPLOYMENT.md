# 🌐 GitHub部署指南

## 🎯 部署目标

将ACM实验室官网部署到GitHub，让甲方可以通过网络直接访问所有页面，无需本地部署。

## 📋 部署前准备

### 必需工具
- **Git**: 版本控制工具
- **GitHub账号**: 用于创建仓库
- **Node.js**: 用于构建项目

### 系统要求
- 稳定的网络连接
- 足够的GitHub存储空间

## 🚀 部署步骤

### 1. 创建GitHub仓库

1. 访问 [GitHub.com](https://github.com) 并登录
2. 点击右上角 "+" 号，选择 "New repository"
3. 填写仓库信息：
   ```
   Repository name: acm-website
   Description: ACM实验室官网 - 现代化算法竞赛实验室网站
   Visibility: Public 或 Private
   ✓ Add a README file
   ```
4. 点击 "Create repository"

### 2. 本地Git设置

```bash
# 初始化Git仓库（如果还没有）
git init

# 添加所有文件
git add .

# 提交代码
git commit -m "Initial commit: ACM实验室官网 v1.0.0"

# 添加远程仓库（替换为你的实际URL）
git remote add origin https://github.com/你的用户名/acm-website.git

# 推送代码到GitHub
git push -u origin master
```

### 3. 部署选项

#### 选项A: GitHub Pages（基础部署）
1. 在仓库页面点击 "Settings"
2. 左侧菜单找到 "Pages"
3. Source 选择 "Deploy from a branch"
4. Branch 选择 "main" 或 "master"
5. Folder 选择 "/ (root)"
6. 点击 "Save"

**注意**: GitHub Pages对Next.js支持有限，可能无法完全正常工作。

#### 选项B: Vercel部署（推荐）
1. 访问 [Vercel.com](https://vercel.com)
2. 使用GitHub账号登录
3. 点击 "New Project"
4. 选择你的 `acm-website` 仓库
5. 保持默认设置，点击 "Deploy"
6. 等待部署完成

**优势**: 
- ✅ 完全支持Next.js
- ✅ 自动部署和更新
- ✅ 全球CDN加速
- ✅ 免费使用

#### 选项C: Netlify部署
1. 访问 [Netlify.com](https://netlify.com)
2. 使用GitHub账号登录
3. 点击 "New site from Git"
4. 选择你的GitHub仓库
5. 构建命令: `npm run build`
6. 发布目录: `.next`
7. 点击 "Deploy site"

## 🔧 部署后配置

### 环境变量设置
如果项目需要环境变量，在部署平台设置：
```
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://你的域名.com
```

### 自定义域名（可选）
1. 在部署平台设置自定义域名
2. 配置DNS记录
3. 启用HTTPS

## 📱 访问测试

部署完成后，测试以下功能：

### 基础功能
- [ ] 首页正常显示
- [ ] 所有导航链接工作正常
- [ ] 响应式设计正常
- [ ] 动态背景效果流畅

### 页面访问
- [ ] 首页 (`/`)
- [ ] 学习中心 (`/learning`)
- [ ] 训练营 (`/training`)
- [ ] 比赛信息 (`/contests`)
- [ ] 团队成员 (`/members`)
- [ ] 动态公告 (`/announcements`)

## 🛠️ 故障排除

### 常见问题

#### 1. 构建失败
**错误**: Build failed
**解决**: 检查package.json中的构建脚本和依赖

#### 2. 页面404错误
**错误**: Page not found
**解决**: 确保Next.js路由配置正确

#### 3. 样式丢失
**错误**: CSS not loading
**解决**: 检查Tailwind CSS配置和构建输出

### 调试方法
1. 查看部署日志
2. 检查浏览器控制台错误
3. 验证文件路径和配置

## 📤 交付给甲方

### 交付内容
1. **网站访问链接**: 部署完成后的URL
2. **功能说明文档**: 各页面功能介绍
3. **使用指南**: 如何浏览和使用网站

### 访问方式
- **主链接**: https://你的域名.vercel.app
- **备用链接**: https://你的域名.netlify.app

## 🔄 更新维护

### 代码更新流程
```bash
# 修改代码后
git add .
git commit -m "Update: 描述更新内容"
git push origin master
```

### 自动部署
- Vercel/Netlify会自动检测代码更新
- 推送代码后自动重新部署
- 无需手动操作

## 📞 技术支持

### 部署问题
- 查看部署平台文档
- 检查构建日志
- 联系技术支持

### 功能问题
- 检查代码逻辑
- 验证API接口
- 测试用户流程

---

## 🎉 部署完成！

部署成功后，甲方就可以通过链接直接访问所有页面了！

**部署地址**: [你的部署链接]
**最后更新**: [部署时间]

**祝部署顺利！** 🚀 