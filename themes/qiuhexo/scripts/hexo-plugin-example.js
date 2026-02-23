// hexo 插件 - 提供配色方案和其他工具函数
const _ = require('lodash'); // 注意安装插件

// 注册配色方案辅助函数
hexo.extend.helper.register('getThemeColors', function() {
    return {
        light: {
            background: '#ffffff',
            text: '#333333',
            category: {
                colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEEAD'],
                text: '#ffffff'
            }
        },
        dark: {
            background: '#1a1a1a',
            text: '#e5e5e5',
            category: {
                colors: ['#FF8787', '#7DE2DC', '#76C8E3', '#B8E0D2', '#FFD384'],
                text: '#ffffff'
            }
        }
    };
});

// 注册获取当前主题模式的辅助函数
hexo.extend.helper.register('getCurrentThemeMode', function() {
    // 默认返回亮色模式，实际使用时会根据前端主题设置动态调整
    return 'light';
});

// 注册颜色生成辅助函数
hexo.extend.helper.register('getCategoryColor', function(index, mode = 'light') {
    const themeColors = this.getThemeColors();
    const colors = themeColors[mode].category.colors;
    return colors[index % colors.length];
});

// 示例过滤器（保留）
hexo.extend.filter.register('after_post_render', function(post) {
    // 使用 lodash 处理文章内容
    // post.content = _.truncate(post.content, { length: 100 });
    return post;
});
