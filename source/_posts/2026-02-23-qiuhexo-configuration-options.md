---
title: QiuHexo主题配置选项详解
date: 2026-02-23 14:00:00
categories: [QiuHexo]
tags: [配置, 主题, 选项]
---

# QiuHexo主题配置选项详解

## 配置文件结构

QiuHexo主题的配置文件位于`themes/qiuhexo/_config.yml`。这个文件包含了主题的各种配置选项，您可以根据自己的需求进行修改。配置文件使用YAML格式，结构清晰易读。

## 基本配置选项

### 1. 语言设置

```yaml
language:
  default: zh-CN
  switch: true
```

- **default**：网站的默认语言，默认为`zh-CN`（中文简体）
- **switch**：是否启用语言切换功能，默认为`true`

### 2. 网站图标

```yaml
favicon: source/img/favicon.png
```

设置网站的favicon图标，图标文件应放在`source/img`目录下。

### 3. 主题颜色模式

```yaml
theme_color: dark # 可选: dark (暗色), light (亮色)
```

设置默认的主题颜色模式，可选值为`dark`（暗色）或`light`（亮色）。

### 4. 导航菜单

```yaml
menu:
  home:
    title: 主页
    url: /
  archives:
    title: 归档
    url: /archives
  categories:
    title: 分类
    url: /categories
  tags:
    title: 标签
    url: /tags
  about:
    title: 关于
    url: /about
  friends:
    title: 友链
    url: /friends
```

配置网站的导航菜单，每个菜单项包含以下属性：
- **title**：菜单项的显示文本
- **url**：菜单项的链接地址
- **children**：可选，子菜单项（支持多级下拉菜单）

## 高级配置选项

### 1. 头部信息

```yaml
header:
  name: QIUHEXO
  sign: 用代码为世界助力
  url: https://qiumonster.com
  avatar:
    url: /img/QiuMonster.jpg
```

- **name**：网站名称
- **sign**：网站标语或签名
- **url**：网站链接
- **avatar.url**：头像图片路径

### 2. 主页配置

```yaml
index:
  max_content_len: 150
  show_post_img: true
  aspect_ratio: 16/9
  img_mask_filter: 1
  img_mask_opacity: 10%
  index_post_w: 86%
  blog_commend_w: 33.3333%
  header:
    show: false
```

- **max_content_len**：文章摘要的最大字数，默认为150
- **show_post_img**：是否显示文章图片，默认为true
- **aspect_ratio**：文章卡片的宽高比，默认为16/9
- **img_mask_filter**：图片遮罩的高斯模糊强度，默认为1
- **img_mask_opacity**：图片遮罩的透明度，默认为10%
- **index_post_w**：首页文章容器的宽度，默认为86%
- **blog_commend_w**：首页文章卡片的宽度，默认为33.3333%
- **header.show**：是否显示首页头部图片或视频，默认为false

### 3. 布局配置

```yaml
layout:
  bg:
    use: false
    url: /img/posts/5.png
```

- **bg.use**：是否使用全局背景图片，默认为false
- **bg.url**：全局背景图片的路径

### 4. 文章页面配置

```yaml
post:
  post_header:
    type: 'img'
    change_rule: 'random'
    bg_height: 100vh
```

- **post_header.type**：文章头部的类型，可选值为`img`（图片）或`video`（视频）
- **post_header.change_rule**：背景的切换规则，可选值为`random`（随机）、`next`（顺序）或`loop`（循环）
- **post_header.bg_height**：文章头部的高度，默认为100vh（视口高度）

### 5. 关于页面配置

```yaml
about:
  avatar: /img/QiuMonster.jpg
  position: 全栈开发者 | 技术博主
  slogan: 用代码为世界助力
  bio: 我是一个自由开发者，总是在不断的失败中前进，不时的迷茫也会阻碍我的脚步，但是我相信一定会找到通向成功的那条路。
  social:
    - url: https://github.com/qiumonster
      icon: fab fa-github
  skills:
    - 前端
    - React/Vue
    - Node.js
    - 深度学习
```

- **avatar**：头像图片路径
- **position**：职位或身份
- **slogan**：个人标语
- **bio**：个人简介
- **social**：社交媒体链接
- **skills**：技能列表

### 6. 友链配置

```yaml
friends:
  - name: QiuMonster
    avatar: /img/QiuMonster.jpg
    bio: 用代码为世界贡献
    url: https://qiumonster.com
    site: qiumonster.com
```

配置友情链接，每个友链包含以下属性：
- **name**：朋友的名称
- **avatar**：朋友的头像
- **bio**：朋友的简介
- **url**：朋友的网站链接
- **site**：朋友的网站名称

### 7. 字体配置

```yaml
font:
  enable: true
  family: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
```

- **enable**：是否启用自定义字体，默认为true
- **family**：字体家族，默认为系统默认字体

### 8. Font Awesome配置

```yaml
font_awesome:
  enable: true
  cdn: //cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6/css/all.min.css
```

- **enable**：是否启用Font Awesome图标库，默认为true
- **cdn**：Font Awesome的CDN链接

## 组件配置

### 1. 小部件

```yaml
widgets:
  - recent_posts
  - category
  - tag
```

配置侧边栏显示的小部件，可选值包括：
- **recent_posts**：最近文章
- **category**：分类
- **tag**：标签

### 2. 文章摘要

```yaml
excerpt_link: Read More
```

设置文章摘要的"阅读更多"链接文本。

## 配置示例

### 完整配置示例

以下是一个完整的QiuHexo主题配置示例：

```yaml
# 语言设置
language:
  default: zh-CN
  switch: true

# 网站图标
favicon: source/img/favicon.png

# 主题颜色模式
theme_color: dark

# 导航菜单
menu:
  home:
    title: 主页
    url: /
  archives:
    title: 归档
    url: /archives
  categories:
    title: 分类
    url: /categories
  tags:
    title: 标签
    url: /tags
  about:
    title: 关于
    url: /about
  friends:
    title: 友链
    url: /friends

# 头部信息
header:
  name: QIUHEXO
  sign: 用代码为世界助力
  url: https://qiumonster.com
  avatar:
    url: /img/QiuMonster.jpg

# 主页配置
index:
  max_content_len: 150
  show_post_img: true
  aspect_ratio: 16/9
  img_mask_filter: 1
  img_mask_opacity: 10%
  index_post_w: 86%
  blog_commend_w: 33.3333%
  header:
    show: false

# 布局配置
layout:
  bg:
    use: false
    url: /img/posts/5.png

# 文章页面配置
post:
  post_header:
    type: 'img'
    change_rule: 'random'
    bg_height: 60vh

# 关于页面配置
about:
  avatar: /img/QiuMonster.jpg
  position: 全栈开发者 | 技术博主
  slogan: 用代码为世界助力
  bio: 我是一个自由开发者，总是在不断的失败中前进，不时的迷茫也会阻碍我的脚步，但是我相信一定会找到通向成功的那条路。
  social:
    - url: https://github.com/qiumonster
      icon: fab fa-github
  skills:
    - 前端
    - React/Vue
    - Node.js
    - 深度学习

# 友链配置
friends:
  - name: QiuMonster
    avatar: /img/QiuMonster.jpg
    bio: 用代码为世界贡献
    url: https://qiumonster.com
    site: qiumonster.com

# 字体配置
font:
  enable: true
  family: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'

# Font Awesome配置
font_awesome:
  enable: true
  cdn: //cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6/css/all.min.css

# 小部件配置
widgets:
  - recent_posts
  - category
  - tag

# 文章摘要链接
excerpt_link: 阅读更多
```

## 配置技巧

### 1. 如何添加新的菜单项

要添加新的菜单项，只需在`menu`部分添加一个新的条目：

```yaml
menu:
  # 现有菜单项...
  new_page:
    title: 新页面
    url: /new-page
```

### 2. 如何创建多级下拉菜单

要创建多级下拉菜单，使用`children`属性：

```yaml
menu:
  home:
    title: 主页
    url: /
  resources:
    title: 资源
    url: /resources
    children:
      - name: 教程
        url: /tags/tutorial
      - name: 工具
        url: /tags/tools
      - name: 文档
        url: /tags/docs
```

### 3. 如何自定义背景图片

要使用自定义背景图片，设置`layout.bg.use`为`true`，并指定图片路径：

```yaml
layout:
  bg:
    use: true
    url: /img/bg/1.jpg
```

### 4. 如何修改文章头部高度

要修改文章页面头部的高度，调整`post.post_header.bg_height`值：

```yaml
post:
  post_header:
    bg_height: 60vh # 推荐值，适合大多数情况
```

### 5. 如何禁用某些小部件

要禁用某些小部件，从`widgets`列表中移除相应的条目：

```yaml
widgets:
  - recent_posts
  # 移除了category和tag小部件
```

## 常见配置问题

### 1. 配置不生效

- 确保修改的是`themes/qiuhexo/_config.yml`文件，而不是根目录的`_config.yml`文件
- 修改配置后，执行`hexo clean && hexo g && hexo s`重新生成并预览

### 2. 图片路径错误

- 图片文件应放在`source/img`目录下
- 配置中的路径应使用相对路径，如`/img/example.jpg`

### 3. 菜单链接错误

- 确保链接地址正确，特别是对于分类、标签等页面
- 确保已创建对应的页面文件（about、categories、tags、friends）

### 4. 主题颜色模式不切换

- 检查`theme_color`配置是否正确
- 确保浏览器支持CSS变量
- 检查JavaScript文件是否正确加载

## 总结

QiuHexo主题提供了丰富的配置选项，让您可以根据自己的需求定制博客的外观和功能。通过修改`_config.yml`文件，您可以：

- 自定义网站的基本信息和导航菜单
- 调整主题的颜色模式和布局
- 配置各种页面的显示效果
- 添加和管理友情链接
- 定制小部件和其他组件

配置QiuHexo主题不需要编程知识，只需按照本指南修改相应的配置选项即可。如果您有任何疑问，可以参考主题的README文件或寻求社区支持。

通过合理的配置，您可以创建一个独特、美观且功能丰富的博客网站，展示您的内容和个性。