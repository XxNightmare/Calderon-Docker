<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\URL;
use App\Mail\ActivacionCuenta;
use App\Mail\RecuperacionPassword;

class RegistroService
{
    /**
     * Registra nuevo usuario web.
     * SP: ws_registro (CALDERONWEB)
     */
    public function registro(array $data): array
    {
        $rows = DB::connection('web')->select(
            'EXEC ws_registro ?, ?, ?, ?, ?, ?',
            [
                strtoupper(trim($data['usuario']   ?? '')),
                strtoupper(trim($data['nombre']    ?? '')),
                trim($data['correo']               ?? ''),
                strtoupper(trim($data['password']  ?? '')),
                trim($data['telefono']             ?? ''),
                trim($data['empresa']              ?? ''),
            ]
        );

        if (empty($rows)) {
            return ['respuesta' => 0, 'mensaje' => 'Error al registrar'];
        }

        $row = (array) $rows[0];

        if (($row['respuesta'] ?? 0) == 1) {
            $this->enviarActivacion($data['correo'], $data['usuario']);
        }

        return $row;
    }

    /**
     * Genera URL firmada (24h) y envía correo de activación.
     */
    public function enviarActivacion(string $correo, string $usuario): void
    {
        $url = URL::temporarySignedRoute(
            'registro.activar',
            now()->addHours(24),
            ['usuario' => $usuario]
        );

        Mail::to($correo)->send(new ActivacionCuenta($usuario, $url));
    }

    /**
     * Activa la cuenta del usuario.
     * SP: ws_activarCuenta (CALDERONWEB)
     */
    public function activarCuenta(string $usuario): array
    {
        $rows = DB::connection('web')->select(
            'EXEC ws_activarCuenta ?',
            [strtoupper(trim($usuario))]
        );

        return empty($rows) ? ['respuesta' => 0] : (array) $rows[0];
    }

    /**
     * Inicia recuperación de contraseña.
     * SP: ws_recuperaPassword (CALDERONWEB)
     */
    public function recuperaPassword(string $correo): array
    {
        $rows = DB::connection('web')->select(
            'EXEC ws_recuperaPassword ?',
            [trim($correo)]
        );

        if (empty($rows)) {
            return ['respuesta' => 0];
        }

        $row = (array) $rows[0];

        if (($row['respuesta'] ?? 0) == 1) {
            $url = URL::temporarySignedRoute(
                'registro.reset',
                now()->addHours(2),
                ['usuario' => $row['Usuario'] ?? '']
            );
            Mail::to($correo)->send(new RecuperacionPassword($row['Nombre'] ?? '', $url));
        }

        return $row;
    }

    /**
     * Guarda nueva contraseña.
     * SP: ws_setPassword (CALDERONWEB)
     */
    public function setPassword(string $usuario, string $password): array
    {
        $rows = DB::connection('web')->select(
            'EXEC ws_setPassword ?, ?',
            [strtoupper(trim($usuario)), strtoupper(trim($password))]
        );

        return empty($rows) ? ['respuesta' => 0] : (array) $rows[0];
    }
}
