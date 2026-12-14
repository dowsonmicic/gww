#!/bin/bash
# ============================================================
# GWW 后端一键部署脚本（PM2 方式）
#
# 使用方法（在服务器 /opt/gww 目录执行）：
#   1. 将本脚本、server-1.0.0.jar、ecosystem.config.js 上传到 /opt/gww/
#   2. 创建 /opt/gww/.env 文件（参考 .env.example，填入生产配置）
#   3. bash deploy.sh
#
# 脚本功能：
#   - 校验 JDK、PM2、MySQL、jar、.env 是否就绪
#   - 创建媒体目录和日志目录
#   - 启动/重启 PM2 进程
#   - 保存进程列表（开机自启需先执行 pm2 startup）
# ============================================================

set -e

APP_DIR="/opt/gww"
JAR_FILE="$APP_DIR/server-1.0.0.jar"
ENV_FILE="$APP_DIR/.env"
ECO_FILE="$APP_DIR/ecosystem.config.js"
MEDIA_PUBLIC_ROOT="/www/gww-media/public"
MEDIA_PRIVATE_ROOT="/www/gww-media/private"
LOG_DIR="$APP_DIR/logs"
PM2_APP_NAME="gww-backend"

echo "========== GWW 后端部署开始 =========="

# 从 .env 读取 MySQL 配置
if [ -f "$ENV_FILE" ]; then
    DB_URL=$(grep -E "^DB_URL=" "$ENV_FILE" | head -1 | cut -d= -f2-)
    DB_USERNAME=$(grep -E "^DB_USERNAME=" "$ENV_FILE" | head -1 | cut -d= -f2-)
    DB_PASSWORD=$(grep -E "^DB_PASSWORD=" "$ENV_FILE" | head -1 | cut -d= -f2-)
fi

# 1. 检查 JDK
if ! command -v java &> /dev/null; then
    echo "[ERROR] 未检测到 Java，请先安装 JDK 17+"
    exit 1
fi
JAVA_VERSION=$(java -version 2>&1 | head -n 1)
echo "[OK] Java 版本: $JAVA_VERSION"

# 2. 检查 PM2
if ! command -v pm2 &> /dev/null; then
    echo "[ERROR] 未检测到 PM2，请先执行: npm i -g pm2"
    exit 1
fi
echo "[OK] PM2 已安装"

# 3. 检查 MySQL 连接
echo "[INFO] 检查 MySQL 连接..."
DB_HOST=$(echo "$DB_URL" | sed -n 's/.*\/\/\([^:]*\):.*/\1/p')
DB_PORT=$(echo "$DB_URL" | sed -n 's/.*:\([0-9]*\)\/.*/\1/p')
DB_HOST=${DB_HOST:-127.0.0.1}
DB_PORT=${DB_PORT:-3306}

# 3.1 检查端口是否监听
if command -v netstat &> /dev/null; then
    if ! netstat -tlnp 2>/dev/null | grep -q ":${DB_PORT} "; then
        echo "[WARN] MySQL 端口 ${DB_PORT} 未监听，尝试启动 MySQL..."
        # 宝塔面板 MySQL 服务名通常为 mysqld
        if command -v systemctl &> /dev/null; then
            systemctl start mysqld 2>/dev/null || systemctl start mysql 2>/dev/null || true
            sleep 3
        elif command -v service &> /dev/null; then
            service mysqld start 2>/dev/null || service mysql start 2>/dev/null || true
            sleep 3
        fi
        if ! netstat -tlnp 2>/dev/null | grep -q ":${DB_PORT} "; then
            echo "[ERROR] MySQL 未启动且自动启动失败，请手动启动："
            echo "        宝塔面板: 软件商店 -> MySQL -> 启动"
            echo "        命令行: systemctl start mysqld"
            exit 1
        fi
    fi
elif command -v ss &> /dev/null; then
    if ! ss -tlnp 2>/dev/null | grep -q ":${DB_PORT} "; then
        echo "[WARN] MySQL 端口 ${DB_PORT} 未监听，尝试启动 MySQL..."
        systemctl start mysqld 2>/dev/null || systemctl start mysql 2>/dev/null || true
        sleep 3
    fi
fi
echo "[OK] MySQL 端口 ${DB_PORT} 已监听"

# 3.2 检查数据库连通性（优先用 mysql 客户端，否则跳过）
if command -v mysql &> /dev/null && [ -n "$DB_USERNAME" ]; then
    if mysql -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USERNAME" -p"$DB_PASSWORD" -e "SELECT 1" &> /dev/null; then
        echo "[OK] MySQL 连接成功 (${DB_HOST}:${DB_PORT})"
    else
        echo "[ERROR] MySQL 连接失败，请检查 .env 中的 DB_USERNAME / DB_PASSWORD"
        exit 1
    fi
else
    echo "[WARN] 未安装 mysql 客户端，跳过数据库连通性测试（仅端口检查）"
fi

# 4. 检查 jar 包
if [ ! -f "$JAR_FILE" ]; then
    echo "[ERROR] 未找到 jar 包: $JAR_FILE"
    exit 1
fi
echo "[OK] jar 包存在: $JAR_FILE"

# 5. 检查 .env
if [ ! -f "$ENV_FILE" ]; then
    echo "[ERROR] 未找到 .env 文件: $ENV_FILE"
    echo "请参考 .env.example 创建并填入生产配置"
    exit 1
fi
echo "[OK] .env 文件存在"

# 6. 检查 ecosystem.config.js
if [ ! -f "$ECO_FILE" ]; then
    echo "[ERROR] 未找到 ecosystem.config.js: $ECO_FILE"
    exit 1
fi
echo "[OK] ecosystem.config.js 存在"

# 7. 创建媒体目录
mkdir -p "$MEDIA_PUBLIC_ROOT"
mkdir -p "$MEDIA_PRIVATE_ROOT"
chmod -R 755 /www/gww-media
echo "[OK] 媒体目录已创建: $MEDIA_PUBLIC_ROOT, $MEDIA_PRIVATE_ROOT"

# 8. 创建日志目录
mkdir -p "$LOG_DIR"
echo "[OK] 日志目录已创建: $LOG_DIR"

# 9. 启动或重启 PM2 进程
cd "$APP_DIR"
if pm2 list | grep -q "$PM2_APP_NAME"; then
    echo "[INFO] 检测到已存在的进程，执行重启..."
    pm2 restart "$PM2_APP_NAME"
else
    echo "[INFO] 首次启动进程..."
    pm2 start "$ECO_FILE"
fi

# 10. 保存进程列表
pm2 save
echo "[OK] 进程列表已保存"

# 11. 等待启动并显示状态
sleep 5
echo ""
echo "========== 进程状态 =========="
pm2 list
echo ""
echo "========== 最近日志 =========="
pm2 logs "$PM2_APP_NAME" --lines 20 --nostream

echo ""
echo "========== 部署完成 =========="
echo "查看日志: pm2 logs $PM2_APP_NAME"
echo "重启服务: pm2 restart $PM2_APP_NAME"
echo "停止服务: pm2 stop $PM2_APP_NAME"
echo ""
echo "如需开机自启，请先执行: pm2 startup"
echo "然后按提示复制粘贴命令执行，最后 pm2 save"
echo ""
echo "MySQL 管理（宝塔）:"
echo "  启动: systemctl start mysqld"
echo "  停止: systemctl stop mysqld"
echo "  状态: systemctl status mysqld"

