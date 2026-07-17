## 1. Architecture Design
```mermaid
flowchart LR
    subgraph Frontend
        A[React Components] --> B[React Router]
        B --> C[Vite Build]
        C --> D[Tailwind CSS]
    end
    subgraph Data
        E[Static Data]
        F[Form Submission]
    end
    Frontend --> E
    Frontend --> F
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + TailwindCSS@3 + Vite
- Initialization Tool: vite-init (react-ts template)
- Backend: None (纯前端静态网站)
- State Management: Zustand (轻量级状态管理)
- Icons: lucide-react
- Routing: react-router-dom

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，展示"雍桢"品牌文化、三大产品业务（大米、茶叶、保健品）、产品中心 |
| /about | 关于雍桢，公司简介、发展历程、企业文化、核心团队 |
| /products | 产品服务，大米销售、茶叶销售、保健品销售、种植基地、农产品加工、供应链管理 |
| /news | 新闻中心，企业动态、行业资讯、农业技术文章 |
| /contact | 联系我们，联系方式、基地地图、合作咨询表单 |

## 4. API Definitions
本项目为纯前端静态网站，无需后端API。表单提交使用模拟数据。

## 5. Project Structure
```
src/
├── components/
│   ├── Header/           # 导航栏组件
│   │   └── index.tsx
│   ├── Hero/             # Hero区域组件
│   │   └── index.tsx
│   ├── ProductSections/   # 三大产品板块组件（大米、茶叶、保健品）
│   │   └── index.tsx
│   ├── ProductCenter/    # 产品中心组件
│   │   └── index.tsx
│   ├── SupplyChain/      # 供应链服务组件
│   │   └── index.tsx
│   ├── NewsSection/      # 新闻资讯组件
│   │   └── index.tsx
│   ├── Footer/           # 页脚组件
│   │   └── index.tsx
│   ├── ContactForm/      # 联系表单组件
│   │   └── index.tsx
│   ├── Timeline/         # 时间线组件
│   │   └── index.tsx
│   └── TeamCard/         # 团队卡片组件
│       └── index.tsx
├── pages/
│   ├── Home.tsx          # 首页
│   ├── About.tsx         # 关于雍桢
│   ├── Products.tsx      # 产品服务
│   ├── News.tsx          # 新闻中心
│   └── Contact.tsx       # 联系我们
├── data/                 # 模拟数据
│   └── mockData.ts
├── hooks/                # 自定义hooks
│   ├── useScroll.ts      # 滚动监听hook
│   └── useDeviceType.ts  # 设备类型检测hook
├── store/                # Zustand状态管理
│   └── appStore.ts
├── styles/               # 全局样式
│   └── globals.css
├── App.tsx
├── main.tsx
└── index.css
```

## 6. Data Model
本项目为纯前端静态网站，使用模拟数据，无需数据库。

### 6.1 Mock Data Structure
```typescript
interface ProductSection {
  id: number;
  name: string;
  icon: string;
  description: string;
  features: string[];
  image: string;
}

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  specifications: string[];
}

interface SupplyChainStep {
  id: number;
  name: string;
  description: string;
  icon: string;
}

interface News {
  id: number;
  title: string;
  category: string;
  date: string;
  summary: string;
  content: string;
  image: string;
}

interface TeamMember {
  id: number;
  name: string;
  position: string;
  bio: string;
  image: string;
}

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

interface CompanyInfo {
  name: string;
  slogan: string;
  mission: string;
  vision: string;
  values: string[];
}
```

### 6.2 Initial Data
所有数据存储在 src/data/mockData.ts 中，包含：
- 三大产品板块数据（大米、茶叶、保健品）
- 产品中心数据（10-15个农产品）
- 供应链流程数据（种植→加工→仓储→运输→销售）
- 新闻资讯数据（8-10条新闻）
- 团队成员数据（4-6人）
- 发展历程时间线数据（5-8个节点）
- 公司信息数据（名称、标语、使命、愿景、价值观）

## 7. Design System

### 7.1 Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| 大地绿 | #2d5a27 | 主色调，导航栏、按钮、重要标题 |
| 稻穗金 | #c9a962 | 辅助色，边框、hover效果、强调文字 |
| 土壤棕 | #5c4033 | 点缀色，装饰元素、深色背景 |
| 浅米色 | #f5f5dc | 背景色，页面背景、卡片背景 |
| 深灰色 | #3d3d3d | 文字色，正文、说明文字 |

### 7.2 Typography
- 标题字体：具有东方韵味的衬线字体
- 正文字体：现代简洁的无衬线字体
- 字号层级：
  - Hero标题：3rem (48px)
  - 主要标题：2rem (32px)
  - 次要标题：1.5rem (24px)
  - 正文：1rem (16px)
  - 小文字：0.875rem (14px)

### 7.3 Cultural Elements
- 品牌标语："雍容有度，桢干立业"
- 装饰元素：稻穗、茶叶、中草药等农业符号
- Logo设计：融入"雍桢"书法字体，体现农耕文化

## 8. Responsive Design Implementation

### 8.1 Breakpoints Configuration
使用Tailwind CSS的响应式断点系统：
| 断点 | 屏幕宽度 | 设备类型 |
|------|----------|----------|
| sm | ≥640px | 小屏手机 |
| md | ≥768px | 大屏手机/平板竖屏 |
| lg | ≥1024px | 平板横屏/桌面端 |
| xl | ≥1280px | 大屏桌面 |

### 8.2 Layout Strategies

#### 8.2.1 桌面端（≥1280px）
- **Grid系统**: 使用12列栅格（`grid-cols-12`）
- **容器宽度**: 最大宽度1440px（`max-w-7xl`）
- **间距**: 使用`gap-8`和`gap-12`

#### 8.2.2 平板端（1024px-1279px）
- **Grid系统**: 使用8列栅格（`md:grid-cols-8`）
- **容器宽度**: 最大宽度1024px（`max-w-5xl`）
- **间距**: 使用`md:gap-6`

#### 8.2.3 移动端（<1024px）
- **Grid系统**: 使用单列布局（`grid-cols-1`）
- **容器宽度**: 宽度100%（`w-full`）
- **间距**: 使用`gap-4`

### 8.3 Component Adaptations

#### 8.3.1 Header组件
```typescript
// 桌面端：完整菜单
<div className="hidden lg:flex items-center space-x-8">
  <NavLink />
</div>

// 移动端：汉堡菜单
<div className="lg:hidden">
  <HamburgerMenu onClick={toggleMenu} />
</div>
```

#### 8.3.2 Hero组件
```typescript
// 响应式高度
<div className="h-[300px] md:h-[400px] lg:h-[500px]">
  <HeroContent />
</div>

// 响应式文字大小
<h1 className="text-2xl md:text-3xl lg:text-4xl">雍容有度，桢干立业</h1>
```

#### 8.3.3 ProductSections组件
```typescript
// 三列/两列/单列布局
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
  <ProductCard />
</div>
```

#### 8.3.4 SupplyChain组件
```typescript
// 横向/纵向布局
<div className="flex flex-col lg:flex-row">
  <SupplyChainStep />
</div>
```

### 8.4 Touch Optimization
- 使用`touch-manipulation`优化触摸性能
- 设置`cursor-pointer`在可点击元素上
- 按钮最小尺寸`min-h-[44px] min-w-[44px]`

### 8.5 Performance Optimization
- 使用`loading="lazy"`延迟加载图片
- 移动端使用`no-scrollbar`优化滚动体验
- 使用CSS变量管理响应式字体大小

### 8.6 Testing Strategy
- 使用Chrome DevTools模拟不同设备
- 测试断点：360px、768px、1024px、1280px、1440px
- 验证所有交互元素在各端均可正常工作

### 8.7 Device Detection Hook

#### 8.7.1 useDeviceType Hook
```typescript
// hooks/useDeviceType.ts
import { useState, useEffect } from 'react';

export type DeviceType = 'desktop' | 'tablet' | 'mobile';

export const useDeviceType = (): DeviceType => {
  const [deviceType, setDeviceType] = useState<DeviceType>('desktop');

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      if (width >= 1024) {
        setDeviceType('desktop');
      } else if (width >= 768) {
        setDeviceType('tablet');
      } else {
        setDeviceType('mobile');
      }
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return deviceType;
};
```

#### 8.7.2 使用场景
1. **组件级设备适配**：根据设备类型渲染不同组件
2. **状态管理**：在Zustand store中存储设备类型，全局共享
3. **性能优化**：移动端禁用复杂动画，提升性能

#### 8.7.3 配合Zustand使用
```typescript
// store/appStore.ts
import { create } from 'zustand';
import { DeviceType } from '@/hooks/useDeviceType';

interface AppStore {
  deviceType: DeviceType;
  setDeviceType: (type: DeviceType) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  deviceType: 'desktop',
  setDeviceType: (type) => set({ deviceType: type }),
}));
```

#### 8.7.4 在组件中使用
```typescript
import { useDeviceType } from '@/hooks/useDeviceType';

const Header = () => {
  const deviceType = useDeviceType();
  
  return (
    <header>
      {deviceType === 'desktop' && <DesktopMenu />}
      {deviceType !== 'desktop' && <MobileMenu />}
    </header>
  );
};
```

### 8.8 确保三端正确显示的关键配置

#### 8.8.1 Meta标签配置
```html
<!-- index.html -->
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
```

#### 8.8.2 CSS Reset
```css
/* styles/globals.css */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  min-height: 100vh;
}
```

#### 8.8.3 Tailwind配置
```javascript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
      },
    },
  },
  plugins: [],
}
```