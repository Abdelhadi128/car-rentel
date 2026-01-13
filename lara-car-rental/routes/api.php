<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CarController;
use App\Http\Controllers\ReservationController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function(Request $request){
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/register', [AuthController::class, 'register'])->middleware('web');

Route::post('/login', [AuthController::class,'login'])->middleware('web');


Route::post('/logout', [AuthController::class,'logout'])->middleware('auth:sanctum');

// Cars routes
Route::get('/cars', [CarController::class,'index']);
Route::get('/cars/{car}', [CarController::class,'show']);
// Route::apiResource('cars', CarController::class)->only('store', 'update', 'destroy')->middleware('auth:sanctum');

// users
Route::apiResource('users', UserController::class)->middleware('auth:sanctum');

// resevations
Route::apiResource('reservation', ReservationController::class)->middleware('auth:sanctum');

// Route::middleware('auth:sanctum')->group(function () {
//     Route::post('cars', [CarController::class, 'store'])
//         ->middleware('permission:create cars');

//     Route::put('cars/{car}', [CarController::class, 'update'])
//         ->middleware('permission:edit cars');

//     Route::delete('cars/{car}', [CarController::class, 'destroy'])
//         ->middleware('permission:delete cars');
// });

Route::apiResource('car', CarController::class);
