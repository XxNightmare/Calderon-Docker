<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\RegistroService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Exceptions\InvalidSignatureException;

class RegistroController extends Controller
{
    public function __construct(private RegistroService $registro) {}

    /**
     * POST /api/registro
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'usuario'  => 'required|string|max:60|alpha_num',
            'nombre'   => 'required|string|max:100',
            'correo'   => 'required|email|max:100',
            'password' => 'required|string|min:6|max:60',
            'telefono' => 'nullable|string|max:20',
            'empresa'  => 'nullable|string|max:100',
        ]);

        $result = $this->registro->registro($request->all());
        return response()->json($result);
    }

    /**
     * GET /registro/activar?usuario=&signature=...
     * URL firmada temporalmente (24h)
     */
    public function activar(Request $request): JsonResponse
    {
        if (!$request->hasValidSignature()) {
            return response()->json(['respuesta' => 0, 'mensaje' => 'Enlace inválido o expirado'], 403);
        }

        $result = $this->registro->activarCuenta($request->query('usuario', ''));
        return response()->json($result);
    }

    /**
     * POST /api/registro/recuperar
     */
    public function recuperar(Request $request): JsonResponse
    {
        $request->validate(['correo' => 'required|email|max:100']);
        $result = $this->registro->recuperaPassword($request->correo);
        return response()->json($result);
    }

    /**
     * POST /api/registro/reset
     * URL firmada temporalmente (2h)
     */
    public function reset(Request $request): JsonResponse
    {
        if (!$request->hasValidSignature()) {
            return response()->json(['respuesta' => 0, 'mensaje' => 'Enlace inválido o expirado'], 403);
        }

        $request->validate(['password' => 'required|string|min:6|max:60']);
        $result = $this->registro->setPassword($request->query('usuario', ''), $request->password);
        return response()->json($result);
    }
}
