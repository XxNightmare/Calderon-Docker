<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;

class DashboardService
{
    /**
     * Datos del dashboard según el perfil/gate del usuario activo.
     * SP: ws_getInicio (o equivalente por perfil)
     */
    public function getInicio(): array
    {
        $gate   = (int) Session::get('MM_Gate', 1);
        $userId = $this->getUserId();

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getInicio ?, ?',
            [$userId, $gate]
        );

        return array_map(fn($r) => (array) $r, $rows);
    }

    /**
     * KPIs de ventas para vendedor/supervisor/gerente/director.
     * SP: ws_getKPIs
     */
    public function getKPIs(string $periodo = 'mes'): array
    {
        $gate   = (int) Session::get('MM_Gate', 1);
        $userId = $this->getUserId();

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getKPIs ?, ?, ?',
            [$userId, $gate, $periodo]
        );

        return array_map(fn($r) => (array) $r, $rows);
    }

    /**
     * Notificaciones / alertas del usuario.
     * SP: ws_getNotificaciones
     */
    public function getNotificaciones(): array
    {
        $userId = $this->getUserId();

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getNotificaciones ?',
            [$userId]
        );

        return array_map(fn($r) => (array) $r, $rows);
    }

    private function getUserId(): string
    {
        return Session::get('MM_CustId')
            ?? Session::get('MM_VendedorId')
            ?? Session::get('MM_SupervisorId')
            ?? Session::get('MM_GerenteId')
            ?? Session::get('MM_DirectorId')
            ?? Session::get('MM_Username', '');
    }
}
