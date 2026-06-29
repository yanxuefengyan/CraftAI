## 1. 架构设计

```mermaid
graph TD
    A["用户浏览器"] --> B["React 单页应用"]
    B --> C["状态管理层 (useState/useContext)"]
    C --> D["页面组件层"]
    D --> E["首页"]
    D --> F["项目详情页"]
    D --> G["学习工坊页"]
    D --> H["AI点评页"]
    D --> I["证书生成页"]
    D --> J["我的学习页"]
    C --> K["Mock数据层"]
    K --> L["非遗项目数据"]
    K --> M["学习步骤数据"]
    K --> N["用户进度数据"]
    B --> O["本地存储 (localStorage)"]
    O --> P["学习进度持久化"]
    O --> Q["证书记录保存"]
```

## 2. 技术描述

- **前端框架**：React@18 + React Router@6
- **构建工具**：Vite@5
- **样式方案**：TailwindCSS@3 + 自定义CSS变量
- **图标库**：Lucide React（自定义风格适配）
- **状态管理**：React useState + useContext（轻量方案）
- **数据持久化**：localStorage
- **图片生成**：使用 text_to_image API 生成非遗相关图片
- **后端服务**：无（纯前端应用，AI点评使用模拟数据）
- **数据库**：无（使用本地存储 + Mock数据）

## 3. 路由定义

| 路由路径 | 页面名称 | 功能说明 |
|----------|----------|----------|
| `/` | 首页 | 非遗项目展示、热门推荐、学习进度入口 |
| `/project/:id` | 项目详情页 | 项目介绍、材料清单、步骤总览、开始学习入口 |
| `/workshop/:id` | 学习工坊页 | 分步骤教学、步骤导航、进度追踪 |
| `/review/:id/:step` | AI点评页 | 作品上传、AI分析结果展示 |
| `/certificate/:id` | 证书生成页 | 电子证书展示、下载分享 |
| `/my-learning` | 我的学习页 | 学习记录、证书收藏夹 |

## 4. 数据模型

### 4.1 数据结构定义

```typescript
// 非遗项目
interface CraftProject {
  id: string;
  name: string;
  category: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  duration: string;
  coverImage: string;
  description: string;
  history: string;
  materials: string[];
  steps: CraftStep[];
}

// 学习步骤
interface CraftStep {
  id: number;
  title: string;
  description: string;
  tips: string[];
  image: string;
  materials: string[];
}

// AI点评结果
interface AIReview {
  rating: 'excellent' | 'good' | 'fair' | 'needs_work';
  score: number;
  strengths: string[];
  suggestions: string[];
  nextStepAdvice: string;
}

// 用户学习进度
interface UserProgress {
  projectId: string;
  currentStep: number;
  completedSteps: number[];
  startedAt: string;
  lastUpdatedAt: string;
}

// 用户证书
interface UserCertificate {
  id: string;
  projectId: string;
  projectName: string;
  userName: string;
  completedAt: string;
  certificateImage: string;
}
```

### 4.2 Mock数据清单

- 6-8个非遗项目完整数据（剪纸、竹编、扎染、泥塑、皮影、刺绣等）
- 每个项目包含5-8个学习步骤
- 每个步骤包含详细图文说明和操作提示
- AI点评模拟回复模板（按评级区分）

## 5. 核心组件清单

| 组件名称 | 功能描述 |
|----------|----------|
| `App` | 应用根组件，路由配置 |
| `Navbar` | 顶部导航栏 |
| `Footer` | 底部页脚 |
| `HeroSection` | 首页英雄区 |
| `ProjectCard` | 非遗项目卡片 |
| `ProjectGallery` | 项目画廊网格 |
| `ProgressPanel` | 学习进度面板 |
| `StepTimeline` | 步骤时间线 |
| `StepViewer` | 步骤教学查看器 |
| `StepNavigation` | 步骤导航栏 |
| `ImageUploader` | 图片上传组件 |
| `ReviewResult` | AI点评结果展示 |
| `Certificate` | 电子证书组件 |
| `LearningCard` | 学习记录卡片 |
| `DifficultyStars` | 难度星级展示 |
```

### 5.1 本地存储键定义

- `heritage_user_name`：用户昵称
- `heritage_progress`：学习进度记录（JSON）
- `heritage_certificates`：已获得证书（JSON数组）

## 6. 技术选型说明

- **React + Vite**：快速开发、热更新、构建产物轻量
- **TailwindCSS**：高效样式开发，配合自定义主题实现非遗美学
- **React Router**：单页应用路由管理，实现页面无刷新切换
- **localStorage**：轻量数据持久化，无需后端即可保存用户进度
- **纯前端架构**：降低部署复杂度，便于作为静态页面交付和演示
