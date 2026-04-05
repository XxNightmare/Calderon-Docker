<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\ProductoService;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/**
 * Puente SOAP → REST para clientes legacy que consumen ws/serverEx.php
 * Parsea el envelope SOAP y delega al ProductoService existente.
 */
class SoapBridgeController extends Controller
{
    public function __construct(private ProductoService $productos) {}

    /**
     * POST /ws/soap
     */
    public function handle(Request $request): Response
    {
        $body   = $request->getContent();
        $action = $request->header('SOAPAction', '');

        // Determinar operación desde SOAPAction o cuerpo
        if (str_contains($action, 'getProductos') || str_contains($body, 'getProductos')) {
            return $this->respuestaGetProductos($body);
        }

        return $this->faultResponse('UnsupportedOperation', 'Operación no soportada');
    }

    private function respuestaGetProductos(string $body): Response
    {
        // Extraer parámetro filter del XML si existe
        $filter = '';
        if (preg_match('/<filter>(.*?)<\/filter>/s', $body, $m)) {
            $filter = '?q=' . urlencode(trim($m[1]));
        }

        $productos = $this->productos->getProductos($filter);
        $json      = htmlspecialchars(json_encode($productos), ENT_XML1);

        $xml = <<<XML
<?xml version="1.0" encoding="UTF-8"?>
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Body>
    <getProductosResponse>
      <return>{$json}</return>
    </getProductosResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
XML;

        return response($xml, 200, ['Content-Type' => 'text/xml; charset=UTF-8']);
    }

    private function faultResponse(string $code, string $message): Response
    {
        $xml = <<<XML
<?xml version="1.0" encoding="UTF-8"?>
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Body>
    <SOAP-ENV:Fault>
      <faultcode>{$code}</faultcode>
      <faultstring>{$message}</faultstring>
    </SOAP-ENV:Fault>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
XML;

        return response($xml, 500, ['Content-Type' => 'text/xml; charset=UTF-8']);
    }
}
