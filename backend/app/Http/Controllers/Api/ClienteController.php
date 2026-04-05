<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\ClienteService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ClienteController extends Controller
{
    public function __construct(private ClienteService $clientes) {}

    /**
     * GET /api/clientes
     */
    public function index(Request $request): JsonResponse
    {
        return response()->json($this->clientes->getClientes($request->get('q', '')));
    }

    /**
     * GET /api/clientes/{custId}
     */
    public function show(string $custId): JsonResponse
    {
        $data = $this->clientes->getCliente($custId);
        if (empty($data)) {
            return response()->json(['mensaje' => 'Cliente no encontrado'], 404);
        }
        return response()->json($data);
    }

    /**
     * POST /api/clientes/set
     * Vendedor selecciona cliente activo.
     */
    public function setCustId(Request $request): JsonResponse
    {
        $request->validate(['custId' => 'required|string|max:15']);
        $result = $this->clientes->setCustId($request->custId);
        return response()->json($result);
    }

    /**
     * GET /api/clientes/mis-datos
     */
    public function misDatos(): JsonResponse
    {
        $custId = session('MM_CustId', '');
        return response()->json($this->clientes->getMisDatos($custId));
    }

    /**
     * PUT /api/clientes/mis-datos
     */
    public function setMisDatos(Request $request): JsonResponse
    {
        $request->validate([
            'nombre'    => 'nullable|string|max:100',
            'telefono'  => 'nullable|string|max:20',
            'direccion' => 'nullable|string|max:200',
            'correo'    => 'nullable|email|max:100',
        ]);

        $result = $this->clientes->setMisDatos($request->all());
        return response()->json($result);
    }

    /**
     * GET /api/clientes/{custId}/estado-cuenta
     */
    public function estadoCuenta(string $custId): JsonResponse
    {
        return response()->json($this->clientes->getEstadoCuenta($custId));
    }
}
