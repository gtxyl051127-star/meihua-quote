/* ==========================================================================
 * 后端地址配置（部署到 GitHub Pages / 任何静态托管时必须改这里）
 * --------------------------------------------------------------------------
 * 留空 ''  = 同源：前端和接口由同一个服务提供（node server.js 一起发），
 *            本地开发、局域网、自建服务器都走这条，不用改。
 * 填地址   = 前后端分离：前端在 GitHub Pages，接口在别的域名上，
 *            例如 'https://meihualong.serveousercontent.com'（结尾不要带 /）。
 *
 * 改完保存、提交、等 GitHub Pages 重新发布即可，不用改别的文件。
 * 临时指向别的后端也可以不改这个文件，在网址后加 ?api= 即可：
 *   https://你的用户名.github.io/仓库名/?api=https://meihualong.serveousercontent.com
 * ========================================================================== */
window.PLUM_CONFIG = {
  // 这个文件只在「页面被放到纯静态托管」时才起作用（GitHub Pages / Netlify 等）。
  // 那时页面本身没有接口，只能靠这个地址找后端 —— 所以填的是固定域名。
  //
  // 现在用的是 serveo 固定子域（0 元，地址永久不变）：
  //   https://meihualong.serveousercontent.com
  //     -> ssh -R meihualong:80:127.0.0.1:8080 serveo.net
  //     -> 本机 node server.js（127.0.0.1:8080）
  //
  // 换子域：双击「长期地址配置.bat」，选 A 时输入新名字，脚本会自动改这一行并推送。
  //
  // 如果页面是由后端自己发出来的（serveo 域名本身、局域网 IP、本机 8080），
  // app.js 会直接走同源，根本不看这一行，所以这里填什么都不影响那些入口。
  apiBase: 'https://meihualong.serveousercontent.com'
};
