# Calderon Docker

Sistema **Calderon Autopartes** containerizado con Docker.

- **Backend**: Laravel 11 + PHP 8.3 + Microsoft SQL Server 2014
- **Frontend**: AngularJS SPA (Altair Admin template)
- **Infraestructura**: Nginx (gateway unificado), Docker Compose

---

## Requisitos previos

| Herramienta | Versión mínima | Descarga |
|---|---|---|
| Docker Desktop | 4.x | https://www.docker.com/products/docker-desktop/ |
| Git | 2.x | https://git-scm.com/ |
| Windows 11 / macOS / Ubuntu | — | — |

> **Windows**: Docker Desktop requiere WSL2. Al instalar, activa la opción _"Install required Windows components for WSL 2"_.

---

## Instalación de Docker Desktop (Windows 11)

1. Descarga Docker Desktop desde https://www.docker.com/products/docker-desktop/
2. Ejecuta el instalador `Docker Desktop Installer.exe`
3. Acepta los términos y marca **"Use WSL 2 instead of Hyper-V"**
4. Reinicia Windows cuando se solicite
5. Abre Docker Desktop y espera a que el motor inicie (ícono verde en la barra de tareas)
6. Verifica la instalación:
   ```bash
   docker --version
   docker compose version
   ```

---

## Configuración inicial

### 1. Clonar el repositorio

```bash
git clone https://github.com/XxNightmare/Calderon-Docker.git
cd Calderon-Docker
```

### 2. Configurar variables de entorno

Copia y edita el archivo de variables Docker:

```bash
cp backend/.env.docker.example backend/.env.docker
```

Edita `backend/.env.docker` con los valores de tu entorno:

```env
# Base de datos SQL Server
DB_HOST=host.docker.internal   # o IP del servidor si está en red local
DB_PASSWORD=tu_password_aqui
DB_LOGIN_PASSWORD=tu_password_sa
```

> **Variables importantes**:
> - `DB_HOST`: Usa `host.docker.internal` si el SQL Server está en la misma máquina Windows
> - Si el SQL Server está en otra máquina vía VPN, ve a la sección [Configuración de red VPN](#configuración-de-red-vpn)

### 3. Levantar los contenedores

```bash
docker compose up -d --build
```

Primera vez tarda ~5-10 minutos (descarga imágenes, instala dependencias PHP).

### 4. Verificar que todo funciona

```bash
docker compose ps
```

Debes ver los 3 contenedores en estado `healthy`:

```
NAME              STATUS
calderon-app      Up (healthy)
calderon-nginx    Up (healthy)
calderon-front    Up (healthy)
```

### 5. Abrir el sistema

Abre tu navegador en: **http://localhost:8080**

---

## Configuración de red VPN

Si el SQL Server está en una red accesible solo por VPN (escenario más común), necesitas configurar un **proxy TCP en Windows** para que Docker pueda alcanzar el servidor.

### Configurar el proxy (una sola vez, requiere Administrador)

Ejecuta el script incluido en el escritorio después de seguir la guía de instalación, **o** ejecuta manualmente como Administrador:

```cmd
REM Reemplaza 192.168.100.9 con la IP real de tu SQL Server
netsh interface portproxy add v4tov4 ^
    listenaddress=0.0.0.0 ^
    listenport=1433 ^
    connectaddress=192.168.100.9 ^
    connectport=1433

netsh advfirewall firewall add rule ^
    name="Docker SQL Proxy 1433" ^
    protocol=TCP dir=in localport=1433 action=allow
```

Para que sea permanente al reiniciar Windows:

```cmd
schtasks /create /tn "DockerSQLProxy" ^
    /tr "netsh interface portproxy add v4tov4 listenaddress=0.0.0.0 listenport=1433 connectaddress=192.168.100.9 connectport=1433" ^
    /sc ONSTART /ru SYSTEM /rl HIGHEST /f
```

---

## Comandos útiles

```bash
# Levantar todo
docker compose up -d

# Detener todo
docker compose down

# Ver logs en tiempo real
docker compose logs -f

# Ver logs de un servicio específico
docker compose logs -f calderon-app

# Reconstruir después de cambios en PHP
docker compose build calderon-app
docker compose up -d calderon-app

# Reconstruir frontend después de cambios en JS/HTML
docker compose build calderon-front
docker compose up -d calderon-front

# Entrar al contenedor PHP
docker exec -it calderon-app bash

# Ejecutar comandos Laravel
docker exec calderon-app php artisan cache:clear
docker exec calderon-app php artisan config:clear

# Ver estado de los contenedores
docker compose ps
```

---

## Estructura del proyecto

```
Calderon-Docker/
├── docker-compose.yml          # Orquestación principal
├── README.md                   # Esta guía
│
├── backend/                    # Laravel 11 API
│   ├── Dockerfile              # PHP 8.3-FPM + ODBC Driver 17
│   ├── .env.docker             # Variables de entorno Docker
│   ├── docker/
│   │   ├── nginx/default.conf  # Config Nginx gateway
│   │   ├── php/php.ini         # Config PHP
│   │   └── entrypoint.sh      # Script de inicio
│   ├── app/
│   │   ├── Http/Controllers/Api/   # Controladores API
│   │   └── Services/               # AuthService, IntranetConnectionService
│   ├── config/
│   │   ├── database.php        # Conexiones SQL Server
│   │   └── cors.php            # CORS configurado
│   └── routes/api.php          # Rutas API
│
└── frontend/                   # AngularJS SPA
    ├── Dockerfile              # Nginx Alpine + envsubst
    ├── docker/
    │   ├── nginx/              # Config Nginx frontend
    │   ├── config.js.template  # Plantilla configuración dinámica
    │   └── entrypoint.sh      # Genera config.js al iniciar
    ├── app/
    │   ├── app.js              # Módulo principal AngularJS
    │   ├── app.states.js       # Rutas/estados UI-Router
    │   └── components/         # Controladores y vistas
    └── bower_components/       # Dependencias (uikit, echarts, etc.)
```

---

## Arquitectura

```
Navegador (localhost:8080)
        │
        ▼
┌─────────────────────┐
│   calderon-nginx    │  ← Gateway unificado (puerto 8080)
│   Nginx 1.27        │
└──────┬──────────────┘
       │
       ├─── /api/* ──────────► calderon-app:9000 (PHP-FPM)
       │                       └── Laravel 11 + SQL Server
       │
       └─── /* ──────────────► calderon-front:80 (Nginx)
                               └── AngularJS SPA
```

**Mismo origen** → las cookies de sesión se envían automáticamente sin problemas de CORS ni SameSite.

---

## Solución de problemas

### El sistema no conecta a SQL Server

1. Verifica que la VPN esté conectada
2. Ejecuta el script de portproxy (ver sección [Configuración de red VPN](#configuración-de-red-vpn))
3. Verifica conectividad desde el contenedor:
   ```bash
   docker exec calderon-app php -r "
   echo fsockopen('host.docker.internal', 1433, \$e, \$m, 5) ? 'OK' : \$m;
   "
   ```

### Docker Desktop no inicia

- Asegúrate de que WSL2 está habilitado:
  ```powershell
  wsl --install
  wsl --set-default-version 2
  ```
- Reinicia el equipo y vuelve a abrir Docker Desktop

### Los contenedores no levantan como `healthy`

```bash
# Ver logs detallados
docker compose logs calderon-app
docker compose logs calderon-nginx

# Reiniciar un servicio específico
docker compose restart calderon-app
```

### El portproxy deja de funcionar después de reiniciar

El portproxy no es permanente por defecto. Ejecuta nuevamente el script o usa el script `DockerSQLProxy-Instalar.bat` que se creó en tu Escritorio.

---

## Notas técnicas

- **SQL Server 2014**: El Dockerfile usa ODBC Driver 17 (no 18) + parche OpenSSL para soportar TLS 1.0
- **Sesiones**: Las rutas `/api/*` incluyen `StartSession` middleware para mantener sesión PHP entre requests
- **Frontend**: El `config.js` se genera dinámicamente al iniciar el contenedor usando `envsubst` con las variables de entorno definidas en docker-compose.yml
