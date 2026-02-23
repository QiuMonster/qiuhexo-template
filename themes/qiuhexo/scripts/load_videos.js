// 加载静态资源
const fs = require('fs');
const path = require('path');

function get_resources(type, ...sub_paths) {

    // 初始化图片路径数组
    const imagePaths = [];
    [hexo.source_dir, hexo.theme_dir+'source//'].forEach(dir => {
        console.log('dir:'+dir)
        for (let i = 0; i < sub_paths.length; i++) {
            const imageDir = dir + sub_paths[i];
            console.log('imageDir:' + imageDir)

            // 安全检查：目录是否存在
            if (fs.existsSync(imageDir)) {
                // hexo.log.info(`图片目录存在: ${imageDir}`);
                // 读取目录下所有文件
                const files = fs.readdirSync(imageDir, {withFileTypes: true});
                // 筛选图片文件（支持常见格式）
                files.forEach(file => {
                    if (file.isFile() && check_images(file.name, type)) {
                        imagePaths.push(sub_paths[i] + '/' + file.name);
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
    const siteImages = get_resources('image','image//bg', 'images//bg')
    return siteImages.length > 0
        ? '/' + siteImages[Math.floor(Math.random() * siteImages.length)]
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
    const imagePaths = get_resources('image','image//bg', 'images//bg')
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

