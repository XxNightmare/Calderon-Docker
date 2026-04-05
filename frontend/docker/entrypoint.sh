#!/bin/sh
# =============================================================================
# Entrypoint — calderon-front
# Genera app/config.js desde el template usando variables de entorno
# =============================================================================

set -e

# Valores por defecto (para desarrollo local sin docker-compose)
: "${API_BASE_URL:=http://localhost:8080/api/server}"
: "${MOBILE_BASE_URL:=http://localhost:8080/mobile}"
: "${APP_VERSION:=2.0.0}"

echo "==> Generando app/config.js..."
echo "    API_BASE_URL    = $API_BASE_URL"
echo "    MOBILE_BASE_URL = $MOBILE_BASE_URL"
echo "    APP_VERSION     = $APP_VERSION"

envsubst '${API_BASE_URL} ${MOBILE_BASE_URL} ${APP_VERSION}' \
    < /etc/nginx/templates/config.js.template \
    > /usr/share/nginx/html/app/config.js

echo "==> config.js generado correctamente."
echo "==> Iniciando Nginx..."

exec "$@"
