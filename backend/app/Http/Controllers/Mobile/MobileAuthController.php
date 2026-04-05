<?php

namespace App\Http\Controllers\Mobile;

use App\Http\Controllers\Controller;
use App\Services\AuthService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class MobileAuthController extends Controller
{
    public function __construct(private AuthService $auth) {}

    /**
     * POST /mobile/login
     * Devuelve un token Bearer (UUID) almacenado en cache 8h.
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
        $token   = Str::uuid()->toString();
        $ttl     = config('calderon.mobile_token_ttl', 8) * 60; // en minutos

        cache()->put("mobile_token_{$token}", $payload, now()->addMinutes($ttl));

        return response()->json([
            'respuesta' => 1,
            'token'     => $token,
            'Perfil'    => $payload['MM_Perfil'],
            'Nombre'    => $payload['MM_Nombre'],
            'Usuario'   => $payload['MM_Username'],
            'expires_in' => $ttl * 60, // segundos
        ]);
    }

    /**
     * POST /mobile/logout
     */
    public function logout(Request $request): JsonResponse
    {
        $token = $request->bearerToken();
        if ($token) {
            cache()->forget("mobile_token_{$token}");
        }
        return response()->json(['respuesta' => 1]);
    }

    /**
     * GET /mobile/session
     */
    public function session(Request $request): JsonResponse
    {
        $session = $request->get('_mobile_session', []);

        if (empty($session)) {
            return response()->json(['Session' => 'Invalida'], 401);
        }

        return response()->json([
            'Session'  => 'Valida',
            'Username' => $session['MM_Username'] ?? '',
            'Perfil'   => $session['MM_Perfil']   ?? null,
            'Nombre'   => $session['MM_Nombre']   ?? '',
            'Gate'     => $session['MM_Gate']     ?? 1,
        ]);
    }
}
