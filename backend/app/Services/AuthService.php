<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;

class AuthService
{
    /**
     * Llama al SP ws_loginWebsales y devuelve el row o null si falló.
     */
    public function login(string $usuario, string $password): ?array
    {
        $rows = DB::connection('login')->select(
            'EXEC ws_loginWebsales ?, ?',
            [strtoupper(trim($usuario)), strtoupper(trim($password))]
        );

        if (empty($rows)) {
            return null;
        }

        $row = (array) $rows[0];

        if (($row['respuesta'] ?? 0) != 1) {
            return null;
        }

        return $row;
    }

    /**
     * Persiste el payload en la sesión Laravel (claves MM_ para uso interno).
     * Almacena todos los campos del SP para que sessions() pueda devolverlos.
     */
    public function storeSession(array $row): void
    {
        $perfil = (int) trim($row['Perfil'] ?? 0);

        // Limpiar sesión anterior
        Session::forget([
            'MM_Username', 'MM_Usuario', 'MM_Perfil', 'MM_Conectado',
            'MM_NombreCompleto', 'MM_CustId', 'MM_VendedorId', 'MM_ncVendedor',
            'MM_SupervisorId', 'MM_ncSupervisor', 'MM_GerenteId', 'MM_ncGerente',
            'MM_DirectorId', 'MM_ncDirector', 'MM_Factor', 'MM_FactorPrecio',
            'MM_Moneda', 'MM_FormaPago', 'MM_usoCFDI', 'MM_Gate', 'MM_Dispositivo',
            'Legals',
        ]);

        $usuario  = trim($row['Usuario']  ?? '');
        $userName = trim($row['UserName'] ?? $usuario);

        Session::put('MM_Username',  $usuario);
        Session::put('MM_Usuario',   $usuario);
        Session::put('MM_Perfil',    $perfil);
        Session::put('MM_Conectado', $userName);
        Session::put('Legals',       $row['Legals'] ?? 0);

        if ($perfil == 1) {
            Session::put('MM_NombreCompleto', $userName);
            Session::put('MM_CustId',         $usuario);
            Session::put('MM_VendedorId',     trim($row['Vendedor']      ?? ''));
            Session::put('MM_Factor',         trim($row['FactorTC']       ?? '1'));
            Session::put('MM_FactorPrecio',   trim($row['factorPrecio']   ?? '5.0'));
            Session::put('MM_Moneda',         trim($row['Moneda']         ?? 'MXN'));
            Session::put('MM_FormaPago',      trim($row['formaPago']      ?? ''));
            Session::put('MM_usoCFDI',        trim($row['usoCFDI']        ?? ''));
            Session::put('MM_Gate', 1);
        } elseif ($perfil == 2) {
            Session::put('MM_VendedorId',   $usuario);
            Session::put('MM_ncVendedor',   $userName);
            Session::put('MM_Factor',       '1');
            Session::put('MM_FactorPrecio', '5.0');
            Session::put('MM_Moneda',       'MXN');
            Session::put('MM_Gate', 2);
        } elseif ($perfil == 3) {
            Session::put('MM_SupervisorId', $usuario);
            Session::put('MM_ncSupervisor', $userName);
            Session::put('MM_Factor',       '1');
            Session::put('MM_FactorPrecio', '5.0');
            Session::put('MM_Moneda',       'MXN');
            Session::put('MM_Gate', 3);
        } elseif ($perfil == 4) {
            Session::put('MM_GerenteId',  $usuario);
            Session::put('MM_ncGerente',  $userName);
            Session::put('MM_Factor',     '1');
            Session::put('MM_FactorPrecio', '5.0');
            Session::put('MM_Moneda',     'MXN');
            Session::put('MM_Gate', 4);
        } elseif ($perfil == 5) {
            Session::put('MM_DirectorId', $usuario);
            Session::put('MM_ncDirector', $userName);
            Session::put('MM_Factor',     '1');
            Session::put('MM_FactorPrecio', '5.0');
            Session::put('MM_Moneda',     'MXN');
            Session::put('MM_Gate', 5);
        }

        Session::regenerate();
    }

    /**
     * Construye la respuesta JSON del login (claves que espera el frontend).
     */
    public function buildLoginResponse(array $row): array
    {
        $perfil       = (int) trim($row['Perfil'] ?? 0);
        $usuario      = trim($row['Usuario']  ?? '');
        $userName     = trim($row['UserName'] ?? $usuario);
        $cotizacionId = trim($row['Cotizacion_Id'] ?? 0);
        $showSugerido = trim($row['showSugerido'] ?? 0);
        $factor       = trim($row['FactorTC'] ?? '1');
        $moneda       = trim($row['Moneda']   ?? 'MXN');

        return [
            'respuesta'      => 1,
            'Usuario'        => $usuario,
            'Perfil'         => $perfil,
            'NombreCompleto' => $userName,
            'Session'        => 'Valida',
            'Factor'         => $factor,
            'Cotizacion_id'  => $cotizacionId,
            'Moneda'         => $moneda,
            'showSugerido'   => $showSugerido,
        ];
    }

    /**
     * Construye la respuesta JSON de sessions() (claves que espera el frontend).
     */
    public function buildSessionsResponse(): ?array
    {
        if (!Session::has('MM_Usuario')) {
            return null;
        }

        return [
            'Session'        => 'Valida',
            'Usuario'        => Session::get('MM_Usuario'),
            'Perfil'         => Session::get('MM_Perfil', 0),
            'tipo'           => Session::get('MM_Perfil', 0),
            'NombreCompleto' => Session::get('MM_Conectado', ''),
            'custid'         => Session::get('MM_CustId', ''),
            'Moneda'         => Session::get('MM_Moneda', 'MXN'),
            'Legals'         => Session::get('Legals', 0),
            'Dispositivo'    => Session::get('MM_Dispositivo', 2),
        ];
    }

    /**
     * Destruye la sesión.
     */
    public function logout(): void
    {
        Session::flush();
        Session::regenerate(true);
    }

    /**
     * Retorna el payload de sesión activo (claves MM_ internas).
     */
    public function currentSession(): array
    {
        return Session::all();
    }
}
