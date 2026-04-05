<?php

use App\Http\Controllers\Api\AclaracionesController;
use App\Http\Controllers\Api\ActionAdapterController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CatalogoController;
use App\Http\Controllers\Api\ClienteController;
use App\Http\Controllers\Api\CotizacionController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\ProductoController;
use App\Http\Controllers\Api\RegistroController;
use App\Http\Controllers\Api\SoapBridgeController;
use App\Http\Controllers\Api\VentasController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes — Web (AngularJS SPA)
| Prefijo: /api  (configurado en bootstrap/app.php)
|--------------------------------------------------------------------------
*/

// ── Adapter legacy ?action= (AngularJS SPA) ──────────────────────────────────
// Acepta POST /api/server?action=xxx  (equivalente a libs/server.php?action=xxx)
Route::match(['get','post'], 'server', [ActionAdapterController::class, 'handle']);

// ── Auth (público) ────────────────────────────────────────────────────────────
Route::post('login',   [AuthController::class, 'login']);
Route::get('session',  [AuthController::class, 'session']);
Route::post('logout',  [AuthController::class, 'logout']);

// ── Registro / recuperación (público) ────────────────────────────────────────
Route::post('registro',            [RegistroController::class, 'store']);
Route::post('registro/recuperar',  [RegistroController::class, 'recuperar']);
Route::get('registro/activar',     [RegistroController::class, 'activar'])->name('registro.activar');
Route::post('registro/reset',      [RegistroController::class, 'reset'])->name('registro.reset');

// ── SOAP Bridge (legacy — sin auth) ──────────────────────────────────────────
Route::post('ws/soap', [SoapBridgeController::class, 'handle']);

// ── Rutas protegidas (requieren sesión web) ───────────────────────────────────
Route::middleware('check.session')->group(function () {

    // Dashboard
    Route::get('dashboard',                [DashboardController::class, 'index']);
    Route::get('dashboard/kpis',           [DashboardController::class, 'kpis']);
    Route::get('dashboard/notificaciones', [DashboardController::class, 'notificaciones']);

    // Productos (SDK-Calderon)
    Route::get('productos',        [ProductoController::class, 'index']);
    Route::get('productos/buscar', [ProductoController::class, 'buscar']);
    Route::get('productos/{invtId}',[ProductoController::class, 'show']);

    // Catálogo / TecDoc / aplicación
    Route::get('catalogo',                         [CatalogoController::class, 'getCatalogo']);
    Route::get('catalogo/buscar',                  [CatalogoController::class, 'buscarProductos']);
    Route::get('catalogo/autocompletar',           [CatalogoController::class, 'autocompletarCodigos']);
    Route::get('catalogo/recientes',               [CatalogoController::class, 'rProductos']);
    Route::delete('catalogo/referencia',           [CatalogoController::class, 'removeReference']);
    Route::get('catalogo/aplicacion',              [CatalogoController::class, 'getAplicacion']);
    Route::get('catalogo/modelos',                 [CatalogoController::class, 'getModelosAplicacion']);
    Route::get('catalogo/motor',                   [CatalogoController::class, 'getMotorAplicacion']);
    Route::get('catalogo/relacionados/{invtId}',   [CatalogoController::class, 'getProductosRelacionados']);
    Route::get('catalogo/detalle/{invtId}',        [CatalogoController::class, 'getDetalleProducto']);
    Route::get('catalogo/informacion/{invtId}',    [CatalogoController::class, 'getInformacionProducto']);
    Route::get('catalogo/valida/{invtId}',         [CatalogoController::class, 'validaProducto']);

    // Cotización
    Route::get('cotizacion',               [CotizacionController::class, 'index']);
    Route::post('cotizacion/item',         [CotizacionController::class, 'guardaItem']);
    Route::put('cotizacion/item',          [CotizacionController::class, 'actualizaDetalle']);
    Route::delete('cotizacion/item',       [CotizacionController::class, 'eliminaItem']);
    Route::post('cotizacion/confirmar',    [CotizacionController::class, 'confirmar']);
    Route::get('cotizacion/lista',         [VentasController::class, 'getCotizaciones']);
    Route::post('cotizacion/set-id',       [VentasController::class, 'setCotizacionId']);
    Route::post('cotizacion/to-order',     [VentasController::class, 'cotIntoOrder']);
    Route::post('cotizacion/carrito',      [VentasController::class, 'addCarrito']);
    Route::post('cotizacion/agregar',      [VentasController::class, 'goAgregar']);
    Route::post('productos/check-price',   [VentasController::class, 'checkPrice']);

    // Clientes
    Route::get('clientes',                       [ClienteController::class, 'index']);
    Route::post('clientes/set',                  [ClienteController::class, 'setCustId']);
    Route::delete('clientes/unset',              [VentasController::class, 'unsetCustId']);
    Route::get('clientes/mis-datos',             [ClienteController::class, 'misDatos']);
    Route::put('clientes/mis-datos',             [ClienteController::class, 'setMisDatos']);
    Route::get('clientes/{custId}',              [ClienteController::class, 'show']);
    Route::get('clientes/{custId}/estado-cuenta',[ClienteController::class, 'estadoCuenta']);

    // Vendedores / Reportes / Ventas
    Route::get('vendedores',             [VentasController::class, 'getVendedores']);
    Route::post('vendedores/set',        [VentasController::class, 'setVendedorId']);
    Route::get('jefaturas',              [VentasController::class, 'getJefaturas']);
    Route::post('jefaturas/set',         [VentasController::class, 'setJefeId']);
    Route::get('ventas/year',            [VentasController::class, 'getVentasYear']);
    Route::get('ventas/year-gerente',    [VentasController::class, 'getVentasYearGerente']);
    Route::get('generales',              [VentasController::class, 'gDGenerales']);
    Route::get('existencias/{invtId}',   [VentasController::class, 'getExistencias']);
    Route::get('marcas',                 [VentasController::class, 'getMarcas']);
    Route::get('historial',              [VentasController::class, 'getHistory']);
    Route::get('favoritos',              [VentasController::class, 'getFavorites']);
    Route::get('tipo-pago',              [VentasController::class, 'getTipoPago']);
    Route::get('direcciones',            [VentasController::class, 'getDirecciones']);

    // Menú / Sesión / Preferencias
    Route::get('menu',                   [VentasController::class, 'getMenuSideBar']);
    Route::get('menu/usuario',           [VentasController::class, 'cargaMenuUser']);
    Route::get('mensajes',               [VentasController::class, 'getMensajes']);
    Route::get('preferencias',           [VentasController::class, 'getPreferencias']);
    Route::post('legals/accept',         [VentasController::class, 'acceptLegals']);
    Route::post('dispositivo',           [VentasController::class, 'setDispositivo']);
    Route::post('atencion',              [VentasController::class, 'guardaAtencion']);

    // Aclaraciones / Tickets / Rastreo (serverClientes.php)
    Route::get('aclaraciones/clientes',         [AclaracionesController::class, 'getAtencionClientes']);
    Route::get('aclaraciones/detalle',          [AclaracionesController::class, 'getDetalleTicket']);
    Route::get('aclaraciones/tickets',          [AclaracionesController::class, 'getSeguimientoTickets']);
    Route::get('aclaraciones/tickets-agrupados',[AclaracionesController::class, 'getTicketsAgrupados']);
    Route::get('aclaraciones/imagenes',         [AclaracionesController::class, 'getImagenes']);
    Route::post('aclaraciones/guardar',         [AclaracionesController::class, 'saveAclaracion']);
    Route::get('aclaraciones/facturas-vencidas',[AclaracionesController::class, 'getFacturasVencidas']);
    Route::get('aclaraciones/rally',            [AclaracionesController::class, 'getRallyFactura']);
    Route::get('aclaraciones/per',              [AclaracionesController::class, 'getPerAclaraciones']);
});
