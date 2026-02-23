// 在 hexo 根目录的 scripts 文件夹下创建 heading-anchor.js
hexo.extend.filter.register('after_post_render', function(post) {
    // 仅处理文章内容（post页面）
    if (post.layout !== 'post') return post;

    // 匹配 h1-h6 标题的正则（包含 id 属性）
    const headingReg = /<h([1-6]) id="([^"]+)">([^<]+)<\/h\1>/g;

    // 替换为带锚点链接的标题结构
    post.content = post.content.replace(headingReg, (match, level, id, text) => {
        return `
            <h${level} id="${id}">
                ${text}
                <a href="#${id}" class="heading-anchor" aria-label="锚点链接">#</a>
            </h${level}>
        `;
    });

    return post;
}, 10); // 优先级设为 10（数值越大越靠后执行）
