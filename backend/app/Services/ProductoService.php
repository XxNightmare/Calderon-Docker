<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;

class ProductoService
{
    public function __construct(private ApiCalderonClient $api) {}

    /**
     * Lista de productos paginada — endpoint SDK-Calderon.
     */
    public function getProductos(string $query = '', string $familia = '', string $linea = ''): array
    {
        // SP directo: ws_getProductos(@custId, @list, @limit, @pagina, @filas, @slist, @familia, @linea)
        if (empty($query)) {
            return [];
        }

        $pdo  = \Illuminate\Support\Facades\DB::connection('sqlsrv')->getPdo();
        $stmt = $pdo->prepare('EXEC ws_getProductos ?, ?, ?, ?, ?, ?, ?, ?');
        $stmt->execute([
            Session::get('MM_CustId', ''),
            $query,
            1,      // @limit = 1 activa modo de búsqueda simple
            1,      // @pagina
            200,    // @filas
            $query, // @slist
            $familia,
            $linea,
        ]);
        return $stmt->fetchAll(\PDO::FETCH_ASSOC) ?: [];
    }

    /**
     * Detalle de un producto por invtId.
     */
    public function getDetalle(string $invtId): array
    {
        return $this->api->get("/productos/{$invtId}");
    }

    /**
     * Búsqueda por texto.
     */
    public function buscar(string $query): array
    {
        return $this->api->get('/productos', '?q=' . urlencode($query));
    }

    /**
     * Productos por categoría.
     */
    public function porCategoria(string $categoria): array
    {
        return $this->api->get('/productos', '?categoria=' . urlencode($categoria));
    }

    /**
     * Gate helper — devuelve el gate de la sesión activa.
     */
    public function gateActual(): int
    {
        return (int) Session::get('MM_Gate', 1);
    }
}
