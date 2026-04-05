<?php

use App\Http\Controllers\Mobile\IntranetController;
use App\Http\Controllers\Mobile\MobileAuthController;
use App\Http\Controllers\Mobile\MobileFacturasController;
use App\Http\Controllers\Mobile\MobileProductoController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Mobile API Routes
| Prefijo: /mobile  (registrado en bootstrap/app.php)
| Middleware: 'api' + throttle:60,1
|--------------------------------------------------------------------------
*/

// ── Auth público ──────────────────────────────────────────────────────────────
Route::post('login',   [MobileAuthController::class, 'login']);
Route::post('logout',  [MobileAuthController::class, 'logout']);

// ── Rutas protegidas por Bearer token ─────────────────────────────────────────
Route::middleware('mobile.token')->group(function () {

    Route::get('session', [MobileAuthController::class, 'session']);

    // Productos / cotización
    Route::get('productos',          [MobileProductoController::class, 'index']);
    Route::get('productos/{invtId}', [MobileProductoController::class, 'show']);
    Route::get('ofertas',            [MobileProductoController::class, 'getOfertas']);
    Route::post('cotizacion/item',   [MobileProductoController::class, 'guardaItem']);

    // Facturas / pedidos / logística
    Route::get('facturas',               [MobileFacturasController::class, 'index']);
    Route::get('facturas/{facturaId}',   [MobileFacturasController::class, 'show']);
    Route::get('pedidos',                [MobileFacturasController::class, 'pedidos']);
    Route::get('backorders',             [MobileFacturasController::class, 'backOrders']);
    Route::get('almacenes',              [MobileFacturasController::class, 'almacenes']);
    Route::post('estado-cuenta/enviar',  [MobileFacturasController::class, 'estadoCuentaEnviar']);

    // ── Intranet / RRHH (pDb.php) ──────────────────────────────────────────
    Route::prefix('intranet')->group(function () {

        // Dashboard
        Route::get('inicio',       [IntranetController::class, 'getInicio']);
        Route::get('sessions',     [IntranetController::class, 'getSessions']);
        Route::get('menus',        [IntranetController::class, 'getMenus']);
        Route::get('menu-usuario', [IntranetController::class, 'getMenuUsuarios']);

        // Encuestas
        Route::get('encuesta',            [IntranetController::class, 'getEncuesta']);
        Route::post('encuesta',           [IntranetController::class, 'setRespuestaEncuesta']);
        Route::post('encuesta/t9',        [IntranetController::class, 'setRespuestaEncuestaTNueve']);
        Route::post('encuesta/datos',     [IntranetController::class, 'setDatosRespuestas']);
        Route::get('encuestas/lista',     [IntranetController::class, 'listaEncuestas']);
        Route::get('encuestas/lista2',    [IntranetController::class, 'getListaEncuestas']);

        // Evaluaciones
        Route::get('evaluados',        [IntranetController::class, 'getEvaluados']);
        Route::get('evaluados/lista',  [IntranetController::class, 'getListaEvaluados']);
        Route::get('resultados',       [IntranetController::class, 'getResultados']);
        Route::get('periodos',         [IntranetController::class, 'getPeriodos']);

        // Aclaraciones
        Route::get('aclaraciones',              [IntranetController::class, 'getAclaraciones']);
        Route::get('aclaraciones/procesadas',   [IntranetController::class, 'getAclaracionesProcesadas']);
        Route::get('aclaraciones/stats',        [IntranetController::class, 'getStatsAclaraciones']);
        Route::get('aclaraciones/stats/concepto',        [IntranetController::class, 'getStatsAclaracionesConcepto']);
        Route::get('aclaraciones/stats/concepto-vendedor',[IntranetController::class, 'getStatsAclaracionesConceptoVendedor']);
        Route::get('aclaraciones/stats/concepto-zona',   [IntranetController::class, 'getStatsAclaracionesConceptoZona']);
        Route::get('aclaraciones/stats/marcas',          [IntranetController::class, 'getStatsAclaracionesMarcas']);
        Route::get('aclaraciones/stats/status',          [IntranetController::class, 'getStatsAclaracionesStatus']);
        Route::get('aclaraciones/detalle',               [IntranetController::class, 'posGetDetalleAclaraciones']);

        // Tickets
        Route::get('tickets/detalle',        [IntranetController::class, 'getTicketDetail']);
        Route::get('tickets/detalle-intra',  [IntranetController::class, 'intraGetDetalleTicket']);
        Route::post('tickets/diagnostico',   [IntranetController::class, 'setDiagnostico']);
        Route::post('tickets/validacion',    [IntranetController::class, 'setValidacion']);
        Route::post('tickets/recibo',        [IntranetController::class, 'intraGuardarRecibo']);
        Route::post('tickets/nota-credito',  [IntranetController::class, 'intraSaveNotaCredito']);
        Route::get('tickets/imagenes-ac',    [IntranetController::class, 'imageAtencionClientes']);
        Route::get('tickets/imagenes',       [IntranetController::class, 'imagenesTickets']);

        // Recibo / Excepciones
        Route::get('recibo',                    [IntranetController::class, 'getRecibo']);
        Route::get('recibo/imagen',             [IntranetController::class, 'imageRecibo']);
        Route::get('excepciones',               [IntranetController::class, 'getExcepcionFacturas']);
        Route::post('excepciones/registrar',    [IntranetController::class, 'registrarExcepcion']);
        Route::get('reason-codes',              [IntranetController::class, 'getReasonCodes']);

        // Catálogos / Listas
        Route::get('catalogos',               [IntranetController::class, 'getCatalogos']);
        Route::get('catalogos/preview',       [IntranetController::class, 'getCatalogoPreview']);
        Route::get('catalogos/detalle',       [IntranetController::class, 'getCatalogoDetail']);
        Route::post('catalogos',              [IntranetController::class, 'saveCatalogos']);
        Route::get('catalogos/productos',     [IntranetController::class, 'getListaProductosCatalogo']);
        Route::get('listas',                  [IntranetController::class, 'getList']);
        Route::post('listas',                 [IntranetController::class, 'saveLista']);
        Route::get('familias',                [IntranetController::class, 'getFamilias']);

        // Publicaciones / Comunicación
        Route::get('publicaciones',              [IntranetController::class, 'getPublicaciones']);
        Route::get('negociaciones-especiales',   [IntranetController::class, 'getNegociacionesEspeciales']);

        // Acuerdos / Colaboradores
        Route::get('acuerdos',          [IntranetController::class, 'getAcuerdos']);
        Route::post('acuerdos',         [IntranetController::class, 'editAcuerdos']);
        Route::get('colaboradores',     [IntranetController::class, 'getColaboradores']);
        Route::post('colaboradores',    [IntranetController::class, 'editColaboradores']);

        // Empleados / Departamentos
        Route::post('empleados',        [IntranetController::class, 'altaEmpleados']);
        Route::get('departamentos',     [IntranetController::class, 'getListaDeptos']);
        Route::get('locations',         [IntranetController::class, 'getLocations']);

        // Utilidades
        Route::get('search-custid',     [IntranetController::class, 'searchCustid']);
        Route::post('combine',          [IntranetController::class, 'combine']);
        Route::post('upload-image',     [IntranetController::class, 'uploadImage']);
        Route::get('vprevia',           [IntranetController::class, 'vPrevia']);
    });
});
