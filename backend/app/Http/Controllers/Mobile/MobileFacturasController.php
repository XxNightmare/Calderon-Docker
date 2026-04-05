<?php

namespace App\Http\Controllers\Mobile;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MobileFacturasController extends Controller
{
    /**
     * GET /mobile/facturas
     * SP: ws_getFacturas
     */
    public function index(Request $request): JsonResponse
    {
        $session = $request->get('_mobile_session', []);
        $custId  = $session['MM_CustId'] ?? $session['MM_VendedorId'] ?? '';
        $gate    = (int) ($session['MM_Gate'] ?? 1);

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getFacturas ?, ?',
            [$custId, $gate]
        );

        return response()->json(array_map(fn($r) => (array) $r, $rows));
    }

    /**
     * GET /mobile/facturas/{facturaId}
     * SP: ws_getDetalleFactura
     */
    public function show(string $facturaId, Request $request): JsonResponse
    {
        $session = $request->get('_mobile_session', []);
        $custId  = $session['MM_CustId'] ?? $session['MM_VendedorId'] ?? '';

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getDetalleFactura ?, ?',
            [$custId, $facturaId]
        );

        return response()->json(array_map(fn($r) => (array) $r, $rows));
    }

    /**
     * GET /mobile/pedidos
     * SP: ws_getPedidos
     */
    public function pedidos(Request $request): JsonResponse
    {
        $session = $request->get('_mobile_session', []);
        $custId  = $session['MM_CustId'] ?? $session['MM_VendedorId'] ?? '';
        $gate    = (int) ($session['MM_Gate'] ?? 1);

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getPedidos ?, ?',
            [$custId, $gate]
        );

        return response()->json(array_map(fn($r) => (array) $r, $rows));
    }

    /**
     * GET /mobile/backorders
     * SP: ws_getBackOrders
     */
    public function backOrders(Request $request): JsonResponse
    {
        $session = $request->get('_mobile_session', []);
        $custId  = $session['MM_CustId'] ?? $session['MM_VendedorId'] ?? '';

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_getBackOrders ?',
            [$custId]
        );

        return response()->json(array_map(fn($r) => (array) $r, $rows));
    }

    /**
     * GET /mobile/almacenes
     * SP: ws_getAlmacenes
     */
    public function almacenes(): JsonResponse
    {
        $rows = DB::connection('sqlsrv')->select('EXEC ws_getAlmacenes');
        return response()->json(array_map(fn($r) => (array) $r, $rows));
    }

    /**
     * POST /mobile/estado-cuenta/enviar
     * SP: ws_estadoCuentaEnviar
     */
    public function estadoCuentaEnviar(Request $request): JsonResponse
    {
        $request->validate(['custId' => 'required|string']);
        $session = $request->get('_mobile_session', []);

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_estadoCuentaEnviar ?, ?',
            [$request->custId, $session['MM_VendedorId'] ?? $session['MM_Username'] ?? '']
        );

        return response()->json(empty($rows) ? ['respuesta' => 0] : (array) $rows[0]);
    }
}
