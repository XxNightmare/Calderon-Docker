<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;

class CotizacionService
{
    /**
     * Guarda / actualiza un ítem en la cotización.
     * SP: ws_cotizar
     * @cliente, @cotizacion_id, @detalle_id, @producto, @cantidad, @punitario,
     * @descuento, @autorizadescuento, @vendedor, @capturo, @atencion,
     * @TipoCambio, @siteId, @precioCliente, @standardPack, @moneda, @promoId
     */
    public function guardaItem(array $input): array
    {
        $s = Session::all();

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_cotizar ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?',
            [
                $s['MM_CustId']          ?? $s['MM_VendedorId'] ?? '',  // @cliente
                $input['CotizacionId']   ?? 0,                           // @cotizacion_id
                $input['DetalleId']      ?? 0,                           // @detalle_id
                $input['invtid']         ?? '',                          // @producto
                $input['cantidad']       ?? 1,                           // @cantidad
                $input['precio']         ?? 0,                           // @punitario
                0,                                                        // @descuento
                ' ',                                                      // @autorizadescuento
                $s['MM_VendedorId']      ?? $s['MM_Username'] ?? '',     // @vendedor
                $s['MM_Username']        ?? '',                          // @capturo
                $s['MM_Username']        ?? '',                          // @atencion
                $s['MM_Factor']          ?? '1',                         // @TipoCambio
                $input['siteId']         ?? '01',                        // @siteId
                $input['precioCliente']  ?? 0,                           // @precioCliente
                $input['standardPack']   ?? 1,                           // @standardPack
                $s['MM_Moneda']          ?? 'MXN',                       // @moneda
                $input['promoId']        ?? '',                          // @promoId
            ]
        );

        return empty($rows) ? [] : (array) $rows[0];
    }

    /**
     * Actualiza una línea de cotización.
     * SP: ws_actualizaCotizacion
     * @CotizacionId, @DetalleId, @cantidad, @precio, @usuario, @Invtid, @Custid
     */
    public function actualizaDetalle(array $input): array
    {
        $s = Session::all();

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_actualizaCotizacion ?, ?, ?, ?, ?, ?, ?',
            [
                $input['CotizacionId'] ?? 0,
                $input['DetalleId']    ?? 0,
                $input['cantidad']     ?? 1,
                $input['precio']       ?? 0,
                $s['MM_Username']   ?? '',
                $input['invtid']       ?? '',
                $s['MM_CustId']     ?? '',
            ]
        );

        return empty($rows) ? [] : (array) $rows[0];
    }

    /**
     * Detalle de cotización.
     * SP: ws_DetalleCotizacion(@cotizacion_id, @cliente)
     */
    public function getCotizacion(string $custId, int $cotizacionId = 0): array
    {
        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_DetalleCotizacion ?, ?',
            [$cotizacionId, $custId]
        );

        return array_map(fn($r) => (array) $r, $rows);
    }

    /**
     * Elimina un ítem de la cotización.
     * SP: ws_elimnaItemCotizacion(@CotizacionId, @DetalleId, @usuario, @Custid)
     * Nota: typo en BD — "elimna" no "elimina"
     */
    public function eliminaItem(int $cotizacionId, int $detalleId): array
    {
        $s = Session::all();

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_elimnaItemCotizacion ?, ?, ?, ?',
            [
                $cotizacionId,
                $detalleId,
                $s['MM_Username'] ?? '',
                $s['MM_CustId']   ?? '',
            ]
        );

        return empty($rows) ? [] : (array) $rows[0];
    }

    /**
     * Convierte cotización en pedido.
     * SP: ws_cotizacionToOrder
     * @cotizacion_id, @ShipToId, @tPago, @usoCFDI, @cliente, @mPago, @ordCustomer
     */
    public function confirma(int $cotizacionId, array $extra = []): array
    {
        $s = Session::all();

        $rows = DB::connection('sqlsrv')->select(
            'EXEC ws_cotizacionToOrder ?, ?, ?, ?, ?, ?, ?',
            [
                $cotizacionId,
                $extra['ShipToId']     ?? '',
                $extra['tPago']        ?? '',
                $extra['usoCFDI']      ?? 'G03',
                $s['MM_CustId']     ?? '',
                $extra['mPago']        ?? '',
                $extra['ordCustomer']  ?? '',
            ]
        );

        return empty($rows) ? [] : (array) $rows[0];
    }
}
