<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'service' => config('app.name'),
        'status' => 'ok',
        'admin_panel' => url('/admin'),
        'api_v1' => url('/api/v1/profile'),
        'frontend_url' => config('portfolio.frontend_url'),
    ]);
});
