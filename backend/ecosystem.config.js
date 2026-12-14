/**
 * PM2 部署配置 — GWW 后端（Spring Boot）
 *
 * 使用前提：
 *   1. 服务器已安装 PM2（npm i -g pm2）
 *   2. 服务器已安装 JDK 17+（java -version 可验证）
 *   3. jar 包位于 /opt/gww/server-1.0.0.jar
 *   4. 环境变量位于 /opt/gww/.env
 *
 * 启动：
 *   cd /opt/gww
 *   pm2 start ecosystem.config.js
 *   pm2 save            # 保存进程列表，配合 pm2 startup 实现开机自启
 *
 * 管理：
 *   pm2 list
 *   pm2 logs gww-backend
 *   pm2 restart gww-backend
 *   pm2 stop gww-backend
 *   pm2 delete gww-backend
 *
 * 说明：
 *   - PM2 不会自动读取 .env，通过 env_file 加载（PM2 5.x 支持）。
 *     若 PM2 版本较低不支持 env_file，请改用：
 *     set -a && source /opt/gww/.env && set +a && pm2 start ecosystem.config.js
 *   - max_memory_restart 监控进程 RSS，Java 超出 500MB 自动重启，防止内存泄漏。
 *   - autorestart: true 确保进程异常退出后自动拉起。
 */
module.exports = {
  apps: [
    {
      name: 'gww-backend',
      script: 'java',
      args: [
        '-Xms128m',
        '-Xmx384m',
        '-jar',
        '/opt/gww/server-1.0.0.jar',
        '--spring.profiles.active=prod',
        '--spring.flyway.enabled=false',
      ],
      cwd: '/opt/gww',
      // 从 .env 文件加载环境变量（PM2 5.x+ 支持）
      env_file: '/opt/gww/.env',
      // 进程级环境变量（会覆盖 .env 中同名变量）
      env: {
        SPRING_PROFILES_ACTIVE: 'prod',
      },
      // 进程守护
      autorestart: true,
      max_restarts: 10,
      restart_delay: 5000,
      // 内存超限自动重启（Java 进程 RSS 超过 500MB）
      max_memory_restart: '500M',
      // 日志
      error_file: '/opt/gww/logs/error.log',
      out_file: '/opt/gww/logs/out.log',
      merge_logs: true,
      time: true,
      // Java 不是 Node 脚本，不使用 interpreter
      interpreter: 'none',
    },
  ],
};
