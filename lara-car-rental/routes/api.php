<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CarController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::resource('user', UserController::class);

Route::post('/register', [AuthController::class, 'register']);

Route::apiResource('cars', CarController::class);
