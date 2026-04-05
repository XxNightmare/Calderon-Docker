<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckSession
{
    /**
     * Verifica que la sesión web esté activa (MM_Username presente).
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (!session('MM_Username')) {
            if ($request->expectsJson()) {
                return response()->json(['Session' => 'Invalida'], 401);
            }
            return redirect('/');
        }

        return $next($request);
    }
}
