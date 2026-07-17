# 湖南雍桢农业发展有限公司官网 - 修改指导手册

## 一、项目结构概览

```
yongzhen/
├── index.html      # 首页
├── about.html      # 关于我们
├── products.html   # 产品服务
├── news.html       # 新闻中心
├── contact.html    # 联系我们
├── css/
│   └── style.css   # 样式文件（自定义样式和动画）
└── js/
    └── main.js     # 交互脚本（菜单、表单、滚动等）
```

## 二、快速修改指南

### 2.1 修改网站标题和基本信息

**文件**: 每个 HTML 文件的 `<head>` 标签内

```html
<!-- 修改网站标题 -->
<title>湖南雍桢农业发展有限公司 - 雍容有度，桢干立业</title>
```

### 2.2 修改导航栏信息

**文件**: 每个 HTML 文件的 `<header>` 标签内

```html
<!-- 修改Logo文字 -->
<span class="text-lg font-bold text-[#2d5a27] font-serif">雍桢农业</span>
<span class="hidden sm:block text-xs text-gray-500">YONGZHEN AGRICULTURE</span>

<!-- 修改导航链接 -->
<a href="index.html">首页</a>
<a href="about.html">关于雍桢</a>
<a href="products.html">产品服务</a>
<a href="news.html">新闻中心</a>
<a href="contact.html">联系我们</a>
```

### 2.3 修改页脚信息

**文件**: 每个 HTML 文件的 `<footer>` 标签内

```html
<!-- 修改公司地址 -->
<span class="text-gray-400 text-sm">湖南省长沙市岳麓区麓谷科技园</span>

<!-- 修改联系电话 -->
<span class="text-gray-400 text-sm">0731-88888888</span>

<!-- 修改电子邮箱 -->
<span class="text-gray-400 text-sm">contact@yongzhen.com</span>
```

## 三、各页面详细修改指南

### 3.1 首页 (index.html)

#### Hero区域（首屏大图）

```html
<!-- 修改背景图片 -->
<img src="https://picsum.photos/1920/1080?random=1" alt="农耕场景" ...>

<!-- 修改品牌标语 -->
<h1 class="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-serif mb-6">
  雍容有度，桢干立业
</h1>

<!-- 修改公司简介 -->
<p class="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10">
  致力于为消费者提供优质、健康、安全的农产品...
</p>

<!-- 修改按钮文字和链接 -->
<a href="products.html" class="...">了解产品</a>
<a href="contact.html" class="...">联系我们</a>
```

#### 三大产品板块

```html
<!-- 修改板块内容（以大米为例） -->
<a href="products.html#rice" class="group relative overflow-hidden ...">
  <img src="https://picsum.photos/800/450?random=2" alt="优质大米" ...>
  <h3 class="text-xl font-serif font-bold text-white mb-2">优质大米</h3>
  <p class="text-white/80 text-sm mb-3">精选优质稻谷，采用现代化加工工艺...</p>
</a>
```

#### 精选产品

```html
<!-- 修改产品卡片（以香米为例） -->
<div class="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
  <img src="https://picsum.photos/600/600?random=5" alt="雍桢香米" ...>
  <div class="p-6">
    <h3 class="text-lg font-serif font-bold text-gray-900 mb-2">雍桢香米</h3>
    <p class="text-gray-600 text-sm">产自洞庭湖平原，颗粒饱满，香气扑鼻...</p>
  </div>
</div>
```

#### 新闻资讯

```html
<!-- 修改新闻卡片 -->
<a href="news.html#news-1" class="group">
  <img src="https://picsum.photos/800/450?random=8" alt="新闻图片" ...>
  <span class="inline-block px-3 py-1 bg-[#c9a962]/20 text-[#c9a962] text-xs font-medium rounded-full mb-3">企业动态</span>
  <h3 class="text-lg font-serif font-bold text-gray-900 mb-2">新闻标题</h3>
  <p class="text-gray-600 text-sm line-clamp-2">新闻摘要...</p>
  <p class="text-gray-400 text-xs mt-4">2026-07-15</p>
</a>
```

### 3.2 关于我们 (about.html)

#### 企业简介

```html
<h2 class="text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-6">雍容有度，桢干立业</h2>
<p class="text-gray-600 mb-6 leading-relaxed">
  湖南雍桢农业发展有限公司成立于2018年...
</p>
```

#### 发展历程时间线

```html
<!-- 修改时间节点 -->
<span class="text-[#c9a962] font-bold text-lg">2018年</span>
<h3 class="text-xl font-serif font-bold text-gray-900 mt-2 mb-2">公司成立</h3>
<p class="text-gray-600">湖南雍桢农业发展有限公司正式成立...</p>
```

#### 企业文化价值观

```html
<div class="text-center p-8 bg-[#faf8f5] rounded-2xl hover:shadow-lg transition-shadow">
  <h3 class="text-xl font-serif font-bold text-gray-900 mb-3">诚信为本</h3>
  <p class="text-gray-600 text-sm">诚实守信是我们的立身之本...</p>
</div>
```

### 3.3 产品服务 (products.html)

#### 产品分类板块

```html
<!-- 修改分类卡片 -->
<div class="group relative overflow-hidden rounded-2xl shadow-lg ..." onclick="scrollToSection('rice')">
  <img src="https://picsum.photos/800/450?random=14" alt="优质大米" ...>
  <h3 class="text-xl font-serif font-bold text-white mb-2">优质大米</h3>
  <p class="text-white/80 text-sm">精选优质稻谷...</p>
</div>
```

#### 产品列表

```html
<!-- 修改产品（以香米为例） -->
<div id="rice" class="py-20 bg-[#faf8f5]">
  <h2 class="text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-4">源自洞庭湖畔的美味</h2>
  
  <div class="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
    <img src="https://picsum.photos/600/600?random=17" alt="雍桢香米" ...>
    <div class="p-6">
      <h3 class="text-lg font-serif font-bold text-gray-900 mb-2">雍桢香米</h3>
      <p class="text-gray-600 text-sm">产自洞庭湖平原...</p>
    </div>
  </div>
</div>
```

### 3.4 新闻中心 (news.html)

#### 新闻分类筛选

```html
<!-- 修改分类按钮 -->
<button onclick="filterNews('all')" class="px-6 py-2 bg-[#2d5a27] text-white rounded-full font-medium">全部</button>
<button onclick="filterNews('company')" class="px-6 py-2 bg-gray-100 text-gray-700 rounded-full font-medium">企业动态</button>
<button onclick="filterNews('product')" class="px-6 py-2 bg-gray-100 text-gray-700 rounded-full font-medium">产品动态</button>
<button onclick="filterNews('cooperation')" class="px-6 py-2 bg-gray-100 text-gray-700 rounded-full font-medium">合作动态</button>
```

#### 新闻列表

```html
<!-- 修改新闻项 -->
<div class="news-item group" data-category="company">
  <img src="https://picsum.photos/800/450?random=27" alt="新闻图片" ...>
  <span class="inline-block px-3 py-1 bg-[#c9a962]/20 text-[#c9a962] text-xs font-medium rounded-full mb-3">企业动态</span>
  <h3 class="text-lg font-serif font-bold text-gray-900 mb-2">新闻标题</h3>
  <p class="text-gray-600 text-sm line-clamp-2">新闻内容...</p>
  <p class="text-gray-400 text-xs mt-4">2026-07-15</p>
</div>
```

### 3.5 联系我们 (contact.html)

#### 在线留言表单

```html
<!-- 修改表单字段 -->
<input type="text" name="name" placeholder="请输入姓名" required>
<input type="tel" name="phone" placeholder="请输入电话" required>
<input type="email" name="email" placeholder="请输入邮箱">
<textarea name="message" rows="5" placeholder="请输入留言内容" required></textarea>
```

#### 联系方式

```html
<!-- 修改联系信息 -->
<div>
  <h3 class="font-bold text-gray-900 mb-1">公司地址</h3>
  <p class="text-gray-600 text-sm">湖南省长沙市岳麓区麓谷科技园</p>
</div>
```

## 四、集成式修改方法（推荐）

### 4.1 创建数据文件

为了方便统一管理内容，可以创建一个 JSON 数据文件：

**新建文件**: `data/siteData.json`

```json
{
  "company": {
    "name": "湖南雍桢农业发展有限公司",
    "slogan": "雍容有度，桢干立业",
    "logo": "雍桢农业",
    "logoEn": "YONGZHEN AGRICULTURE",
    "address": "湖南省长沙市岳麓区麓谷科技园",
    "phone": "0731-88888888",
    "email": "contact@yongzhen.com"
  },
  "navigation": [
    {"name": "首页", "href": "index.html"},
    {"name": "关于雍桢", "href": "about.html"},
    {"name": "产品服务", "href": "products.html"},
    {"name": "新闻中心", "href": "news.html"},
    {"name": "联系我们", "href": "contact.html"}
  ],
  "products": [
    {
      "id": 1,
      "category": "rice",
      "name": "雍桢香米",
      "description": "产自洞庭湖平原，颗粒饱满，香气扑鼻，口感软糯香甜",
      "image": "https://picsum.photos/600/600?random=5"
    }
  ]
}
```

### 4.2 修改 HTML 使用数据文件

**在每个 HTML 文件中添加**:

```html
<script src="data/siteData.json"></script>
<script>
  fetch('data/siteData.json')
    .then(response => response.json())
    .then(data => {
      // 动态填充公司信息
      document.getElementById('company-name').textContent = data.company.name;
      document.getElementById('company-slogan').textContent = data.company.slogan;
      
      // 动态生成导航
      const navContainer = document.getElementById('nav-container');
      data.navigation.forEach(item => {
        const link = document.createElement('a');
        link.href = item.href;
        link.textContent = item.name;
        navContainer.appendChild(link);
      });
    });
</script>
```

### 4.3 使用模板引擎（高级）

如果需要更高级的集成，可以使用以下方案：

| 方案 | 优点 | 适用场景 |
|------|------|----------|
| **静态 HTML** | 简单直接，无需工具 | 内容不常变动 |
| **JSON + JavaScript** | 数据与结构分离 | 内容需要统一管理 |
| **Jekyll** | Markdown编写，自动生成 | 需要博客功能 |
| **Eleventy** | 轻量静态站点生成器 | 需要复杂模板 |
| **Hugo** | 高性能静态站点生成器 | 需要大型站点 |

## 五、样式修改指南

### 5.1 修改主色调

**文件**: `css/style.css`

```css
/* 主色调 - 大地绿 */
:root {
  --primary-color: #2d5a27;
  --primary-dark: #1a3a16;
  --accent-color: #c9a962;
  --background-color: #faf8f5;
}

/* 在HTML中使用 */
<div class="bg-[#2d5a27]">大地绿背景</div>
<div class="text-[#c9a962]">稻穗金文字</div>
<div class="bg-[#faf8f5]">浅米色背景</div>
```

### 5.2 修改字体

**文件**: 每个 HTML 文件的 `<head>` 标签内

```html
<!-- 修改字体 -->
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
```

### 5.3 添加自定义样式

**文件**: `css/style.css`

```css
/* 添加新样式 */
.my-custom-class {
  color: #2d5a27;
  font-size: 16px;
  padding: 10px;
}

/* 修改现有样式 */
.btn-primary {
  @apply px-8 py-3 bg-[#2d5a27] text-white font-medium rounded-lg;
}
```

## 六、常用Tailwind CSS类参考

### 6.1 布局类

| 类名 | 作用 |
|------|------|
| `flex` | 弹性布局 |
| `grid` | 网格布局 |
| `block` | 块级元素 |
| `inline` | 行内元素 |
| `hidden` | 隐藏元素 |
| `mx-auto` | 水平居中 |
| `text-center` | 文字居中 |

### 6.2 间距类

| 类名 | 作用 |
|------|------|
| `p-4` | 内边距 16px |
| `m-4` | 外边距 16px |
| `py-20` | 上下内边距 80px |
| `px-4` | 左右内边距 16px |
| `gap-8` | 间距 32px |

### 6.3 颜色类

| 类名 | 作用 |
|------|------|
| `text-white` | 白色文字 |
| `text-gray-600` | 灰色文字 |
| `bg-white` | 白色背景 |
| `bg-[#2d5a27]` | 自定义背景色 |
| `hover:bg-[#254a20]` | 悬停状态颜色 |

### 6.4 字体类

| 类名 | 作用 |
|------|------|
| `font-serif` | 衬线字体 |
| `font-sans` | 无衬线字体 |
| `font-bold` | 粗体 |
| `text-lg` | 大号字体 |
| `text-xl` | 特大号字体 |

## 七、修改流程建议

### 7.1 日常维护流程

1. **备份文件** → 复制要修改的文件
2. **编辑内容** → 修改文本、图片等
3. **预览效果** → 双击 HTML 文件查看
4. **测试响应式** → 在不同屏幕尺寸下测试
5. **上传部署** → 上传到服务器

### 7.2 添加新页面流程

1. **复制模板** → 复制现有页面作为基础
2. **修改标题** → 修改 `<title>` 标签
3. **修改内容** → 替换页面内容
4. **更新导航** → 在所有页面添加新导航链接
5. **更新页脚** → 在新页面添加页脚

### 7.3 更新产品信息流程

1. **收集素材** → 产品图片、名称、描述
2. **修改产品列表** → 更新 `products.html` 中的产品卡片
3. **更新首页展示** → 更新 `index.html` 中的精选产品
4. **测试链接** → 确保跳转正常

## 八、常见问题解答

### Q1: 如何更换图片？

A: 将图片 URL 替换为您的图片地址即可：
```html
<img src="https://your-domain.com/images/product.jpg" alt="产品图片">
```

### Q2: 如何添加新的产品分类？

A: 在 `products.html` 中添加新的产品板块和产品列表，格式参考现有代码。

### Q3: 如何修改页面背景色？

A: 修改 `css/style.css` 中的 `body` 样式：
```css
body {
  background-color: #faf8f5;
}
```

### Q4: 如何添加动画效果？

A: 在 `css/style.css` 中添加自定义动画：
```css
@keyframes slide-in {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}
.animate-slide-in {
  animation: slide-in 0.5s ease-out;
}
```

### Q5: 如何让页面在手机上正常显示？

A: 项目已使用响应式设计，确保：
- 使用 `sm:`、`md:`、`lg:` 前缀的类名
- 移动端菜单按钮正常工作
- 图片使用 `max-w-full` 类

## 九、注意事项

1. **编码格式**: 确保文件编码为 UTF-8
2. **路径格式**: 使用相对路径（`./` 或 `/`）
3. **图片尺寸**: 建议使用 1200px 以上宽度的图片
4. **备份文件**: 修改前建议备份原文件
5. **测试验证**: 修改后在不同浏览器中测试

---

**版本**: v1.0  
**日期**: 2026年7月  
**适用项目**: 湖南雍桢农业发展有限公司官网