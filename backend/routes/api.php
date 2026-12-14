<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EntityController;
use App\Http\Controllers\ActivityController;

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::get('/entities', [EntityController::class, 'index']);

    Route::get('/activities', [ActivityController::class, 'index']);

    Route::post('/activities', [ActivityController::class, 'store']);

    Route::patch('/activities/{id}', [ActivityController::class, 'update'])
        ->whereNumber('id');

});
