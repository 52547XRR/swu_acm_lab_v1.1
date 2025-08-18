# ACM网站比赛页面功能说明

## 概述
我们为ACM网站添加了完整的比赛界面，包含多个功能组件和交互元素。

## 新增组件

### 1. EvervaultCard 组件 (`src/components/ui/evervault-card.tsx`)
- **功能**: 提供炫酷的悬停动画效果卡片
- **特性**: 
  - 鼠标跟踪动画
  - 随机字符串生成
  - 渐变背景效果
  - 响应式设计
- **依赖**: framer-motion (已安装)

### 2. ContestCards 组件 (`src/components/ui/contest-cards.tsx`)
- **功能**: 展示比赛信息卡片网格
- **特性**:
  - 4个比赛信息卡片
  - 状态标识（即将开始、进行中、已结束）
  - 参与人数、难度、奖项信息
  - 3个互动体验卡片（使用EvervaultCard）

### 3. ContestStats 组件 (`src/components/ui/contest-stats.tsx`)
- **功能**: 展示比赛统计数据
- **特性**:
  - 6个统计指标（参与人数、获奖人数、技能提升等）
  - 比赛类型分布图表
  - 参与趋势分析
  - 悬停效果和动画

### 4. ContestRegistration 组件 (`src/components/ui/contest-registration.tsx`)
- **功能**: 比赛详情展示和报名功能
- **特性**:
  - 详细的比赛信息
  - 报名进度条
  - 可展开的详细信息（奖项、要求、规则）
  - 实时报名功能
  - 响应式布局

## 页面结构

### 比赛页面 (`src/app/contests/page.tsx`)
- 页面标题和描述
- ContestCards 组件
- ContestStats 组件  
- ContestRegistration 组件
- 背景动画和导航栏

## 技术特性

### 动画效果
- 使用 framer-motion 实现流畅的动画
- 悬停效果和过渡动画
- 背景渐变动画

### 响应式设计
- 移动端友好的网格布局
- 自适应卡片大小
- 触摸友好的交互元素

### 状态管理
- React hooks 管理组件状态
- 报名状态跟踪
- 详细信息展开/收起

## 样式系统

### Tailwind CSS
- 使用 Tailwind CSS 4.0
- 自定义动画类
- 响应式断点

### 自定义样式
- 添加了 `line-clamp-3` 样式
- 半透明背景和毛玻璃效果
- 渐变按钮和边框

## 数据模型

### ContestInfo 接口
```typescript
interface ContestInfo {
  id: string;
  title: string;
  description: string;
  date: string;
  participants: number;
  difficulty: string;
  prize: string;
  status: "upcoming" | "ongoing" | "completed";
}
```

### ContestDetail 接口
```typescript
interface ContestDetail {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  maxParticipants: number;
  currentParticipants: number;
  prizes: string[];
  requirements: string[];
  rules: string[];
  status: "upcoming" | "ongoing" | "completed";
}
```

## 使用方法

### 访问比赛页面
1. 启动开发服务器: `npm run dev`
2. 访问: `http://localhost:3000/contests`

### 组件复用
所有组件都可以在其他页面中复用，只需导入相应的组件文件即可。

## 未来扩展

### 功能增强
- 添加更多比赛类型
- 实现真实的报名系统
- 添加比赛结果展示
- 集成用户认证系统

### 性能优化
- 图片懒加载
- 组件懒加载
- 数据缓存策略

## 注意事项

1. **依赖要求**: 确保 framer-motion 已安装
2. **浏览器兼容性**: 支持现代浏览器
3. **性能考虑**: 大量动画可能影响低端设备性能
4. **可访问性**: 需要添加 ARIA 标签和键盘导航支持

## 维护说明

- 定期更新比赛数据
- 检查动画性能
- 更新依赖包版本
- 测试响应式布局 