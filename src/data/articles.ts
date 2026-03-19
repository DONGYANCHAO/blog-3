import type { Article, Category, Tag } from '../types';

export const articles: Article[] = [
  {
    id: '1',
    title: 'Vue 3 组合式 API 最佳实践',
    excerpt: '深入探讨 Vue 3 Composition API 的使用技巧，包括 setup 语法糖、响应式系统、生命周期钩子等核心概念。',
    content: `<p>Vue 3 的组合式 API 带来了全新的开发体验。本文将详细介绍如何高效使用 Composition API。</p>
    <h2>Setup 语法糖</h2>
    <p>&lt;script setup&gt; 是 Vue 3.2 引入的编译时语法糖，让代码更加简洁。</p>
    <h2>响应式系统</h2>
    <p>ref 和 reactive 是 Vue 3 中创建响应式数据的主要方式。ref 适用于基本类型，reactive 适用于对象。</p>
    <h2>生命周期钩子</h2>
    <p>Composition API 提供了 onMounted、onUnmounted 等生命周期钩子，需要在 setup 中显式导入。</p>
    <h2>总结</h2>
    <p>掌握 Composition API 可以大幅提升开发效率和代码可维护性。</p>`,
    cover: 'https://picsum.photos/seed/vue3/800/400',
    category: '前端开发',
    tags: ['Vue', 'JavaScript', '前端'],
    author: '张三',
    publishDate: '2024-03-15',
    readTime: 8,
    views: 1250
  },
  {
    id: '2',
    title: 'TypeScript 高级类型体操',
    excerpt: '学习 TypeScript 的高级类型操作，包括泛型、条件类型、映射类型等，提升类型系统的掌控力。',
    content: `<p>TypeScript 的类型系统非常强大，本文将探索一些高级类型技巧。</p>
    <h2>泛型</h2>
    <p>泛型是 TypeScript 中最强大的特性之一，可以实现类型安全的代码复用。</p>
    <h2>条件类型</h2>
    <p>条件类型允许我们根据类型关系选择类型，类似于三元运算符。</p>
    <h2>映射类型</h2>
    <p>映射类型可以基于现有类型创建新类型，常用于类型转换。</p>
    <h2>实践建议</h2>
    <p>在实际项目中，应该平衡类型复杂度和代码可读性。</p>`,
    cover: 'https://picsum.photos/seed/typescript/800/400',
    category: '前端开发',
    tags: ['TypeScript', 'JavaScript'],
    author: '李四',
    publishDate: '2024-03-12',
    readTime: 12,
    views: 980
  },
  {
    id: '3',
    title: 'CSS Grid 布局完全指南',
    excerpt: '从基础到进阶，全面掌握 CSS Grid 布局系统，构建复杂的响应式页面布局。',
    content: `<p>CSS Grid 是二维布局系统，可以同时处理行和列。</p>
    <h2>基础概念</h2>
    <p>Grid 容器、Grid 项目、Grid 线、Grid 轨道是 Grid 布局的核心概念。</p>
    <h2>常用属性</h2>
    <p>grid-template-columns、grid-template-rows、grid-gap 是最常用的属性。</p>
    <h2>响应式布局</h2>
    <p>使用 auto-fit 和 minmax 可以轻松创建响应式网格布局。</p>
    <h2>实战技巧</h2>
    <p>Grid 和 Flexbox 可以结合使用，发挥各自优势。</p>`,
    cover: 'https://picsum.photos/seed/cssgrid/800/400',
    category: 'CSS',
    tags: ['CSS', '布局', '响应式'],
    author: '王五',
    publishDate: '2024-03-10',
    readTime: 10,
    views: 1560
  },
  {
    id: '4',
    title: 'Node.js 性能优化实战',
    excerpt: '探索 Node.js 应用性能优化的各种策略，包括内存管理、异步处理、缓存策略等。',
    content: `<p>Node.js 性能优化是后端开发的重要课题。</p>
    <h2>内存管理</h2>
    <p>了解 V8 引擎的内存管理机制，避免内存泄漏。</p>
    <h2>异步优化</h2>
    <p>合理使用 Promise、async/await，避免回调地狱。</p>
    <h2>缓存策略</h2>
    <p>Redis 缓存可以显著提升应用性能。</p>
    <h2>监控与调优</h2>
    <p>使用 clinic.js 等工具进行性能分析和调优。</p>`,
    cover: 'https://picsum.photos/seed/nodejs/800/400',
    category: '后端开发',
    tags: ['Node.js', '性能优化', '后端'],
    author: '赵六',
    publishDate: '2024-03-08',
    readTime: 15,
    views: 890
  },
  {
    id: '5',
    title: 'React Hooks 深入浅出',
    excerpt: '全面理解 React Hooks 的工作原理，掌握 useState、useEffect、useContext 等常用 Hook。',
    content: `<p>React Hooks 让函数组件拥有了状态管理能力。</p>
    <h2>useState</h2>
    <p>useState 是最基础的 Hook，用于在函数组件中添加状态。</p>
    <h2>useEffect</h2>
    <p>useEffect 用于处理副作用，可以模拟生命周期。</p>
    <h2>自定义 Hooks</h2>
    <p>自定义 Hooks 可以提取组件逻辑，实现代码复用。</p>
    <h2>最佳实践</h2>
    <p>遵循 Hooks 规则，避免在循环和条件中调用。</p>`,
    cover: 'https://picsum.photos/seed/react/800/400',
    category: '前端开发',
    tags: ['React', 'JavaScript', '前端'],
    author: '孙七',
    publishDate: '2024-03-05',
    readTime: 10,
    views: 2100
  },
  {
    id: '6',
    title: 'Docker 容器化部署指南',
    excerpt: '学习如何使用 Docker 容器化应用，实现一致的开发、测试和生产环境。',
    content: `<p>Docker 改变了应用部署的方式。</p>
    <h2>基础概念</h2>
    <p>镜像、容器、仓库是 Docker 的核心概念。</p>
    <h2>Dockerfile</h2>
    <p>编写高效的 Dockerfile 是容器化的关键。</p>
    <h2>多阶段构建</h2>
    <p>多阶段构建可以减小镜像体积，提高安全性。</p>
    <h2>编排工具</h2>
    <p>Docker Compose 和 Kubernetes 是常用的编排工具。</p>`,
    cover: 'https://picsum.photos/seed/docker/800/400',
    category: 'DevOps',
    tags: ['Docker', 'DevOps', '部署'],
    author: '周八',
    publishDate: '2024-03-01',
    readTime: 12,
    views: 1350
  },
  {
    id: '7',
    title: 'Git 工作流最佳实践',
    excerpt: '掌握 Git 分支管理策略，了解 Git Flow、GitHub Flow 等流行工作流。',
    content: `<p>良好的 Git 工作流可以提高团队协作效率。</p>
    <h2>分支策略</h2>
    <p>主分支、开发分支、功能分支的合理划分。</p>
    <h2>Git Flow</h2>
    <p>Git Flow 是经典的分支管理模型。</p>
    <h2>GitHub Flow</h2>
    <p>GitHub Flow 更适合持续部署的项目。</p>
    <h2>提交规范</h2>
    <p>遵循 Conventional Commits 规范，生成清晰的提交历史。</p>`,
    cover: 'https://picsum.photos/seed/git/800/400',
    category: '工具',
    tags: ['Git', '工具', '协作'],
    author: '吴九',
    publishDate: '2024-02-28',
    readTime: 8,
    views: 1780
  },
  {
    id: '8',
    title: 'Web 安全基础指南',
    excerpt: '了解常见的 Web 安全威胁，学习如何防范 XSS、CSRF、SQL 注入等攻击。',
    content: `<p>Web 安全是每位开发者都应该掌握的知识。</p>
    <h2>XSS 攻击</h2>
    <p>跨站脚本攻击的原理和防范措施。</p>
    <h2>CSRF 攻击</h2>
    <p>跨站请求伪造攻击的防御方法。</p>
    <h2>SQL 注入</h2>
    <p>参数化查询是防范 SQL 注入的有效手段。</p>
    <h2>安全头部</h2>
    <p>配置正确的 HTTP 安全头部可以增强安全性。</p>`,
    cover: 'https://picsum.photos/seed/security/800/400',
    category: '安全',
    tags: ['安全', 'Web', '前端'],
    author: '郑十',
    publishDate: '2024-02-25',
    readTime: 10,
    views: 1120
  }
];

export const categories: Category[] = [
  { name: '前端开发', count: 3 },
  { name: '后端开发', count: 1 },
  { name: 'CSS', count: 1 },
  { name: 'DevOps', count: 1 },
  { name: '工具', count: 1 },
  { name: '安全', count: 1 }
];

export const tags: Tag[] = [
  { name: 'Vue', count: 1 },
  { name: 'React', count: 1 },
  { name: 'TypeScript', count: 1 },
  { name: 'JavaScript', count: 3 },
  { name: 'CSS', count: 1 },
  { name: 'Node.js', count: 1 },
  { name: 'Docker', count: 1 },
  { name: 'Git', count: 1 },
  { name: '安全', count: 1 },
  { name: '前端', count: 3 },
  { name: '后端', count: 1 },
  { name: '布局', count: 1 },
  { name: '响应式', count: 1 },
  { name: '性能优化', count: 1 },
  { name: 'DevOps', count: 1 },
  { name: '部署', count: 1 },
  { name: '工具', count: 1 },
  { name: '协作', count: 1 },
  { name: 'Web', count: 1 }
];
