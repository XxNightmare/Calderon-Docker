<?php

namespace App\Http\Controllers\Mobile;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Intranet / RRHH — usa la conexión 'rh' (CALDERONRH)
 * Migrado completo desde mobile/pDb.php (60 acciones)
 */
class IntranetController extends Controller
{
    private function user(Request $request): string
    {
        return $request->get('_mobile_session', [])['MM_Username'] ?? '';
    }

    private function sp(string $sp, array $params = []): array
    {
        $placeholders = implode(', ', array_fill(0, count($params), '?'));
        $sql = $placeholders ? "EXEC {$sp} {$placeholders}" : "EXEC {$sp}";
        $rows = DB::connection('rh')->select($sql, $params);
        return array_map(fn($r) => (array) $r, $rows);
    }

    // ── Dashboard ─────────────────────────────────────────────────────────────

    public function getInicio(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getInicio', [$this->user($request)]));
    }

    public function getSessions(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getSessions', [$this->user($request)]));
    }

    public function getMenuUsuarios(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getMenuUsuarios', [$this->user($request)]));
    }

    public function getMenus(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getMenus', [$this->user($request)]));
    }

    // ── Encuestas ─────────────────────────────────────────────────────────────

    public function getEncuesta(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getEncuesta', [$this->user($request)]));
    }

    public function listaEncuestas(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_listaEncuestas', [$this->user($request)]));
    }

    public function getListaEncuestas(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getListaEncuestas', [$this->user($request)]));
    }

    public function setRespuestaEncuesta(Request $request): JsonResponse
    {
        $request->validate(['encuestaId' => 'required|integer', 'respuesta' => 'required|string']);
        $rows = $this->sp('ws_set_respuestaEncuesta', [
            $this->user($request), $request->encuestaId, $request->respuesta,
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function setRespuestaEncuestaTNueve(Request $request): JsonResponse
    {
        $request->validate(['encuestaId' => 'required|integer', 'respuesta' => 'required|string']);
        $rows = $this->sp('ws_set_respuestaEncuesta_tNueve', [
            $this->user($request), $request->encuestaId, $request->respuesta,
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function setDatosRespuestas(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_setDatosRespuestas', [
            $this->user($request),
            $request->get('encuestaId', 0),
            $request->get('datos', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    // ── Evaluaciones ──────────────────────────────────────────────────────────

    public function getEvaluados(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getEvaluados', [$this->user($request)]));
    }

    public function getListaEvaluados(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getListaEvaluados', [$this->user($request)]));
    }

    public function getResultados(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getResultados', [$this->user($request)]));
    }

    public function getPeriodos(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getPeriodos', [$this->user($request)]));
    }

    // ── Aclaraciones ──────────────────────────────────────────────────────────

    public function getAclaraciones(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getAclaraciones', [$this->user($request)]));
    }

    public function getAclaracionesProcesadas(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getAclaracionesProcesadas', [$this->user($request)]));
    }

    public function getStatsAclaraciones(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getStatsAclaraciones', [$this->user($request)]));
    }

    public function getStatsAclaracionesConcepto(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getStatsAclaracionesConcepto', [$this->user($request)]));
    }

    public function getStatsAclaracionesConceptoVendedor(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getStatsAclaracionesConceptoVendedor', [$this->user($request)]));
    }

    public function getStatsAclaracionesConceptoZona(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getStatsAclaracionesConceptoZona', [$this->user($request)]));
    }

    public function getStatsAclaracionesMarcas(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getStatsAclaracionesMarcas', [$this->user($request)]));
    }

    public function getStatsAclaracionesStatus(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getStatsAclaracionesStatus', [$this->user($request)]));
    }

    public function posGetDetalleAclaraciones(Request $request): JsonResponse
    {
        $request->validate(['aclaracionId' => 'required|integer']);
        return response()->json($this->sp('ws_pos_getDetalleAclaraciones', [
            $this->user($request), $request->aclaracionId,
        ]));
    }

    // ── Tickets / Atención a clientes ─────────────────────────────────────────

    public function getTicketDetail(Request $request): JsonResponse
    {
        $request->validate(['ticketId' => 'required|string']);
        return response()->json($this->sp('ws_getTicketDetail', [$this->user($request), $request->ticketId]));
    }

    public function intraGetDetalleTicket(Request $request): JsonResponse
    {
        $request->validate(['ticketId' => 'required|string']);
        return response()->json($this->sp('ws_intra_getDetalleTicket', [$this->user($request), $request->ticketId]));
    }

    public function setDiagnostico(Request $request): JsonResponse
    {
        $request->validate(['ticketId' => 'required|string', 'diagnostico' => 'required|string']);
        $rows = $this->sp('ws_setDiagnostico', [
            $this->user($request), $request->ticketId, $request->diagnostico,
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function setValidacion(Request $request): JsonResponse
    {
        $request->validate(['ticketId' => 'required|string', 'validacion' => 'required|string']);
        $rows = $this->sp('ws_setValidacion', [
            $this->user($request), $request->ticketId, $request->validacion,
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function intraGuardarRecibo(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_ws_guardarRecibo', [
            $this->user($request),
            $request->get('ticketId', ''),
            $request->get('monto', 0),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function intraSaveNotaCredito(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_intra_SaveNotaCredito', [
            $this->user($request),
            $request->get('ticketId', ''),
            $request->get('monto', 0),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function imageAtencionClientes(Request $request): JsonResponse
    {
        $request->validate(['ticketId' => 'required|string']);
        return response()->json($this->sp('ws_imageAtencionClientes', [$this->user($request), $request->ticketId]));
    }

    public function imagenesTickets(Request $request): JsonResponse
    {
        $request->validate(['ticketId' => 'required|string']);
        return response()->json($this->sp('ws_imagenesTickets', [$this->user($request), $request->ticketId]));
    }

    // ── Recibo / Factura excepciones ──────────────────────────────────────────

    public function getRecibo(Request $request): JsonResponse
    {
        $request->validate(['reciboId' => 'required|string']);
        return response()->json($this->sp('ws_getRecibo', [$this->user($request), $request->reciboId]));
    }

    public function imageRecibo(Request $request): JsonResponse
    {
        $request->validate(['reciboId' => 'required|string']);
        return response()->json($this->sp('ws_imageRecibo', [$this->user($request), $request->reciboId]));
    }

    public function getExcepcionFacturas(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getExcepcionFacturas', [$this->user($request)]));
    }

    public function registrarExcepcion(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_registrarExcepcion', [
            $this->user($request),
            $request->get('facturaId', ''),
            $request->get('motivo', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function getReasonCodes(): JsonResponse
    {
        return response()->json($this->sp('ws_getReasonCodes'));
    }

    // ── Catálogos / Listas ────────────────────────────────────────────────────

    public function getCatalogos(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getCatalogos', [$this->user($request)]));
    }

    public function getCatalogoPreview(Request $request): JsonResponse
    {
        $request->validate(['catalogoId' => 'required|integer']);
        return response()->json($this->sp('ws_getCatalogoPreview', [$this->user($request), $request->catalogoId]));
    }

    public function getCatalogoDetail(Request $request): JsonResponse
    {
        $request->validate(['catalogoId' => 'required|integer']);
        return response()->json($this->sp('ws_getCatalogoDetail', [$this->user($request), $request->catalogoId]));
    }

    public function saveCatalogos(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_saveCatalogos', [
            $this->user($request),
            $request->get('catalogoId', 0),
            $request->get('datos', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function getListaProductosCatalogo(Request $request): JsonResponse
    {
        $request->validate(['catalogoId' => 'required|integer']);
        return response()->json($this->sp('ws_getListaProductosCatalogo', [$this->user($request), $request->catalogoId]));
    }

    public function getList(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getList', [$this->user($request)]));
    }

    public function saveLista(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_saveLista', [
            $this->user($request),
            $request->get('listaId', 0),
            $request->get('datos', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function getFamilias(): JsonResponse
    {
        return response()->json($this->sp('ws_getFamilias'));
    }

    // ── Publicaciones / Comunicación ─────────────────────────────────────────

    public function getPublicaciones(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getPublicaciones', [$this->user($request)]));
    }

    public function getNegociacionesEspeciales(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getNegociacionesEspeciales', [$this->user($request)]));
    }

    // ── Acuerdos / Colaboradores ─────────────────────────────────────────────

    public function getAcuerdos(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getAcuerdos', [$this->user($request)]));
    }

    public function editAcuerdos(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_editAcuerdos', [
            $this->user($request),
            $request->get('acuerdoId', 0),
            $request->get('datos', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function getColaboradores(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getColaboradores', [$this->user($request)]));
    }

    public function editColaboradores(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_editColaboradores', [
            $this->user($request),
            $request->get('colaboradorId', 0),
            $request->get('datos', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    // ── Empleados / Departamentos ─────────────────────────────────────────────

    public function altaEmpleados(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_altaEmpleados', [
            $this->user($request),
            $request->get('datos', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function getListaDeptos(): JsonResponse
    {
        return response()->json($this->sp('ws_getListaDeptos'));
    }

    public function getLocations(Request $request): JsonResponse
    {
        return response()->json($this->sp('ws_getLocations', [$this->user($request)]));
    }

    // ── Utilidades ────────────────────────────────────────────────────────────

    public function searchCustid(Request $request): JsonResponse
    {
        $request->validate(['q' => 'required|string|min:2']);
        return response()->json($this->sp('ws_searchCustid', [$request->q]));
    }

    public function combine(Request $request): JsonResponse
    {
        $rows = $this->sp('ws_combine', [
            $this->user($request),
            $request->get('datos', ''),
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function uploadImage(Request $request): JsonResponse
    {
        // Imagen en base64 — se pasa al SP como string
        $request->validate(['imagen' => 'required|string', 'referencia' => 'required|string']);
        $rows = $this->sp('ws_uploadImage', [
            $this->user($request),
            $request->referencia,
            $request->imagen,
        ]);
        return response()->json($rows[0] ?? ['respuesta' => 0]);
    }

    public function vPrevia(Request $request): JsonResponse
    {
        $request->validate(['id' => 'required|string']);
        return response()->json($this->sp('ws_vPrevia', [$this->user($request), $request->id]));
    }
}
