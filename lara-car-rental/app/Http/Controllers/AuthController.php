<?php

namespace App\Http\Controllers;

use App\Http\Requests\AuthRequest;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\UserRequest;
use App\Models\User;
use Illuminate\Auth\Events\Login;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{

    public function uploadImage(AuthRequest $request){
        if($request->hasFile('image')){
            return $request->file('image')->store('profilse', 'public');
        }
        return null;
    }
    public function register( AuthRequest $request){
        try {
            $fields = $request->validated();

            $fields['password'] = Hash::make($fields['password']);
            $this->uploadImage($request) && $fields['image'] = $this->uploadImage($request);
            $user = User::create(
                [
                    'first_name' => $fields['first_name'],
                    'last_name' => $fields['last_name'],
                    'image' => $fields['image'],
                    'email'=> $fields['email'],
                    'password'=> $fields['password'],
                    'phone' => $fields['phone'],
                    'role' => $fields['role'],
                ]
            );

            // 3. Log the user in automatically
            Auth::login($user);
            // 4. Regenerate the session (Important for security)
            $request->session()->regenerate();

            return response()->json([
                'message' => 'Successfully registered',
                'data'=> $user
            ], 201);
        }catch(QueryException $e){
            // Log the actual error for your debugging
            Log::error('Registration DB Error: ' . $e->getMessage());

            return response()->json([
                'message' => 'Could not register user. Email might already exist.'
            ], 500);
        }catch(\Exception $e){
            // Log the actual error for your debugging
            Log::error(message: 'Registration General Error: ' . $e->getMessage());

            return response()->json([
                'message' => 'An error occurred during registration. '.$e->getMessage()
            ], 500);
        }
    }

    public function login(LoginRequest $request){
        $fields = $request->validated();

        $credentials = [
            "email" => $fields['email'],
            "password" => $fields['password']
        ];

        if(!Auth::attempt($credentials, $fields['remember'])){
            return ValidationException::withMessages([
                'message' => ['The provider credentials are incorect.']
            ]);
        }

        $request->session()->regenerate();
        $user = Auth::user();
        // $user['image'] = url('storage/'.$user->image);
        return response()->json([
            'message'=>'Successfully logged in',
            'data' => Auth::user(),
        ]);
    }

    public function logout(Request $request){
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerate();
        return response()->json('logged out', 204);
    }
}
