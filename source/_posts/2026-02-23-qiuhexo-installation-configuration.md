---
title: QiuHexo主题安装与配置
date: 2026-02-23 11:00:00
categories: [QiuHexo]
tags: [安装, 配置, 指南]
---

# QiuHexo主题安装与配置

## 前提条件

在安装QiuHexo主题之前，您需要确保已经完成以下准备工作：

### 1. 安装Node.js

QiuHexo基于Hexo框架，而Hexo需要Node.js环境。请前往[Node.js官网](https://nodejs.org/)下载并安装适合您操作系统的Node.js版本。建议安装LTS（长期支持）版本。

### 2. 安装Hexo

安装完Node.js后，打开终端（Windows用户打开命令提示符或PowerShell），执行以下命令安装Hexo：

```bash
npm install -g hexo-cli
```

### 3. 初始化Hexo博客

选择一个目录作为您的博客根目录，然后执行以下命令初始化Hexo博客：

```bash
hexo init my-blog
cd my-blog
npm install
```

## 安装QiuHexo主题

### 方法一：直接下载

1. 前往QiuHexo主题的GitHub或Gitee仓库
2. 下载主题的ZIP文件
3. 解压后将主题文件夹重命名为`qiuhexo`
4. 将该文件夹复制到您的Hexo博客的`themes`目录中

### 方法二：Git克隆

在您的Hexo博客根目录执行以下命令：

```bash
git clone https://gitee.com/qiumonster/qiuhexo.git themes/qiuhexo
```

## 基本配置

### 1. 启用QiuHexo主题

编辑Hexo博客根目录下的`_config.yml`文件，将`theme`选项设置为`qiuhexo`：

```yaml
theme: qiuhexo
```

### 2. 配置主题基本信息

编辑`themes/qiuhexo/_config.yml`文件，配置以下基本信息：

```yaml
# 站点信息
language:
  default: zh-CN
  switch: true

# 网站图标
favicon: source/img/favicon.png

# 主题颜色模式
theme_color: dark # 可选: dark (暗色), light (亮色)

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
```

### 3. 创建必要的页面

QiuHexo主题需要创建一些特定的页面才能正常工作：

#### 创建关于页面

```bash
hexo new page about
```

编辑`source/about/index.md`文件：

```yaml
---
title: 关于
date: 2026-02-23 10:00:00
layout: about
---
```

#### 创建分类页面

```bash
hexo new page categories
```

编辑`source/categories/index.md`文件：

```yaml
---
title: 分类
date: 2026-02-23 10:00:00
layout: categories
---
```

#### 创建标签页面

```bash
hexo new page tags
```

编辑`source/tags/index.md`文件：

```yaml
---
title: 标签
date: 2026-02-23 10:00:00
layout: tags
---
```

#### 创建友链页面

```bash
hexo new page friends
```

编辑`source/friends/index.md`文件：

```yaml
---
title: 友链
date: 2026-02-23 10:00:00
layout: friends
---
```

## 高级配置

### 1. 自定义背景

```yaml
layout:
  bg:
    use: true
    url: /img/posts/5.png
```

### 2. 文章页面配置

```yaml
post:
  post_header:
    type: 'img' # 可选: img (图片), video (视频)
    change_rule: 'random' # 可选: random (随机), next (顺序), loop (循环)
    bg_height: 60vh # 建议值: 60vh
```

### 3. 关于页面配置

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

### 4. 友链配置

```yaml
friends:
  - name: QiuMonster
    avatar: /img/QiuMonster.jpg
    bio: 用代码为世界贡献
    url: https://qiumonster.com
    site: qiumonster.com
```

## 常见问题

### 1. 主题样式不生效

- 确保已正确设置`theme: qiuhexo`
- 执行`hexo clean && hexo g && hexo s`重新生成并预览

### 2. 页面无法访问

- 确保已创建对应的页面文件（about、categories、tags、friends）
- 检查页面文件的front-matter配置是否正确

### 3. 图片不显示

- 确保图片路径正确
- 图片文件应放在`source/img`目录下

### 4. 主题切换不工作

- 检查浏览器是否支持CSS变量
- 确保JavaScript文件已正确加载

## 部署

配置完成后，执行以下命令构建并部署您的博客：

```bash
hexo clean && hexo generate
# 部署到GitHub Pages或其他平台
hexo deploy
```

## 总结

QiuHexo主题的安装和配置过程相对简单，主要包括以下步骤：

1. 安装前提条件（Node.js和Hexo）
2. 安装QiuHexo主题
3. 配置主题基本信息
4. 创建必要的页面
5. 根据需要进行高级配置

通过以上步骤，您就可以拥有一个美观、功能丰富的QiuHexo主题博客了！