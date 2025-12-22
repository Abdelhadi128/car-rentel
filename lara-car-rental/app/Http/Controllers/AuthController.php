<?php

namespace App\Http\Controllers;

use App\Http\Requests\AuthRequest;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function register( AuthRequest $request){
        $validated = $request->validated();

        return response()->json([
            'errors' =>$validated
        ]);
    }
}
