# syntax=docker/dockerfile:1
# =============================================================================
# calderon-laravel — PHP 8.3 FPM + Microsoft ODBC Driver 17 para SQL Server
#
# Base: Debian 11 (Bullseye) — requerida para ODBC Driver 17
# ODBC Driver 17: soporta TLS 1.0 / 1.1 / 1.2 (necesario para SQL Server 2008-2019)
# ODBC Driver 18: solo TLS 1.2 / 1.3 — incompatible con SQL Server antiguo
# =============================================================================

FROM php:8.3-fpm-bullseye AS base

LABEL maintainer="Calderon Autopartes"
LABEL description="calderon-laravel Backend API — PHP 8.3 FPM + ODBC 17"

# ---------------------------------------------------------------------------
# 1. Dependencias del sistema
# ---------------------------------------------------------------------------
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    curl \
    unzip \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    libzip-dev \
    libicu-dev \
    apt-transport-https \
    gnupg2 \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# ---------------------------------------------------------------------------
# 2. Microsoft ODBC Driver 17 para SQL Server (Debian 11 / Bullseye)
#    Driver 17: soporta TLS 1.0/1.1/1.2 — compatible con SQL Server 2008+
#    Driver 18: solo TLS 1.2/1.3 — NO compatible con SQL Server antiguo
# ---------------------------------------------------------------------------
RUN curl -fsSL https://packages.microsoft.com/keys/microsoft.asc \
        | gpg --dearmor -o /usr/share/keyrings/microsoft-prod.gpg \
    && echo "deb [arch=amd64,arm64 signed-by=/usr/share/keyrings/microsoft-prod.gpg] \
        https://packages.microsoft.com/debian/11/prod bullseye main" \
        > /etc/apt/sources.list.d/mssql-release.list \
    && apt-get update \
    && ACCEPT_EULA=Y apt-get install -y --no-install-recommends \
        msodbcsql17 \
        unixodbc-dev \
    && rm -rf /var/lib/apt/lists/* \
    # Parche OpenSSL: permitir TLS 1.0/1.1 para SQL Server antiguo (2008-2016)
    # Debian Bullseye deshabilita TLS < 1.2 por defecto — revertir para compatibilidad
    && sed -i \
        -e 's/MinProtocol = TLSv1\.2/MinProtocol = TLSv1/g' \
        -e 's/CipherString = DEFAULT@SECLEVEL=2/CipherString = DEFAULT@SECLEVEL=0/g' \
        /etc/ssl/openssl.cnf \
    # Configurar ODBC para usar la config openssl del sistema
    && echo "OPENSSL_CONF=/etc/ssl/openssl.cnf" >> /etc/environment

# ---------------------------------------------------------------------------
# 3. Extensiones PHP
# ---------------------------------------------------------------------------
RUN docker-php-ext-install \
    pdo \
    mbstring \
    exif \
    pcntl \
    bcmath \
    gd \
    zip \
    intl \
    opcache

# Extensiones SQL Server vía PECL (compatibles con Driver 17 y 18)
RUN pecl install sqlsrv pdo_sqlsrv \
    && docker-php-ext-enable sqlsrv pdo_sqlsrv

# ---------------------------------------------------------------------------
# 4. Configuración PHP (opcache + ajustes de producción)
# ---------------------------------------------------------------------------
COPY docker/php/php.ini /usr/local/etc/php/conf.d/calderon.ini

# ---------------------------------------------------------------------------
# 5. Composer 2
# ---------------------------------------------------------------------------
COPY --from=composer:2.8 /usr/bin/composer /usr/bin/composer

# ---------------------------------------------------------------------------
# 6. Código de la aplicación
# ---------------------------------------------------------------------------
WORKDIR /var/www/html

# Copiar archivos de Composer primero para aprovechar el cache de capas
COPY composer.json composer.lock ./

RUN composer install \
    --no-dev \
    --no-interaction \
    --no-progress \
    --optimize-autoloader \
    --no-scripts

# Copiar el resto de la aplicación
COPY . .

# ---------------------------------------------------------------------------
# 7. Permisos — storage y bootstrap/cache deben ser escribibles por www-data
# ---------------------------------------------------------------------------
RUN chown -R www-data:www-data /var/www/html \
    && chmod -R 775 /var/www/html/storage \
    && chmod -R 775 /var/www/html/bootstrap/cache

# Descubrir paquetes (ignora errores si no hay .env todavía)
RUN php artisan package:discover --ansi 2>/dev/null || true

# ---------------------------------------------------------------------------
# 8. Entrypoint — limpia caché de configuración al arrancar
# ---------------------------------------------------------------------------
COPY docker/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 9000

ENTRYPOINT ["/entrypoint.sh"]
CMD ["php-fpm"]
