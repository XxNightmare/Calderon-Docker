<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class MobileApiToken
{
    /**
     * Valida el Bearer token del app móvil.
     * El token se almacena en cache con TTL de 8h al hacer login.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json(['Session' => 'Invalida', 'mensaje' => 'Token requerido'], 401);
        }

        $sessionData = cache("mobile_token_{$token}");

        if (!$sessionData) {
            return response()->json(['Session' => 'Invalida', 'mensaje' => 'Token inválido o expirado'], 401);
        }

        // Inyecta los datos de sesión en el request para que los controllers los lean
        $request->merge(['_mobile_session' => $sessionData]);

        return $next($request);
    }
}
