# syntax=docker/dockerfile:1
# =============================================================================
# calderon-front — AngularJS SPA servida por Nginx
# Usa envsubst para inyectar la URL del API en tiempo de arranque
# Compatible con Linux/Ubuntu (Alpine base — imagen mínima)
# =============================================================================

FROM nginx:1.27-alpine AS production

LABEL maintainer="Calderon Autopartes"
LABEL description="calderon-front AngularJS SPA — Nginx"

# ---------------------------------------------------------------------------
# 1. Herramientas: gettext provee envsubst para sustituir variables de entorno
# ---------------------------------------------------------------------------
RUN apk add --no-cache gettext

# ---------------------------------------------------------------------------
# 2. Copiar archivos estáticos de la SPA
# ---------------------------------------------------------------------------
COPY --chown=nginx:nginx . /usr/share/nginx/html

# ---------------------------------------------------------------------------
# 3. Configuración Nginx personalizada
# ---------------------------------------------------------------------------
COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf

# Eliminar la config por defecto de nginx que viene en la imagen base
RUN rm -f /etc/nginx/conf.d/default.conf.bak 2>/dev/null || true

# ---------------------------------------------------------------------------
# 4. Template de config.js — envsubst sustituye las variables en arranque
#    El archivo template REEMPLAZA app/config.js en el entrypoint
# ---------------------------------------------------------------------------
COPY docker/nginx/config.js.template /etc/nginx/templates/config.js.template

# ---------------------------------------------------------------------------
# 5. Script de entrypoint — genera config.js desde el template
# ---------------------------------------------------------------------------
COPY docker/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 80

ENTRYPOINT ["/entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
