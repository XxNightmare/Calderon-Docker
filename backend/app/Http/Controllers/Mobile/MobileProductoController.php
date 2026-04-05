<?php

namespace App\Http\Controllers\Mobile;

use App\Http\Controllers\Controller;
use App\Services\ApiCalderonClient;
use App\Services\CotizacionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MobileProductoController extends Controller
{
    public function __construct(
        private ApiCalderonClient $api,
        private CotizacionService $cotizacion
    ) {}

    /**
     * GET /mobile/productos
     */
    public function index(Request $request): JsonResponse
    {
        $filter = $request->query() ? '?' . http_build_query($request->query()) : '';
        return response()->json($this->api->get('/productos', $filter));
    }

    /**
     * GET /mobile/productos/{invtId}
     */
    public function show(string $invtId): JsonResponse
    {
        return response()->json($this->api->get("/productos/{$invtId}"));
    }

    /**
     * GET /mobile/ofertas
     */
    public function getOfertas(Request $request): JsonResponse
    {
        $session = $request->get('_mobile_session', []);
        $custId  = $session['MM_CustId'] ?? $session['MM_VendedorId'] ?? '';
        return response()->json($this->api->get("/ofertas?custId={$custId}"));
    }

    /**
     * POST /mobile/cotizacion/item
     */
    public function guardaItem(Request $request): JsonResponse
    {
        $request->validate([
            'invtid'   => 'required|string',
            'cantidad' => 'required|numeric|min:0',
            'precio'   => 'required|numeric|min:0',
        ]);

        // Inyectar sesión móvil en session helper para que CotizacionService la lea
        $session = $request->get('_mobile_session', []);
        foreach ($session as $k => $v) {
            session([$k => $v]);
        }

        return response()->json($this->cotizacion->guardaItem($request->all()));
    }
}
