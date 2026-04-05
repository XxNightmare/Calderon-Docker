<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\AuthService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function __construct(private AuthService $auth) {}

    /**
     * POST /api/login
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'usuario'  => 'required|string|max:60',
            'password' => 'required|string|max:60',
        ]);

        $row = $this->auth->login($request->usuario, $request->password);

        if (!$row) {
            return response()->json(['Session' => 'Invalida', 'respuesta' => 0], 401);
        }

        $payload = $this->auth->buildSessionPayload($row);
        $this->auth->storeSession($payload);

        return response()->json([
            'respuesta' => 1,
            'Perfil'    => $payload['MM_Perfil'],
            'Nombre'    => $payload['MM_Nombre'],
            'Usuario'   => $payload['MM_Username'],
        ]);
    }

    /**
     * POST /api/logout
     */
    public function logout(): JsonResponse
    {
        $this->auth->logout();
        return response()->json(['respuesta' => 1]);
    }

    /**
     * GET /api/session
     */
    public function session(): JsonResponse
    {
        $s = $this->auth->currentSession();

        if (empty($s['MM_Username'])) {
            return response()->json(['Session' => 'Invalida'], 401);
        }

        return response()->json([
            'Session'  => 'Valida',
            'Username' => $s['MM_Username'],
            'Perfil'   => $s['MM_Perfil']  ?? null,
            'Nombre'   => $s['MM_Nombre']  ?? '',
            'Gate'     => $s['MM_Gate']    ?? 1,
            'CustId'   => $s['MM_CustId']  ?? null,
            'Factor'   => $s['MM_Factor']  ?? '1',
            'Moneda'   => $s['MM_Moneda']  ?? 'MXN',
        ]);
    }
}
