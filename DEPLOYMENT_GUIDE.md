# 🚀 ACM实验室官网 - 本地部署指南

## 📋 系统要求

- **操作系统**: Windows 10/11, macOS 10.15+, 或 Linux
- **Node.js**: 版本 18.0.0 或更高
- **内存**: 至少 4GB RAM
- **存储空间**: 至少 2GB 可用空间

## 🔧 环境准备

### 1. 安装 Node.js

#### Windows 用户:
1. 访问 [Node.js 官网](https://nodejs.org/)
2. 下载并安装 LTS 版本
3. 安装完成后，打开命令提示符验证：
   ```cmd
   node --version
   npm --version
   ```

#### macOS 用户:
1. 使用 Homebrew 安装：
   ```bash
   brew install node
   ```
2. 或从官网下载安装包

#### Linux 用户:
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. 验证安装
```bash
node --version  # 应显示 v18.x.x 或更高
npm --version   # 应显示 9.x.x 或更高
```

## 📥 项目部署

### 1. 解压项目文件
1. 将项目压缩包解压到本地目录
2. 打开命令行，进入项目目录：
   ```bash
   cd acm-website
   ```

### 2. 安装依赖
```bash
npm install
```
**注意**: 首次安装可能需要 5-10 分钟，请耐心等待

### 3. 构建生产版本
```bash
npm run build
```
**注意**: 构建过程可能需要 3-5 分钟

### 4. 启动服务
```bash
npm start
```

### 5. 访问网站
打开浏览器，访问：`http://localhost:3000`

## 🌐 网站功能说明

### 主要页面
- **首页** (`/`): 实验室介绍和导航
- **学习中心** (`/learning`): 算法竞赛学习资源
- **训练营** (`/training`): 学习培训页面
- **比赛信息** (`/contests`): 竞赛相关信息
- **团队成员** (`/members`): 实验室成员介绍
- **动态公告** (`/announcements`): 最新动态和博客

### 特色功能
- ✨ 响应式设计，支持各种设备
- 🌈 动态渐变背景动画
- 📱 现代化UI界面
- 🔍 完整的导航系统

## 🛠️ 常见问题解决

### 问题1: 端口被占用
**错误信息**: `Port 3000 is already in use`

**解决方案**:
```bash
# 查找占用端口的进程
netstat -ano | findstr :3000

# 结束进程（替换 PID 为实际进程ID）
taskkill /PID <PID> /F
```

### 问题2: 依赖安装失败
**错误信息**: `npm ERR! network timeout`

**解决方案**:
```bash
# 清除npm缓存
npm cache clean --force

# 使用国内镜像源
npm config set registry https://registry.npmmirror.com

# 重新安装
npm install
```

### 问题3: 构建失败
**错误信息**: `Build failed`

**解决方案**:
```bash
# 删除node_modules和.next目录
rm -rf node_modules .next

# 重新安装依赖
npm install

# 重新构建
npm run build
```

### 问题4: 页面显示异常
**解决方案**:
1. 清除浏览器缓存
2. 使用无痕模式访问
3. 检查控制台错误信息

## 📱 访问方式

### 本地访问
- **主地址**: http://localhost:3000
- **备用地址**: http://127.0.0.1:3000

### 局域网访问（可选）
如果需要其他设备访问，可以修改启动命令：
```bash
npm start -- -H 0.0.0.0
```
然后通过本机IP地址访问：`http://<本机IP>:3000`

## 🔒 安全注意事项

1. **防火墙设置**: 确保端口3000未被外部访问
2. **访问控制**: 仅限内部网络使用
3. **定期更新**: 建议定期更新依赖包

## 📞 技术支持

如果在部署过程中遇到问题，请联系：
- **技术支持**: [您的联系方式]
- **项目文档**: 查看项目根目录的 README.md 文件

## 📝 更新说明

### 版本信息
- **当前版本**: v1.0.0
- **更新日期**: 2025年8月
- **兼容性**: Node.js 18+

### 更新日志
- ✅ 完成基础页面开发
- ✅ 实现响应式设计
- ✅ 添加动态背景效果
- ✅ 优化用户体验

---

**祝您使用愉快！** 🎉

如有任何问题，请随时联系技术支持团队。 