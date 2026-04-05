<?php

use Illuminate\Support\Facades\Route;

// Healthcheck / info del API
Route::get('/', function () {
    return response()->json([
        'app'     => 'Calderon Autopartes API',
        'version' => '2.0.0',
        'status'  => 'ok',
        'docs'    => '/api/server?action=sessions',
    ]);
});
