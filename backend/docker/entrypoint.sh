#!/bin/sh
# =============================================================================
# Entrypoint — calderon-laravel
# Ejecuta tareas de inicialización antes de arrancar PHP-FPM
# =============================================================================

set -e

echo "==> Limpiando caché de configuración..."
php artisan config:clear   2>/dev/null || true
php artisan route:clear    2>/dev/null || true
php artisan view:clear     2>/dev/null || true

echo "==> Optimizando para producción..."
php artisan config:cache   2>/dev/null || true
php artisan route:cache    2>/dev/null || true

echo "==> Verificando directorios de storage..."
mkdir -p storage/framework/sessions \
         storage/framework/views \
         storage/framework/cache/data \
         storage/logs

chown -R www-data:www-data storage bootstrap/cache
chmod -R 775 storage bootstrap/cache

echo "==> Iniciando PHP-FPM..."
exec "$@"
