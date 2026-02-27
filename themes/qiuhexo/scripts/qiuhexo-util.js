// 加载静态资源
const fs = require('fs');
const path = require('path');


// 主题 scripts/helpers/url-helper.js
// 直接替换 Url_for 的函数
hexo.extend.helper.register('my_url', function(path, customRoot) {

    return my_url(path,customRoot);
});
function my_url(path, customRoot) {
    // 步骤1：获取 Hexo 全局 root 配置（优先用自定义 root，无则用系统配置）
    // 自动清理 root 格式：确保 root 以 / 开头且结尾，空值则为 /
    let root = customRoot || hexo.config.root  || '/';
    // console.log('root:',root)
    root = root.replace(/^\/+/, '/').replace(/\/+$/, '/'); // 标准化 root 格式

    // 步骤2：判空兜底，空值返回 root（首页）
    if (!path || typeof path !== 'string') return root;

    // 步骤3：自动清理路径中的多余 / 和首尾空格
    let cleanPath = path.replace(/\/+/g, '/').trim();

    // 步骤4：处理绝对路径（以 http/https 开头的链接，直接返回）
    if (cleanPath.startsWith('http://') || cleanPath.startsWith('https://')) {
        return cleanPath;
    }

    // 步骤5：剥离路径开头的 /，转为相对路径（避免和 root 拼接重复）
    cleanPath = cleanPath.startsWith('/') ? cleanPath.slice(1) : cleanPath;

    // 步骤6：拼接 root + 相对路径，最后清理多余 /（双重保险）
    let finalUrl = (root + cleanPath).replace(/\/+/g, '/');

    // 特殊处理：如果最终路径是 //，转为 /（root 是 / 且 path 为空时）
    finalUrl = finalUrl === '//' ? '/' : finalUrl;

    return finalUrl;
}


// 将字符串地址处理成 qiuhexo/ 的形式
function format_sub_path(path) {
    // 1. 获取主题配置中的 sub_path，不存在则设为空字符串
    let subPath = path;
    if (subPath === undefined || subPath === null || subPath === '') {
        return '';
    }

    // 2. 转为字符串并移除开头的所有 /
    let formatted = String(subPath).replace(/^\/+/, '');

    // 3. 如果处理后非空，确保结尾有一个 /；如果为空则保持空
    if (formatted) {
        formatted = formatted.replace(/\/+$/, '') + '/';
    }

    return formatted;
}
// 无两边的 /
hexo.extend.helper.register('format_sub_path_no_slice', function(customPath) {
    // 1. 不传参数直接返回空字符串
    if (customPath === undefined || customPath === null) {
        return '';
    }

    // 2. 转为字符串并判空
    let formatted = String(customPath).trim();
    if (formatted === '') {
        return '';
    }

    // 3. 移除开头和结尾所有的 /，只保留中间的核心路径
    formatted = formatted.replace(/^\/+/, '').replace(/\/+$/, '');

    console.log('formatted:',formatted)
    // 4. 处理移除后为空的情况（比如传入的是 '/' 或 '//'）
    return formatted === '' ? '' : formatted;
});
// 将字符串地址处理成 qiuhexo/ 的形式
hexo.extend.helper.register('format_sub_path', function (subPath) {
// 1. 获取主题配置中的 sub_path，不存在则设为空字符串
    if (subPath === undefined || subPath === null || subPath === '') {
        return '';
    }

    // 2. 转为字符串并移除开头的所有 /
    let formatted = String(subPath).replace(/^\/+/, '');

    // 3. 如果处理后非空，确保结尾有一个 /；如果为空则保持空
    if (formatted) {
        formatted = formatted.replace(/\/+$/, '') + '/';
    }

    return formatted;
});

// 将字符串路径处理为 /qiuhexo 的格式
hexo.extend.helper.register('format_prefix_sub_path', function (pathStr) {
    // 1. 判断传入的参数是否存在，不存在/为空则返回空字符串
    if (pathStr === undefined || pathStr === null || pathStr === '') {
        return '';
    }

    // 2. 转为字符串，统一处理格式
    let formatted = String(pathStr);

    // 3. 移除开头所有的 /，再统一添加一个 /（确保开头仅有一个 /）
    formatted = '/' + formatted.replace(/^\/+/, '');

    // 4. 移除结尾所有的 /（确保结尾无 /）
    formatted = formatted.replace(/\/+$/, '');

    // 5. 特殊情况：如果处理后只剩一个 /（比如传入的是 '/' 或 '//'），返回空字符串
    return formatted === '/' ? '' : formatted;
});

function get_resources(type, ...sub_paths) {

    // 初始化图片路径数组
    const imagePaths = [];
    // let sub_path = format_sub_path(hexo.theme.config.root);
    // console.log('sub_path', sub_path);
    // console.log('hexo.theme', hexo.theme);
    // console.log('hexo.theme.config', hexo.theme.config);

    [hexo.source_dir, hexo.theme_dir + 'source//'].forEach(dir => {
        // console.log('dir:' + dir)
        for (let i = 0; i < sub_paths.length; i++) {
            const imageDir = dir + sub_paths[i];
            // console.log('imageDir:' + imageDir)

            // 安全检查：目录是否存在
            if (fs.existsSync(imageDir)) {
                // hexo.log.info(`图片目录存在: ${imageDir}`);
                // 读取目录下所有文件
                const files = fs.readdirSync(imageDir, {withFileTypes: true});
                // 筛选图片文件（支持常见格式）
                files.forEach(file => {
                    if (file.isFile() && check_images(file.name, type)) {
                        // imagePaths.push(sub_path + sub_paths[i] + '/' + file.name);
                        imagePaths.push(my_url(sub_paths[i] + '/' + file.name));
                    }
                });
            }
        }
    })
    return imagePaths;

    function check_images(file_name, type) {
        if (type === 'image') {
            return /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(file_name);
        } else {
            return false;
        }
    }
}

//  获取随机图片数据
hexo.extend.helper.register('getRandomImg', () => {
    // console.log(' hexo plugin example');
    // let siteImages = get_resources('image', 'img', 'imgs', 'image', 'images', 'image//bg', 'images//bg')
    const siteImages = get_resources('image', 'image//bg', 'images//bg')
    // return siteImages.length > 0
    //     ? '/' + siteImages[Math.floor(Math.random() * siteImages.length)]
    //     : null;
    return siteImages.length > 0
        ? siteImages[Math.floor(Math.random() * siteImages.length)]
        : null;
})
hexo.extend.filter.register('before_generate', function () {

    // // 定义要扫描的图片目录（可修改为你的目标路径，如 'source/photos'）
    // // const imageDir = path.join(hexo.theme_dir + '//source//img', 'post');
    // // const imageDir = path.join(hexo.source_dir + '/images', 'posts');
    // let image_sub_path = 'images/posts';
    // const imageDir = hexo.source_dir + '/' + image_sub_path;
    // // console.log('imageDir:',imageDir)
    // // 初始化图片路径数组
    // const imagePaths = [];
    //
    // // 安全检查：目录是否存在
    // if (!fs.existsSync(imageDir)) {
    //     hexo.log.warn(`图片目录不存在: ${imageDir}`);
    //
    //
    //     hexo.locals.set('siteImages', imagePaths); // 存储到 locals 对象
    //     return;
    // }
    //
    // // 读取目录下所有文件
    // const files = fs.readdirSync(imageDir, {withFileTypes: true});
    //
    // // console.log('files:',files)
    //
    // // 筛选图片文件（支持常见格式）
    // files.forEach(file => {
    //     // console.log(`${file.name} - ${file.path}`);
    //     if (file.isFile() && /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(file.name)) {
    //         // imagePaths.push('img/post/' + file.name); // 仅存储文件名（如需完整路径可调整）
    //         // imagePaths.push('images/posts/' + file.name); // 仅存储文件名（如需完整路径可调整）
    //         imagePaths.push(image_sub_path + '/' + file.name);
    //     }
    // });


    // const imagePaths = get_resources('image', 'images/posts')
    const imagePaths = get_resources('image', 'image//bg', 'images//bg')
    //  const imagePaths = get_resources('image', 'img', 'imgs', 'image', 'images', 'image//bg', 'images//bg')

    console.log(imagePaths);
    hexo.locals.set('siteImages', imagePaths);
    // D:\projects\qiublog-hexo\qiuhexo-template\themes\qiuhexo\source\images\bg
    // D:\projects\qiublog-hexo\qiuhexo-template\themes\qiuhexo\source//images//bg
    const videoDir = path.join(hexo.theme_dir + '//source', 'video');

    // console.log('imageDir:',imageDir)
    // 初始化图片路径数组
    const videoPaths = [];

    // 安全检查：目录是否存在
    if (!fs.existsSync(videoDir)) {
        hexo.log.warn(`图片目录不存在: ${videoDir}`);
        hexo.locals.set('siteImages', videoPaths); // 存储到 locals 对象
        return;
    }

    // 读取目录下所有文件
    const videos = fs.readdirSync(videoDir, {withFileTypes: true});
    videos.forEach(file => {
        if (file.isFile() && /\.(mp4|webm|ogg)$/i.test(file.name)) {
            videoPaths.push('video/' + file.name); // 仅存储文件名（如需完整路径可调整）
        }
    });


    // 将图片路径数组挂载到 Hexo 的 locals 对象中（模板中通过 site.siteImages 访问）


    hexo.locals.set('videos', videoPaths);
});

