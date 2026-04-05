<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\DashboardService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __construct(private DashboardService $dashboard) {}

    /**
     * GET /api/dashboard
     */
    public function index(): JsonResponse
    {
        return response()->json($this->dashboard->getInicio());
    }

    /**
     * GET /api/dashboard/kpis?periodo=mes
     */
    public function kpis(Request $request): JsonResponse
    {
        return response()->json($this->dashboard->getKPIs($request->get('periodo', 'mes')));
    }

    /**
     * GET /api/dashboard/notificaciones
     */
    public function notificaciones(): JsonResponse
    {
        return response()->json($this->dashboard->getNotificaciones());
    }
}
