<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Cubre acciones de ventas / reportes del server.php original:
 * getVendedores, getVentasYear, getVentasYearGerente, getJefaturas,
 * setVendedorId, setJefeId, getMenuSideBar, cargaMenuUser, guardaAtencion,
 * getMensajes, getPreferencias, acceptLegals, setDispositivo
 */
class VentasController extends Controller
{
    private function sp(string $sp, array $params = []): array
    {
        $placeholders = implode(', ', array_fill(0, count($params), '?'));
        $sql = $placeholders ? "EXEC {$sp} {$placeholders}" : "EXEC {$sp}";
        $rows = DB::connection('sqlsrv')->select($sql, $params);
        return array_map(fn($r) => (array) $r, $rows);
    }

    /** GET /api/vendedores */
    public function getVendedores(): JsonResponse
    {
        return response()->json($this->sp('ws_getVendedores', [session('MM_Username')]));
    }

    /** GET /api/ventas/year?periodo= */
    public function getVentasYear(Request $request): JsonResponse
    {
        $gate   = (int) session('MM_Gate', 1);
        $userId = session('MM_VendedorId') ?? session('MM_Username');
        return response()->json($this->sp('ws_getVentasYear', [$userId, $gate, $request->get('periodo', date('Y'))]));
    }

    /** GET /api/ventas/year-gerente?periodo= */
    public function getVentasYearGerente(Request $request): JsonResponse
    {
        $userId = session('MM_GerenteId') ?? session('MM_Username');
        return response()->json($this->sp('ws_getVentasYearGerente', [$userId, $request->get('periodo', date('Y'))]));
    }

    /** GET /api/jefaturas */
    public function getJefaturas(): JsonResponse
    {
        return response()->json($this->sp('ws_getJefaturas', [session('MM_Username')]));
    }

    /** POST /api/jefaturas/set */
    public function setJefeId(Request $request): JsonResponse
    {
        $request->validate(['jefeId' => 'required|string']);
        session(['MM_JefeId' => $request->jefeId]);
        return response()->json($this->sp('ws_setJefeId', [session('MM_Username'), $request->jefeId])[0] ?? ['respuesta' => 1]);
    }

    /** POST /api/vendedores/set */
    public function setVendedorId(Request $request): JsonResponse
    {
        $request->validate(['vendedorId' => 'required|string']);
        session(['MM_VendedorId' => $request->vendedorId]);
        return response()->json(['respuesta' => 1]);
    }

    /** GET /api/menu */
    public function getMenuSideBar(Request $request): JsonResponse
    {
        // SP: ws_getMenuSideBar(@Gate, @Familia, @Marca)
        $gate   = (int) session('MM_Gate', 1);
        return response()->json($this->sp('ws_getMenuSideBar', [
            $gate,
            $request->get('familia', ''),
            $request->get('marca', ''),
        ]));
    }

    /** GET /api/menu/usuario */
    public function cargaMenuUser(): JsonResponse
    {
        return response()->json($this->sp('ws_cargaMenuUser', [session('MM_Username')]));
    }

    /** POST /api/atencion */
    public function guardaAtencion(Request $request): JsonResponse
    {
        // SP: ws_guardaAtencion(@Atencion, @CotizacionId, @Email, @Descripcion, @Mensaje)
        $request->validate([
            'cotizacionId' => 'nullable|integer',
            'descripcion'  => 'nullable|string|max:500',
            'mensaje'      => 'nullable|string|max:1000',
        ]);
        $rows = $this->sp('ws_guardaAtencion', [
            session('MM_CustId', ''),
            $request->get('cotizacionId', 0),
            session('MM_Correo', ''),
            $request->get('descripcion', ''),
            $request->get('mensaje', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 1]);
    }

    /** GET /api/mensajes */
    public function getMensajes(): JsonResponse
    {
        return response()->json($this->sp('ws_getMensajes', [session('MM_Username')]));
    }

    /** GET /api/preferencias */
    public function getPreferencias(): JsonResponse
    {
        return response()->json($this->sp('ws_getPreferencias', [session('MM_Username')]));
    }

    /** POST /api/legals/accept */
    public function acceptLegals(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_acceptLegals', [session('MM_Username'), $request->get('version', '1')]);
        return response()->json($rows[0] ?? ['respuesta' => 1]);
    }

    /** POST /api/dispositivo */
    public function setDispositivo(Request $request): JsonResponse
    {
        $request->validate(['token' => 'required|string', 'tipo' => 'nullable|string']);
        $rows = $this->sp('ws_setDispositivo', [
            session('MM_Username'),
            $request->token,
            $request->get('tipo', 'web'),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 1]);
    }

    /** GET /api/tipo-pago */
    public function getTipoPago(): JsonResponse
    {
        // SP real: ws_getPagosTipo
        return response()->json($this->sp('ws_getPagosTipo'));
    }

    /** GET /api/direcciones */
    public function getDirecciones(): JsonResponse
    {
        $custId = session('MM_CustId', '');
        return response()->json($this->sp('ws_getDirecciones', [$custId]));
    }

    /** GET /api/existencias/{invtId} */
    public function getExistencias(string $invtId): JsonResponse
    {
        return response()->json($this->sp('ws_getExistencias', [$invtId]));
    }

    /** GET /api/marcas */
    public function getMarcas(): JsonResponse
    {
        return response()->json($this->sp('ws_getMarcas'));
    }

    /** GET /api/historial */
    public function getHistory(): JsonResponse
    {
        $custId = session('MM_CustId') ?? session('MM_Username');
        return response()->json($this->sp('ws_getHistory', [$custId]));
    }

    /** GET /api/favoritos */
    public function getFavorites(): JsonResponse
    {
        $custId = session('MM_CustId') ?? session('MM_Username');
        return response()->json($this->sp('ws_getFavorites', [$custId]));
    }

    /** GET /api/cotizacion/lista */
    public function getCotizaciones(): JsonResponse
    {
        $custId = session('MM_CustId') ?? session('MM_Username');
        $gate   = (int) session('MM_Gate', 1);
        return response()->json($this->sp('ws_getCotizaciones', [$custId, $gate]));
    }

    /** POST /api/cotizacion/set-id */
    public function setCotizacionId(Request $request): JsonResponse
    {
        $request->validate(['cotizacionId' => 'required|integer']);
        session(['MM_CotizacionId' => $request->cotizacionId]);
        return response()->json(['respuesta' => 1, 'CotizacionId' => $request->cotizacionId]);
    }

    /** DELETE /api/clientes/unset */
    public function unsetCustId(): JsonResponse
    {
        session()->forget(['MM_CustId', 'MM_Factor', 'MM_Moneda', 'MM_ListaP']);
        return response()->json(['respuesta' => 1]);
    }

    /** POST /api/cotizacion/to-order */
    public function cotIntoOrder(Request $request): JsonResponse
    {
        $request->validate(['cotizacionId' => 'required|integer']);
        $rows = $this->sp('ws_cotizacionToOrder', [
            $request->cotizacionId,
            session('MM_CustId', ''),
            session('MM_Username'),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    /** GET /api/generales */
    public function gDGenerales(): JsonResponse
    {
        return response()->json($this->sp('ws_gDGenerales', [session('MM_Username')]));
    }

    /** POST /api/productos/check-price */
    public function checkPrice(Request $request): JsonResponse
    {
        $request->validate(['invtid' => 'required|string', 'cantidad' => 'required|numeric']);
        $rows = $this->sp('ws_checkPrice', [
            $request->invtid,
            $request->cantidad,
            session('MM_CustId', ''),
            session('MM_Factor', '1'),
            session('MM_Moneda', 'MXN'),
        ]);
        return response()->json($rows[0] ?? []);
    }

    /** POST /api/cotizacion/carrito */
    public function addCarrito(Request $request): JsonResponse
    {
        $request->validate(['invtid' => 'required|string', 'cantidad' => 'required|numeric']);
        $rows = $this->sp('ws_addCarrito', [
            session('MM_CustId', ''),
            $request->invtid,
            $request->cantidad,
            session('MM_Username'),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    /** POST /api/cotizacion/agregar */
    public function goAgregar(Request $request): JsonResponse
    {
        $request->validate(['invtid' => 'required|string']);
        $rows = $this->sp('ws_goAgregar', [
            session('MM_CustId', ''),
            $request->invtid,
            session('MM_Username'),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }
}
