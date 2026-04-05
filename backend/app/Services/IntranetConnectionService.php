<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Cache;

/**
 * Equivalente a lib/conIntranet.php del proyecto legacy.
 *
 * conIntranet.php conectaba a CALDERONAPP con uDigital,
 * llamaba EXEC getUDigital 'Intranet' para obtener credenciales dinámicas,
 * y luego reconectaba con esas credenciales.
 *
 * Este servicio replica ese comportamiento en Laravel:
 * - Cachea las credenciales 30 minutos para no llamar el SP en cada request.
 * - Reconfigura la conexión 'intranet' en runtime con las credenciales reales.
 */
class IntranetConnectionService
{
    private const CACHE_KEY = 'intranet_credentials';
    private const CACHE_TTL = 1800; // 30 minutos

    /**
     * Devuelve la conexión 'intranet' configurada con credenciales dinámicas.
     * Usar: DB::connection('intranet')->...
     */
    public function resolve(): void
    {
        $credentials = Cache::remember(self::CACHE_KEY, self::CACHE_TTL, function () {
            return $this->fetchCredentials();
        });

        if ($credentials) {
            Config::set('database.connections.intranet.username', $credentials['usuario']);
            Config::set('database.connections.intranet.password', $credentials['password']);
            DB::purge('intranet');
        }
    }

    /**
     * Llama EXEC getUDigital 'Intranet' en CALDERONAPP y retorna las credenciales.
     */
    private function fetchCredentials(): ?array
    {
        try {
            $stmt = DB::connection('sqlsrv')
                ->getPdo()
                ->prepare('EXEC getUDigital ?');
            $stmt->execute(['Intranet']);
            $row = $stmt->fetch(\PDO::FETCH_ASSOC);

            if ($row && isset($row['Usuario'], $row['Password'])) {
                return [
                    'usuario'  => $row['Usuario'],
                    'password' => $row['Password'],
                ];
            }
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::warning('IntranetConnectionService: no se pudo obtener credenciales via getUDigital', [
                'error' => $e->getMessage(),
            ]);
        }

        return null;
    }

    /**
     * Invalida el caché de credenciales (útil si cambian las credenciales).
     */
    public function clearCache(): void
    {
        Cache::forget(self::CACHE_KEY);
    }
}
