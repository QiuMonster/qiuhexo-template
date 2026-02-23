// const mysql = require('mysql2/promise');
// // import mysql from 'mysql2/promise'
//
// window.onload = function() {
//     console.log('db init  over');
// };
//
// var data=null
// function getData(){
//     return data
// }
//   async function queryData() {
//     try {
//         // 创建数据库连接
//         const connection = await mysql.createConnection({
//             host: 'localhost',
//             user: 'root',
//             password: 'root',
//             database: 'liekkas_blog'
//         });
//
//         // 执行查询
//         const [rows] = await connection.execute("SELECT * FROM blog where bid='blog_nGNpNPmbRf_dfef9025_2dec_43c2_84f7_e094ba600b3d'");
//
//         // 打印查询结果
//         console.log('查询结果:', rows);
//         data=rows
//         // 关闭连接
//         await connection.end();
//         return rows;
//     } catch (error) {
//         console.error('查询出错:', error);
//     }
// }
//
// // // 调用查询函数
// // queryData();
//
// // export default {queryData,getData};
// // module.exports = {queryData,getData};


function queryData() {
    let data=null
    fetch('http://localhost:3000/api/hello').then(res => {
         data = res.json()
        console.log('inner data:', data)
        // return data
    })
    // let data = [
    //     {
    //         "bid": "blog_nGNpNPmbRf_dfef9025_2dec_43c2_84f7_e094ba600b3d",
    //         "title": "Hello World",
    //         "content": "<p>Hello World</p>",
    //         "date": "2023-05-01 00:00:00",
    //         "tags": "Hello World",
    //         "categories": "Hello World",
    //         "comments": "Hello World",
    //         "views": "Hello World",
    //         "likes": "Hello World",
    //     }
    // ]
    console.log('outer data:', data)
    // return data
}
