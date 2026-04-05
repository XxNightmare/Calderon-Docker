<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\AuthService;
use App\Services\ClienteService;
use App\Services\CotizacionService;
use App\Services\DashboardService;
use App\Services\ProductoService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;

/**
 * Adapter de compatibilidad: recibe ?action=nombreAccion (legacy AngularJS)
 * y delega a los Services/Controllers de Laravel.
 *
 * Endpoint: POST /api/action  o  POST /api/server (compatibilidad con ../libs/server.php)
 */
class ActionAdapterController extends Controller
{
    public function __construct(
        private AuthService      $auth,
        private ClienteService   $clientes,
        private CotizacionService $cotizacion,
        private ProductoService  $productos,
        private DashboardService $dashboard,
    ) {}

    public function handle(Request $request): JsonResponse
    {
        $action = $request->query('action') ?? $request->input('action', '');

        return match ($action) {
            // ── Auth ─────────────────────────────────────────────────────────
            'login'         => $this->login($request),
            'sessions'      => $this->sessions(),
            'resetSession',
            'resetSessions' => $this->resetSession(),

            // ── Clientes ─────────────────────────────────────────────────────
            'getClientes'       => $this->getClientes($request),
            'setCustId'         => $this->setCustId($request),
            'UnsetCustId'       => $this->unsetCustId(),
            'getDatosCliente'   => $this->getDatosCliente($request),
            'getMisDatos'       => $this->getMisDatos(),
            'getStatusCuenta'   => $this->getStatusCuenta(),
            'getDirecciones'    => $this->getDirecciones(),

            // ── Vendedores ────────────────────────────────────────────────────
            'getVendedores'     => $this->getVendedores(),
            'setVendedorId'     => $this->setVendedorId($request),
            'getJefaturas'      => $this->getJefaturas(),
            'setJefeId'         => $this->setJefeId($request),
            'getVentasYear'     => $this->getVentasYear($request),
            'getVentasYearGerente' => $this->getVentasYearGerente($request),

            // ── Cotización ────────────────────────────────────────────────────
            'getCotizacion'     => $this->getCotizacion($request),
            'getCotizaciones'   => $this->getCotizaciones(),
            'getCotizacionesLista' => $this->getCotizaciones(),
            'DetalleCotizacion' => $this->getCotizacion($request),
            'setCotizacionId'   => $this->setCotizacionId($request),
            'guardaItem'        => $this->guardaItem($request),
            'Cotizar',
            'cotizar'           => $this->guardaItem($request),
            'actualizaDetalle'  => $this->actualizaDetalle($request),
            'borrarItem'        => $this->borrarItem($request),
            'addCarrito'        => $this->addCarrito($request),
            'goAgregar'         => $this->goAgregar($request),
            'cotIntoOrder'      => $this->cotIntoOrder($request),
            'guardaAtencion'    => $this->guardaAtencion($request),
            'checkPrice'        => $this->checkPrice($request),

            // ── Productos ─────────────────────────────────────────────────────
            'getProductos',
            'BuscarProductos'   => $this->getProductos($request),
            'getDetalleProducto',
            'getInformacionProducto' => $this->getDetalleProducto($request),
            'ValidaProducto'    => $this->validaProducto($request),
            'autocompletarCodigos' => $this->autocompletarCodigos($request),
            'getAplicacion'     => $this->getAplicacion($request),
            'getModelosAplicacion' => $this->getModelos($request),
            'getMotorAplicacion'=> $this->getMotor($request),
            'getProductosRelacionados',
            'BuscarProductosRelacionados' => $this->getRelacionados($request),
            'getCatalogo'       => $this->getCatalogo($request),
            'getExistencias'    => $this->getExistencias($request),
            'getMarcas'         => $this->getMarcas(),
            'getFavorites'      => $this->getFavorites(),
            'getHistory'        => $this->getHistory($request),
            'rProductos'        => $this->rProductos(),
            'removeReference'   => $this->removeReference($request),
            'fileProductos'     => $this->fileProductos($request),

            // ── Menú / UI ─────────────────────────────────────────────────────
            'getMenuSideBar'    => $this->getMenuSideBar($request),
            'cargaMenuUser'     => $this->cargaMenuUser(),
            'getMensajes'       => $this->getMensajes(),
            'getPreferencias'   => $this->getPreferencias(),
            'getTipoPago'       => $this->getTipoPago(),
            'gDGenerales'       => $this->gDGenerales(),
            'acceptLegals'      => $this->acceptLegals($request),
            'setDispositivo'    => $this->setDispositivo($request),

            // ── Aclaraciones / Tickets (serverClientes.php) ───────────────────
            'ws_menuUsuarios',
            'getFacturas',
            'getFacturasExtemporaneas' => $this->getAtencionClientes(),
            'getFacturasCodigo'     => $this->getFacturasCodigo($request),
            'getDetalleFactura'     => $this->getDetalleTicket($request),
            'getLIstaTickets'       => $this->getSeguimientoTickets(),
            'getTicketsGuia'        => $this->getTicketsAgrupados($request),
            'getFacturasRally'      => $this->getRallyFactura($request),
            'putAclaracion',
            'saveAclaracion'        => $this->saveAclaracion($request),
            'removeAclaracion'      => $this->removeAclaracion($request),
            'imageClienteSoporte'   => $this->getImagenesAclaracion($request),

            // Acción vacía = ping / health check desde el SPA
            ''      => response()->json(['status' => 'ok']),
            default => response()->json(['respuesta' => 0, 'mensaje' => "Acción '{$action}' no reconocida"]),
        };
    }

    // ── Implementaciones ──────────────────────────────────────────────────────

    private function login(Request $request): JsonResponse
    {
        $row = $this->auth->login($request->input('usuario', ''), $request->input('password', ''));
        if (!$row) return response()->json(['respuesta' => 0, 'Session' => 'Invalida']);
        $this->auth->storeSession($row);
        return response()->json($this->auth->buildLoginResponse($row));
    }

    private function sessions(): JsonResponse
    {
        $payload = $this->auth->buildSessionsResponse();
        if (!$payload) return response()->json(['Session' => 'Invalida']);
        return response()->json($payload);
    }

    private function resetSession(): JsonResponse
    {
        $this->auth->logout();
        return response()->json(['respuesta' => 1]);
    }

    private function sp(string $name, array $params = []): array
    {
        $ph  = implode(', ', array_fill(0, count($params), '?'));
        $sql = $ph ? "EXEC {$name} {$ph}" : "EXEC {$name}";
        return array_map(fn($r) => (array) $r, DB::connection('sqlsrv')->select($sql, $params));
    }

    private function getClientes(Request $r): JsonResponse
    {
        $gate   = (int) Session::get('MM_Gate', 1);
        $userId = Session::get('MM_VendedorId') ?? Session::get('MM_SupervisorId') ?? Session::get('MM_Username');
        return response()->json($this->sp('ws_getClientes', [$userId, $gate]));
    }

    private function setCustId(Request $r): JsonResponse
    {
        return response()->json($this->clientes->setCustId($r->input('custId', '')));
    }

    private function unsetCustId(): JsonResponse
    {
        Session::forget(['MM_CustId', 'MM_Factor', 'MM_Moneda', 'MM_ListaP']);
        return response()->json(['respuesta' => 1]);
    }

    private function getDatosCliente(Request $r): JsonResponse
    {
        $custId = $r->input('custId') ?? Session::get('MM_CustId', '');
        $gate   = (int) Session::get('MM_Gate', 1);
        $rows   = $this->sp('ws_getDatosCliente', [$custId, $gate]);
        return response()->json($rows[0] ?? []);
    }

    private function getMisDatos(): JsonResponse
    {
        return response()->json($this->clientes->getMisDatos(Session::get('MM_CustId', '')));
    }

    private function getStatusCuenta(): JsonResponse
    {
        $rows = $this->sp('ws_statuscuenta', [Session::get('MM_CustId', '')]);
        return response()->json($rows);
    }

    private function getDirecciones(): JsonResponse
    {
        return response()->json($this->sp('ws_getCodigos', [Session::get('MM_CustId', '')]));
    }

    private function getVendedores(): JsonResponse
    {
        return response()->json($this->sp('ws_getStatVenededor', [Session::get('MM_Username')]));
    }

    private function setVendedorId(Request $r): JsonResponse
    {
        Session::put('MM_VendedorId', $r->input('vendedorId', ''));
        return response()->json(['respuesta' => 1]);
    }

    private function getJefaturas(): JsonResponse
    {
        $rows = $this->sp('ws_menuUsuarios', [Session::get('MM_Username')]);
        return response()->json($rows);
    }

    private function setJefeId(Request $r): JsonResponse
    {
        Session::put('MM_JefeId', $r->input('jefeId', ''));
        return response()->json(['respuesta' => 1]);
    }

    private function getVentasYear(Request $r): JsonResponse
    {
        $gate   = (int) Session::get('MM_Gate', 1);
        $userId = Session::get('MM_VendedorId') ?? Session::get('MM_Username');
        return response()->json($this->sp('ws_getVentasYear', [$userId, $r->input('inicio', date('Y')), $gate]));
    }

    private function getVentasYearGerente(Request $r): JsonResponse
    {
        $userId = Session::get('MM_GerenteId') ?? Session::get('MM_Username');
        return response()->json($this->sp('ws_getVentasYear', [$userId, $r->input('inicio', date('Y')), 4]));
    }

    private function getCotizacion(Request $r): JsonResponse
    {
        $custId = $r->input('custId') ?? Session::get('MM_CustId', '');
        $cotId  = (int) ($r->input('CotizacionId', 0));
        return response()->json($this->cotizacion->getCotizacion($custId, $cotId));
    }

    private function getCotizaciones(): JsonResponse
    {
        $custId = Session::get('MM_CustId') ?? Session::get('MM_Username');
        $gate   = (int) Session::get('MM_Gate', 1);
        return response()->json($this->sp('ws_getCotizaciones', [$custId, $gate]));
    }

    private function setCotizacionId(Request $r): JsonResponse
    {
        Session::put('MM_CotizacionId', $r->input('CotizacionId', 0));
        return response()->json(['respuesta' => 1]);
    }

    private function guardaItem(Request $r): JsonResponse
    {
        return response()->json($this->cotizacion->guardaItem($r->all()));
    }

    private function actualizaDetalle(Request $r): JsonResponse
    {
        return response()->json($this->cotizacion->actualizaDetalle($r->all()));
    }

    private function borrarItem(Request $r): JsonResponse
    {
        return response()->json($this->cotizacion->eliminaItem(
            (int) $r->input('CotizacionId', 0),
            (int) $r->input('DetalleId', 0)
        ));
    }

    private function addCarrito(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_addCarrito', [
            Session::get('MM_CustId', ''),
            $r->input('invtid', ''),
            $r->input('cantidad', 1),
            Session::get('MM_Username'),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    private function goAgregar(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_agregarItemCotizacion', [
            Session::get('MM_CustId', ''),
            $r->input('invtid', ''),
            Session::get('MM_Username'),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    private function cotIntoOrder(Request $r): JsonResponse
    {
        return response()->json($this->cotizacion->confirma((int) $r->input('CotizacionId', 0), $r->all()));
    }

    private function guardaAtencion(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_guardaAtencion', [
            $r->input('Atencion', Session::get('MM_CustId', '')),
            $r->input('CotizacionId', 0),
            $r->input('Email', Session::get('MM_Correo', '')),
            $r->input('Descripcion', ''),
            $r->input('Mensaje', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 1]);
    }

    private function checkPrice(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_precioLista', [
            $r->input('invtid', ''),
            $r->input('cantidad', 1),
            Session::get('MM_CustId', ''),
            Session::get('MM_Factor', '1'),
            Session::get('MM_Moneda', 'MXN'),
        ]);
        return response()->json($rows[0] ?? []);
    }

    private function getProductos(Request $r): JsonResponse
    {
        $query = $r->input('list') ?? $r->input('q') ?? $r->input('string', '');
        if (empty($query)) return response()->json([]);
        $data = $this->productos->getProductos($query, $r->input('familia', ''), $r->input('linea', ''));
        return response()->json($data);
    }

    private function getDetalleProducto(Request $r): JsonResponse
    {
        $invtId = $r->input('InvtId') ?? $r->input('invtid', '');
        return response()->json($this->productos->getDetalle($invtId));
    }

    private function validaProducto(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_validaProducto', [$r->input('InvtId', ''), Session::get('MM_CustId', '')]);
        return response()->json($rows[0] ?? ['valido' => false]);
    }

    private function autocompletarCodigos(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_getCodigos', [$r->input('string', '')]);
        return response()->json($rows);
    }

    private function getAplicacion(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_tecDoc', [$r->input('InvtId', '')]);
        return response()->json($rows);
    }

    private function getModelos(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_getModels', [$r->input('InvtId', '')]);
        return response()->json($rows);
    }

    private function getMotor(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_getMotors', [$r->input('InvtId', '')]);
        return response()->json($rows);
    }

    private function getRelacionados(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_getComponentes', [$r->input('InvtId', ''), Session::get('MM_CustId', '')]);
        return response()->json($rows);
    }

    private function getCatalogo(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_getCatalogo', [$r->input('string', ''), Session::get('MM_CustId', '')]);
        return response()->json($rows);
    }

    private function getExistencias(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_getExistencias', [$r->input('InvtId', '')]);
        return response()->json($rows);
    }

    private function getMarcas(): JsonResponse
    {
        return response()->json($this->sp('ws_getManufacturers'));
    }

    private function getFavorites(): JsonResponse
    {
        $rows = $this->sp('ws_getFavorites', [Session::get('MM_CustId') ?? Session::get('MM_Username')]);
        return response()->json($rows);
    }

    private function getHistory(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_getHistory', [$r->input('InvtId', ''), Session::get('MM_CustId') ?? Session::get('MM_Username')]);
        return response()->json($rows);
    }

    private function rProductos(): JsonResponse
    {
        return response()->json($this->sp('ws_consultaProductos', [Session::get('MM_CustId', '')]));
    }

    private function removeReference(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_validaMarcaProducto', [Session::get('MM_Username'), $r->input('InvtId', '')]);
        return response()->json($rows[0] ?? ['respuesta' => 1]);
    }

    private function fileProductos(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_getCatalogoDetail', [$r->input('catalogoId', 0), Session::get('MM_Username')]);
        return response()->json($rows);
    }

    private function getMenuSideBar(Request $r): JsonResponse
    {
        $gate = (int) Session::get('MM_Gate', 1);
        return response()->json($this->sp('ws_getMenuSideBar', [$gate, $r->input('familia', ''), $r->input('marca', '')]));
    }

    private function cargaMenuUser(): JsonResponse
    {
        return response()->json($this->sp('ws_menuUsuarios', [Session::get('MM_Username')]));
    }

    private function getMensajes(): JsonResponse
    {
        return response()->json($this->sp('ws_correos', [Session::get('MM_Username')]));
    }

    private function getPreferencias(): JsonResponse
    {
        return response()->json($this->sp('ws_getPreferencias', [Session::get('MM_Username')]));
    }

    private function getTipoPago(): JsonResponse
    {
        return response()->json($this->sp('ws_getPagosTipo'));
    }

    private function gDGenerales(): JsonResponse
    {
        return response()->json($this->sp('ws_getTC'));
    }

    private function acceptLegals(Request $r): JsonResponse
    {
        return response()->json(['respuesta' => 1]);
    }

    private function setDispositivo(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_setSessions', [Session::get('MM_Username'), $r->input('token', ''), $r->input('tipo', 'web')]);
        return response()->json($rows[0] ?? ['respuesta' => 1]);
    }

    // ── Aclaraciones / Tickets ─────────────────────────────────────────────────

    private function getAtencionClientes(): JsonResponse
    {
        $gate = (int) Session::get('MM_Gate', 1);
        return response()->json($this->sp('ws_atencionClientes', [Session::get('MM_Username', ''), $gate]));
    }

    private function getFacturasCodigo(Request $r): JsonResponse
    {
        // Buscar factura por código — SP: ws_getClientesFacturas
        $gate = (int) Session::get('MM_Gate', 1);
        $rows = $this->sp('ws_getClientesFacturas', [
            Session::get('MM_VendedorId') ?? Session::get('MM_Username', ''),
            $gate,
            $r->input('factura', ''),
        ]);
        return response()->json($rows);
    }

    private function getDetalleTicket(Request $r): JsonResponse
    {
        return response()->json($this->sp('ws_getDetalleTicketAclaracion', [
            $r->input('idHeader') ?? $r->input('factura', ''),
        ]));
    }

    private function getSeguimientoTickets(): JsonResponse
    {
        return response()->json($this->sp('ws_seguimientoTickets', [
            Session::get('MM_Username', ''),
            (int) Session::get('MM_Perfil', 1),
        ]));
    }

    private function getTicketsAgrupados(Request $r): JsonResponse
    {
        return response()->json($this->sp('ws_ticketsAgrupados', [
            Session::get('MM_CustId', ''),
            $r->input('idHeaderGuia') ?? $r->input('rguia', ''),
        ]));
    }

    private function getRallyFactura(Request $r): JsonResponse
    {
        return response()->json($this->sp('ws_rallyFactura', [
            Session::get('MM_VendedorId') ?? Session::get('MM_Username', ''),
            (int) Session::get('MM_Perfil', 1),
            $r->input('periodo', date('Y-m')),
        ]));
    }

    private function saveAclaracion(Request $r): JsonResponse
    {
        $rows = $this->sp('ws_saveAclaracion', [
            Session::get('MM_CustId', ''),
            $r->input('factura', ''),
            Session::get('MM_Username', ''),
            $r->input('comentarios', ''),
            $r->input('detalle', ''),
            $r->input('rguia', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    private function removeAclaracion(Request $r): JsonResponse
    {
        // Genera nota de crédito como cierre de aclaración
        $rows = $this->sp('ws_generaNotaCredito', [
            $r->input('CotizacionId', 0),
            $r->input('ShipToId', ''),
            $r->input('tPago', ''),
            $r->input('usoCFDI', 'G03'),
            Session::get('MM_CustId', ''),
            $r->input('mPago', ''),
            $r->input('ordCustomer', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    private function getImagenesAclaracion(Request $r): JsonResponse
    {
        return response()->json($this->sp('ws_getAclaracionesImagenes', [
            Session::get('MM_CustId', ''),
            $r->input('idDetail', 0),
            (int) Session::get('MM_Gate', 1),
        ]));
    }
}
