<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ApiCalderonClient
{
    private string $baseUrl;
    private string $apiKey;
    private string $appName;

    public function __construct()
    {
        $this->baseUrl  = rtrim(config('calderon.api_host'), '/');
        $this->apiKey   = config('calderon.api_key');
        $this->appName  = config('calderon.app_name');
    }

    private function headers(): array
    {
        return [
            'X-API-KEY' => $this->apiKey,
            'APP-NAME'  => $this->appName,
        ];
    }

    public function get(string $endpoint, string $filter = ''): array
    {
        $url = $this->baseUrl . $endpoint . $filter;

        try {
            $response = Http::withHeaders($this->headers())->timeout(15)->get($url);

            if ($response->failed()) {
                Log::warning("ApiCalderon GET falló: $url", ['status' => $response->status()]);
                return [];
            }

            return $response->json() ?? [];
        } catch (\Exception $e) {
            Log::error("ApiCalderon GET excepción: {$e->getMessage()}", ['url' => $url]);
            return [];
        }
    }

    public function post(string $endpoint, array $data = []): array
    {
        $url = $this->baseUrl . $endpoint;

        try {
            $response = Http::withHeaders($this->headers())->timeout(15)->post($url, $data);

            if ($response->failed()) {
                Log::warning("ApiCalderon POST falló: $url", ['status' => $response->status()]);
                return [];
            }

            return $response->json() ?? [];
        } catch (\Exception $e) {
            Log::error("ApiCalderon POST excepción: {$e->getMessage()}", ['url' => $url]);
            return [];
        }
    }
}
