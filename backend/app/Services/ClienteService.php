<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;

class ClienteService
{
    /**
     * Establece el CustId activo en sesión (vendedor seleccionando cliente).
     * SP: ws_setCustId
     */
    public function setCustId(string $custId): array
    {
        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_setCustId ?',
            [$custId]
        );

        if (!empty($rows)) {
            $row = (array) $rows[0];
            Session::put('MM_CustId',  $row['CustId']    ?? $custId);
            Session::put('MM_Factor',  $row['FactorTC']  ?? '1');
            Session::put('MM_Moneda',  $row['Moneda']    ?? 'MXN');
            Session::put('MM_ListaP',  $row['ListaPrecios'] ?? '');
        }

        return empty($rows) ? [] : (array) $rows[0];
    }

    /**
     * Datos del cliente activo.
     * SP: ws_getCliente
     */
    public function getCliente(string $custId): array
    {
        // SP real: ws_getDatosCliente(@Custid, @gate)
        $gate = (int) Session::get('MM_Gate', 1);
        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getDatosCliente ?, ?',
            [$custId, $gate]
        );

        return empty($rows) ? [] : (array) $rows[0];
    }

    /**
     * Lista de clientes según gate del vendedor/supervisor.
     * SP: ws_getClientes
     */
    public function getClientes(string $filtro = ''): array
    {
        // SP: ws_getClientes(@UserName, @Gate)
        $gate   = (int) Session::get('MM_Gate', 1);
        $userId = Session::get('MM_VendedorId') ?? Session::get('MM_SupervisorId') ?? Session::get('MM_Username');

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getClientes ?, ?',
            [$userId, $gate]
        );

        return array_map(fn($r) => (array) $r, $rows);
    }

    /**
     * Mis datos del cliente (perfil).
     * SP: ws_getMisDatos
     */
    public function getMisDatos(string $custId): array
    {
        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getMisDatos ?',
            [$custId]
        );

        return empty($rows) ? [] : (array) $rows[0];
    }

    /**
     * Actualiza datos del perfil cliente.
     * SP: ws_setMisDatos
     */
    public function setMisDatos(array $data): array
    {
        $custId = Session::get('MM_CustId', '');

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_setMisDatos ?, ?, ?, ?, ?',
            [
                $custId,
                $data['nombre']    ?? '',
                $data['telefono']  ?? '',
                $data['direccion'] ?? '',
                $data['correo']    ?? '',
            ]
        );

        return empty($rows) ? [] : (array) $rows[0];
    }

    /**
     * Estado de cuenta del cliente.
     * SP: ws_getEstadoCuenta
     */
    public function getEstadoCuenta(string $custId): array
    {
        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getEstadoCuenta ?',
            [$custId]
        );

        return array_map(fn($r) => (array) $r, $rows);
    }
}
