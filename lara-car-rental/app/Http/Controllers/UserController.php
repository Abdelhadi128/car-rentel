<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        if(!Gate::allows('only_admins') && !Gate::allows('only_secretary')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        return response()->json(User::with('reservations')->latest()->paginate(9));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(UserRequest $request)
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message'=> 'You are not authorized to perform this action.'
            ], 403);
        }

        $user = $request->validated();
        $user['password'] = Hash::make($user['password']);
        $created_user = User::create($user);

        return response()->json([
            'success' => true,
            'data' => $created_user
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        if(!Gate::allows('only_admins')){
            return response()->json(['message'=> 'You are not authorized to perform this action.'],403);
        }

        $user = User::with('reservations')->find($id);

        if(!$user){
            return response()->json([
                'success' => false,
                'data' => null,
                'message' => 'Ressource not found'
            ]);
        }

        return response()->json([
            'success' => true,
            'data' => $user,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UserRequest $request, User $user)
    {
        if(!Gate::allows('only_admins') && $user->id !== Auth::user()->id){
            return response()->json(['message'=> 'You are not authorized to perform this action.'],403);
        }
        
        $fields = $request->validated();

        if(empty($fields['password'])){
            unset($fields['password']);
        }else{
            $fields['password'] = Hash::make($fields['password']);
        }

        $user->update($fields);
            return response()->json([
            'success'=> true,
            'data'=> $user
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ]);
        }

        $user->delete();

        return response(status: 204);
    }
}
