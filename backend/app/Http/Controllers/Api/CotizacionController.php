<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\CotizacionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CotizacionController extends Controller
{
    public function __construct(private CotizacionService $cotizacion) {}

    /**
     * GET /api/cotizacion?custId=
     */
    public function index(Request $request): JsonResponse
    {
        $custId      = $request->get('custId', session('MM_CustId', ''));
        $cotizacionId = (int) $request->get('cotizacionId', 0);
        return response()->json($this->cotizacion->getCotizacion($custId, $cotizacionId));
    }

    /**
     * POST /api/cotizacion/item
     * Agrega o actualiza un ítem — SP ws_cotizar (16 params)
     */
    public function guardaItem(Request $request): JsonResponse
    {
        $request->validate([
            'invtid'        => 'required|string',
            'cantidad'      => 'required|numeric|min:0',
            'precio'        => 'required|numeric|min:0',
            'CotizacionId'  => 'nullable|integer',
            'DetalleId'     => 'nullable|integer',
            'siteId'        => 'nullable|string',
            'precioCliente' => 'nullable|numeric',
            'standardPack'  => 'nullable|integer',
        ]);

        $result = $this->cotizacion->guardaItem($request->all());
        return response()->json($result);
    }

    /**
     * PUT /api/cotizacion/item
     * Actualiza línea — SP ws_actualizaCotizacion (7 params)
     */
    public function actualizaDetalle(Request $request): JsonResponse
    {
        $request->validate([
            'CotizacionId' => 'required|integer',
            'DetalleId'    => 'required|integer',
            'invtid'       => 'required|string',
            'cantidad'     => 'required|numeric|min:0',
            'precio'       => 'required|numeric|min:0',
        ]);

        $result = $this->cotizacion->actualizaDetalle($request->all());
        return response()->json($result);
    }

    /**
     * DELETE /api/cotizacion/item
     */
    public function eliminaItem(Request $request): JsonResponse
    {
        $request->validate([
            'cotizacionId' => 'required|integer',
            'detalleId'    => 'required|integer',
        ]);

        $result = $this->cotizacion->eliminaItem($request->cotizacionId, $request->detalleId);
        return response()->json($result);
    }

    /**
     * POST /api/cotizacion/confirmar
     */
    public function confirmar(Request $request): JsonResponse
    {
        $request->validate(['cotizacionId' => 'required|integer']);

        $result = $this->cotizacion->confirma($request->cotizacionId, $request->all());
        return response()->json($result);
    }
}
