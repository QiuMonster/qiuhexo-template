
// 检测系统色彩模式
function getSystemColorScheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
}

// 获取当前主题模式（直接使用系统色彩模式）
function getCurrentTheme() {
    return getSystemColorScheme();
}

// 监听系统色彩模式变化
function listenSystemColorScheme() {
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
            console.log('%c系统色彩模式已更改为：' + (e.matches ? 'dark' : 'light'), 'font-family: "Courier New", monospace; color: #666;');
        });
    }
}

// 定义 window.logger 方法
window.logger = function(message, style) {
    console.log('%c' + message, style);
};

// 定义 QIUHEXO 专用日志方法
window.qiuLogger = function(message) {
    const theme = getCurrentTheme();
    let style;
    
    if (theme === 'dark') {
        // 暗色模式：黄色文字，带透明度的黑色背景
        style = "font-family: 'Courier New', monospace; font-size: 14px; font-weight: bold; color: yellow; background: rgba(0, 0, 0, 0。5); padding: 6px 12px; border-radius: 4px;backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); padding: 6px 12px; border-radius: 4px;  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5);";
    } else {
        // 亮色模式：黑色文字，液态玻璃效果
        style = "font-family: 'Courier New', monospace; font-size: 14px; font-weight: bold; color: #000; background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); padding: 6px 12px; border-radius: 4px;  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);";
    }
    
    console.log('%c' + message, style);
};

// 可以在这里添加一些交互逻辑
window.onload = function() {
    const theme = getCurrentTheme();
    
    // 监听系统色彩模式变化
    listenSystemColorScheme();
    
    // 输出版本号（使用 QIUHEXO 专用日志格式）
    window.qiuLogger(`QIUHEXO-20260220-V1.0  https://gitee.com/qiustudio/qiuhexo`);
    
    // 打印当前色彩模式
    // window.qiuLogger(`当前色彩模式：${theme}`);
    
    // 实现特殊字体样式
    applySpecialFontStyles();
    
    // 页面加载完成
};

// 应用特殊字体样式
function applySpecialFontStyles() {
    // 为标题添加特殊字体样式
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    headings.forEach(heading => {
        heading.style.fontFamily = '"Courier New", monospace';
        heading.style.textTransform = 'uppercase';
        heading.style.letterSpacing = '1px';
    });
    
    // 为文章内容添加特殊字体样式
    const articleContent = document.querySelector('.article-content');
    if (articleContent) {
        articleContent.style.fontFamily = '"Georgia", serif';
        articleContent.style.lineHeight = '1.8';
    }
    
    // 为代码块添加特殊字体样式
    const codeBlocks = document.querySelectorAll('pre code');
    codeBlocks.forEach(codeBlock => {
        codeBlock.style.fontFamily = '"Consolas", "Monaco", monospace';
        codeBlock.style.fontSize = '14px';
    });
}