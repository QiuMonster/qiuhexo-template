// 实现图片的浏览
document.addEventListener('DOMContentLoaded', () =>{
    // 选择所有文章中的图片，并排除已经是 FancyBox 链接的图片
    const images = document.querySelectorAll('#content img:not(.fancybox)');

    images.forEach(img => {
        // 创建父级 a 标签
        const link = document.createElement('a');
        link.href = img.src;
        link.classList.add('fancybox');
        link.setAttribute('data-fancybox', 'gallery');
        link.setAttribute('data-caption', img.alt || '');

        // 将图片包裹在 a 标签中
        img.parentNode.insertBefore(link, img);
        link.appendChild(img);
    });

    // 初始化 FancyBox
    if (typeof $ !== 'undefined' && $.fancybox) {
        $("[data-fancybox]").fancybox({
            // 配置选项
            Thumbs: {
                autoStart: true, // 自动显示缩略图
            },
            Toolbar: {
                display: {
                    left: ['infobar'],
                    middle: ['zoomIn', 'zoomOut', 'toggle1to1', 'rotateCCW', 'rotateCW', 'flipX', 'flipY'],
                    right: ['slideshow', 'thumbs', 'close']
                },
            },
            loop: true, // 循环浏览
            protect: true, // 防止图片被右键下载
            keyboard: {
                Escape: 'close',
                Delete: 'close',
                ArrowRight: 'next',
                ArrowLeft: 'prev'
            },
            // 图片加载动画
            Image: {
                zoom: true, // 允许缩放
                click: 'close', // 点击图片关闭
                wheel: 'zoom', // 鼠标滚轮缩放
            }
        });
    }
});
