<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\ApiCalderonClient;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Productos con aplicación TecDoc / catálogo de autopartes.
 * Cubre: getAplicacion, getModelosAplicacion, getMotorAplicacion,
 *        getCatalogo, getProductosRelacionados, BuscarProductos,
 *        getDetalleProducto, getInformacionProducto, ValidaProducto,
 *        autocompletarCodigos, rProductos, removeReference
 */
class CatalogoController extends Controller
{
    public function __construct(private ApiCalderonClient $api) {}

    private function sp(string $sp, array $params = []): array
    {
        $placeholders = implode(', ', array_fill(0, count($params), '?'));
        $sql = $placeholders ? "EXEC {$sp} {$placeholders}" : "EXEC {$sp}";
        $rows = DB::connection('sqlsrv')->select($sql, $params);
        return array_map(fn($r) => (array) $r, $rows);
    }

    /** GET /api/catalogo/aplicacion?invtId= */
    public function getAplicacion(Request $request): JsonResponse
    {
        $request->validate(['invtId' => 'required|string']);
        $custId = session('MM_CustId', '');
        $gate   = (int) session('MM_Gate', 1);
        return response()->json($this->api->get("/aplicacion/{$request->invtId}?custId={$custId}&gate={$gate}"));
    }

    /** GET /api/catalogo/modelos?invtId= */
    public function getModelosAplicacion(Request $request): JsonResponse
    {
        $request->validate(['invtId' => 'required|string']);
        return response()->json($this->api->get("/aplicacion/{$request->invtId}/modelos"));
    }

    /** GET /api/catalogo/motor?invtId= */
    public function getMotorAplicacion(Request $request): JsonResponse
    {
        $request->validate(['invtId' => 'required|string']);
        return response()->json($this->api->get("/aplicacion/{$request->invtId}/motor"));
    }

    /** GET /api/catalogo?q= */
    public function getCatalogo(Request $request): JsonResponse
    {
        $filter = $request->query() ? '?' . http_build_query($request->query()) : '';
        return response()->json($this->api->get('/catalogo', $filter));
    }

    /** GET /api/catalogo/relacionados/{invtId} */
    public function getProductosRelacionados(string $invtId): JsonResponse
    {
        $custId = session('MM_CustId', '');
        return response()->json($this->api->get("/productos/{$invtId}/relacionados?custId={$custId}"));
    }

    /** GET /api/catalogo/buscar?q= */
    public function buscarProductos(Request $request): JsonResponse
    {
        $request->validate(['q' => 'required|string|min:2']);
        $custId = session('MM_CustId', '');
        $gate   = (int) session('MM_Gate', 1);
        return response()->json($this->api->get('/productos', '?q=' . urlencode($request->q) . "&custId={$custId}&gate={$gate}"));
    }

    /** GET /api/catalogo/detalle/{invtId} */
    public function getDetalleProducto(string $invtId): JsonResponse
    {
        $custId = session('MM_CustId', '');
        return response()->json($this->api->get("/productos/{$invtId}/detalle?custId={$custId}"));
    }

    /** GET /api/catalogo/informacion/{invtId} */
    public function getInformacionProducto(string $invtId): JsonResponse
    {
        return response()->json($this->api->get("/productos/{$invtId}/informacion"));
    }

    /** GET /api/catalogo/valida/{invtId} */
    public function validaProducto(string $invtId): JsonResponse
    {
        $custId = session('MM_CustId', '');
        // SP real: ws_validaProducto (minúscula)
        $rows = $this->sp('ws_validaProducto', [$invtId, $custId]);
        return response()->json($rows[0] ?? ['valido' => false]);
    }

    /** GET /api/catalogo/autocompletar?q= */
    public function autocompletarCodigos(Request $request): JsonResponse
    {
        $request->validate(['q' => 'required|string|min:2']);
        return response()->json($this->api->get('/productos/autocompletar', '?q=' . urlencode($request->q)));
    }

    /** GET /api/catalogo/recientes */
    public function rProductos(): JsonResponse
    {
        $custId = session('MM_CustId', '');
        return response()->json($this->sp('ws_rProductos', [$custId]));
    }

    /** DELETE /api/catalogo/referencia */
    public function removeReference(Request $request): JsonResponse
    {
        $request->validate(['invtId' => 'required|string']);
        $rows = $this->sp('ws_removeReference', [session('MM_Username'), $request->invtId]);
        return response()->json($rows[0] ?? ['respuesta' => 1]);
    }
}
