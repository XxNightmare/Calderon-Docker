<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\ProductoService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductoController extends Controller
{
    public function __construct(private ProductoService $productos) {}

    /**
     * GET /api/productos
     */
    public function index(Request $request): JsonResponse
    {
        $filter = $request->query() ? '?' . http_build_query($request->query()) : '';
        return response()->json($this->productos->getProductos($filter));
    }

    /**
     * GET /api/productos/{invtId}
     */
    public function show(string $invtId): JsonResponse
    {
        $data = $this->productos->getDetalle($invtId);
        if (empty($data)) {
            return response()->json(['mensaje' => 'Producto no encontrado'], 404);
        }
        return response()->json($data);
    }

    /**
     * GET /api/productos/buscar?q=
     */
    public function buscar(Request $request): JsonResponse
    {
        $request->validate(['q' => 'required|string|min:2']);
        return response()->json($this->productos->buscar($request->q));
    }
}
