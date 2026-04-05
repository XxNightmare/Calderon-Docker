<?php

return [

    /*
    |--------------------------------------------------------------------------
    | SDK-Calderon (API interna en puerto 8081)
    |--------------------------------------------------------------------------
    */
    'api_host' => env('CALDERON_API_HOST', 'http://localhost:8081'),
    'api_key'  => env('CALDERON_API_KEY',  '02063a93-7adb-4d42-b1d0-776f4d60598b'),
    'app_name' => env('CALDERON_APP_NAME', 'digital-calderon'),

    /*
    |--------------------------------------------------------------------------
    | Perfiles de usuario
    |--------------------------------------------------------------------------
    | 1 = Cliente, 2 = Vendedor, 3 = Supervisor, 4 = Gerente, 5 = Director
    */
    'perfiles' => [
        1 => 'Cliente',
        2 => 'Vendedor',
        3 => 'Supervisor',
        4 => 'Gerente',
        5 => 'Director',
    ],

    /*
    |--------------------------------------------------------------------------
    | TTL del token móvil (horas)
    |--------------------------------------------------------------------------
    */
    'mobile_token_ttl' => env('CALDERON_MOBILE_TOKEN_TTL', 8),

];
