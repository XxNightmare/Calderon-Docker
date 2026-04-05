<?php

use App\Http\Middleware\CheckSession;
use App\Http\Middleware\MobileApiToken;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        then: function () {
            \Illuminate\Support\Facades\Route::middleware(['api', 'throttle:60,1'])
                ->prefix('mobile')
                ->name('mobile.')
                ->group(base_path('routes/mobile.php'));
        },
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Alias de middlewares personalizados
        $middleware->alias([
            'check.session' => CheckSession::class,
            'mobile.token'  => MobileApiToken::class,
        ]);

        // Habilitar sesiones en rutas API
        // Necesario para el flujo login/sessions del AngularJS SPA legacy
        $middleware->prependToGroup('api', \Illuminate\Session\Middleware\StartSession::class);
        $middleware->prependToGroup('api', \Illuminate\Cookie\Middleware\EncryptCookies::class);
        $middleware->prependToGroup('api', \Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse::class);

        // Deshabilitar CSRF para rutas API y mobile
        $middleware->validateCsrfTokens(except: [
            'api/*',
            'mobile/*',
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
