<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Migrado desde libs/serverClientes.php
 * Aclaraciones, tickets de soporte, facturas, rastreo de guías.
 */
class AclaracionesController extends Controller
{
    private function sp(string $name, array $params = [], string $conn = 'sqlsrv'): array
    {
        $ph  = implode(', ', array_fill(0, count($params), '?'));
        $sql = $ph ? "EXEC {$name} {$ph}" : "EXEC {$name}";
        return array_map(fn($r) => (array) $r, DB::connection($conn)->select($sql, $params));
    }

    /** GET /api/aclaraciones/clientes */
    public function getAtencionClientes(): JsonResponse
    {
        $gate = (int) session('MM_Gate', 1);
        $user = session('MM_Username', '');
        return response()->json($this->sp('ws_atencionClientes', [$user, $gate]));
    }

    /** GET /api/aclaraciones/detalle?idHeader= */
    public function getDetalleTicket(Request $request): JsonResponse
    {
        $request->validate(['idHeader' => 'required']);
        return response()->json($this->sp('ws_getDetalleTicketAclaracion', [$request->idHeader]));
    }

    /** GET /api/aclaraciones/tickets */
    public function getSeguimientoTickets(): JsonResponse
    {
        $user   = session('MM_Username', '');
        $perfil = (int) session('MM_Perfil', 1);
        return response()->json($this->sp('ws_seguimientoTickets', [$user, $perfil]));
    }

    /** GET /api/aclaraciones/tickets-agrupados?idHeaderGuia= */
    public function getTicketsAgrupados(Request $request): JsonResponse
    {
        $custId = session('MM_CustId', '');
        return response()->json($this->sp('ws_ticketsAgrupados', [$custId, $request->get('idHeaderGuia', '')]));
    }

    /** GET /api/aclaraciones/imagenes?idDetail= */
    public function getImagenes(Request $request): JsonResponse
    {
        $request->validate(['idDetail' => 'required']);
        $custId = session('MM_CustId', '');
        $gate   = (int) session('MM_Gate', 1);
        return response()->json($this->sp('ws_getAclaracionesImagenes', [$custId, $request->idDetail, $gate]));
    }

    /** POST /api/aclaraciones/guardar */
    public function saveAclaracion(Request $request): JsonResponse
    {
        $request->validate([
            'factura'     => 'required|string',
            'comentarios' => 'nullable|string',
            'rguia'       => 'nullable|string',
        ]);
        $rows = $this->sp('ws_saveAclaracion', [
            session('MM_CustId', ''),
            $request->factura,
            session('MM_Username', ''),
            $request->get('comentarios', ''),
            $request->get('detalle', ''),
            $request->get('rguia', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    /** GET /api/aclaraciones/facturas-vencidas */
    public function getFacturasVencidas(): JsonResponse
    {
        $custId = session('MM_CustId', '');
        return response()->json($this->sp('ws_getFacturasVencidas', [$custId]));
    }

    /** GET /api/aclaraciones/rally?periodo= */
    public function getRallyFactura(Request $request): JsonResponse
    {
        $user   = session('MM_VendedorId') ?? session('MM_Username', '');
        $perfil = (int) session('MM_Perfil', 1);
        return response()->json($this->sp('ws_rallyFactura', [$user, $perfil, $request->get('periodo', date('Y-m'))]));
    }

    /** GET /api/aclaraciones/per */
    public function getPerAclaraciones(): JsonResponse
    {
        $custId = session('MM_CustId', '');
        return response()->json($this->sp('ws_getPerAclaraciones', [$custId]));
    }
}
