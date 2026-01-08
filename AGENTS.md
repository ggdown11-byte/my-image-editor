# AI Image Editor - 项目说明文档

## 项目概述

这是一个基于 AI 技术的图像编辑器项目，采用现代化的 Web 技术栈。项目使用 Next.js 作为框架，整合了丰富的 UI 组件库，提供专业的图像编辑功能。

### 核心功能

- **自然语言编辑**: 使用简单的文本提示编辑图像，AI 能理解复杂的编辑指令
- **角色一致性**: 保持编辑过程中的角色细节，特别是面部和身份识别
- **场景保留**: 无缝融合编辑内容与原始背景
- **一次性编辑**: 一次尝试即可获得完美效果
- **多图像上下文**: 同时处理多张图像
- **AI 内容创建**: 创建一致的 AI 影响者和 UGC 内容

---

## 技术栈

### 核心技术
- **框架**: Next.js 16.0.10
- **运行时**: React 19.2.0
- **语言**: TypeScript 5.x
- **样式**: Tailwind CSS 4.1.9 + PostCSS

### UI 组件库
- **Shadcn UI**: 完整的可复用组件库
- **Radix UI**: 底层无样式 UI 原始组件集合
- **Lucide React**: 图标库

### 主要依赖包

#### 表单与数据
- `react-hook-form`: 性能优化的表单库
- `zod`: TypeScript-first 的数据验证库
- `@hookform/resolvers`: 表单验证解析器

#### UI 增强
- `embla-carousel-react`: 轮播组件
- `date-fns`: 日期处理
- `input-otp`: OTP 输入组件
- `react-day-picker`: 日期选择器
- `react-resizable-panels`: 可调整大小的面板
- `cmdk`: 命令调板组件
- `vaul`: 抽屉组件
- `sonner`: Toast 通知库

#### 数据可视化与工具
- `recharts`: React 图表库
- `class-variance-authority`: CSS 类名变体管理
- `clsx`: 条件类名工具
- `tailwind-merge`: Tailwind 类名合并

#### 分析与主题
- `@vercel/analytics`: Vercel 分析集成
- `next-themes`: 主题切换支持

---

## 项目结构

```
├── app/                      # Next.js App Router
│   ├── page.tsx             # 主页面
│   ├── layout.tsx           # 根布局
│   └── globals.css          # 全局样式
│
├── components/              # React 组件
│   ├── ui/                  # UI 组件库（Shadcn）
│   │   ├── accordion.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── table.tsx
│   │   ├── toast.tsx
│   │   ├── toaster.tsx
│   │   └── ... 其他 UI 组件
│   │
│   ├── hero.tsx             # 英雄区域组件
│   ├── features.tsx         # 功能展示组件
│   ├── showcase.tsx         # 案例展示组件
│   ├── reviews.tsx          # 评价展示组件
│   ├── faq.tsx              # 常见问题组件
│   ├── footer.tsx           # 页脚组件
│   ├── banana-icon.tsx      # 自定义香蕉图标
│   └── theme-provider.tsx   # 主题提供者
│
├── hooks/                   # 自定义 React Hooks
│   ├── use-toast.ts        # Toast 通知 Hook
│   └── use-mobile.ts       # 移动设备检测 Hook
│
├── lib/                     # 工具函数库
│   └── utils.ts            # 通用工具函数
│
├── public/                  # 静态资源
│
├── styles/                  # 样式文件
│   └── globals.css         # 全局样式
│
├── package.json             # 项目依赖配置
├── tsconfig.json           # TypeScript 配置
├── next.config.mjs         # Next.js 配置
├── postcss.config.mjs      # PostCSS 配置
├── tailwind.config.mjs     # Tailwind CSS 配置
└── components.json         # Shadcn UI 配置
```

---

## 配置文件说明

### tsconfig.json
TypeScript 编译配置，包含以下特性：
- 路径别名: `@/*` 映射到项目根目录
- 严格模式启用
- 支持 JSX (preserve 模式用于 Next.js)

### next.config.mjs
Next.js 配置：
- `typescript.ignoreBuildErrors`: 忽略 TypeScript 构建错误
- `images.unoptimized`: 图片优化禁用

### components.json
Shadcn UI 配置：
- 样式: New York
- 基础颜色: Neutral
- 图标库: Lucide React
- 别名配置用于快速导入

### tailwind.config.mjs
Tailwind CSS v4 配置：
- PostCSS 集成
- 自定义主题和扩展

---

## 主要页面组件

### 首页 (app/page.tsx)
主页面由以下部分组成：
1. **Hero** - 英雄区域，展示核心卖点
2. **Features** - 六大特性展示
3. **Showcase** - 案例展示
4. **Reviews** - 用户评价
5. **FAQ** - 常见问题解答
6. **Footer** - 页脚

---

## Hooks 使用指南

### useToast()
用于显示 Toast 通知的 Hook：

```tsx
import { useToast } from '@/hooks/use-toast'

export function MyComponent() {
  const { toast } = useToast()
  
  const handleClick = () => {
    toast({
      title: "成功",
      description: "操作已完成",
    })
  }
  
  return <button onClick={handleClick}>点击</button>
}
```

### useMobile()
检测是否为移动设备的 Hook：

```tsx
import { useMobile } from '@/hooks/use-mobile'

export function MyComponent() {
  const isMobile = useMobile()
  return <div>{isMobile ? '移动设备' : '桌面设备'}</div>
}
```

---

## UI 组件库

项目包含 40+ 个 Shadcn UI 组件，包括：

### 表单与输入
- Button, Input, Label, Checkbox, Radio, Select, Textarea
- Form (react-hook-form 集成)
- InputGroup, InputOTP

### 信息展示
- Card, Alert, Badge, Empty, Table
- Progress, Skeleton, Separator

### 对话与弹窗
- Dialog, AlertDialog, Popover, HoverCard
- Sheet, Drawer, Tooltip

### 布局与导航
- Breadcrumb, Navigation, Tabs, Accordion
- Sidebar, Pagination, Menubar, DropdownMenu
- ContextMenu, CommandPalette

### 数据与选择
- Calendar, DatePicker, Carousel, Chart
- Slider, Resizable, ScrollArea

### 反馈
- Toast, Toaster, Sonner (Toast 库)
- Spinner (加载状态)

---

## 开发指南

### 环境要求
- Node.js 18+
- pnpm (推荐) 或 npm

### 安装依赖
```bash
pnpm install
```

### 开发服务器
```bash
pnpm dev
```
访问 http://localhost:3000

### 生产构建
```bash
pnpm build
pnpm start
```

### 代码检查
```bash
pnpm lint
```

---

## 扩展指南

### 添加新的 UI 组件
1. 使用 Shadcn CLI（如果已配置）
2. 或手动复制组件到 `components/ui/` 目录
3. 在需要的地方导入使用

### 添加新的业务组件
1. 创建新的 `.tsx` 文件在 `components/` 目录
2. 使用 `"use client"` 指令（如需客户端功能）
3. 导出并在相应位置使用

### 添加自定义样式
1. 使用 Tailwind CSS 类名
2. 全局样式添加到 `app/globals.css`
3. 组件级样式使用 `className` 属性

---

## 最佳实践

1. **组件复用**: 优先使用 `components/ui/` 中的组件
2. **类型安全**: 充分利用 TypeScript 类型检查
3. **代码组织**: 按功能模块组织代码结构
4. **样式管理**: 使用 Tailwind CSS 工具类而非自定义 CSS
5. **性能优化**: 
   - 使用 `"use client"` 仅在需要时
   - 利用 Next.js 的服务端渲染
   - 惰性加载重型组件

---

## 常见问题

### Q: 如何添加新页面？
A: 在 `app/` 目录创建新的文件夹和 `page.tsx` 文件

### Q: 如何自定义主题颜色？
A: 编辑 `app/globals.css` 中的 CSS 变量或修改 Tailwind 配置

### Q: 如何使用 Toast 通知？
A: 导入 `useToast` Hook，调用 `toast()` 函数

### Q: 项目是否支持暗黑模式？
A: 支持，通过 `next-themes` 集成

---

## 资源链接

- [Next.js 文档](https://nextjs.org/docs)
- [React 文档](https://react.dev)
- [Tailwind CSS 文档](https://tailwindcss.com)
- [Shadcn UI 文档](https://ui.shadcn.com)
- [Radix UI 文档](https://www.radix-ui.com)
- [TypeScript 文档](https://www.typescriptlang.org)

---

## 许可证

项目遵循相关许可证要求。详见项目根目录 LICENSE 文件。

---

**最后更新**: 2026年1月8日
