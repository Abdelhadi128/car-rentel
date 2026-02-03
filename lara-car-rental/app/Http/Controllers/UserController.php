<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateUserRequest;
use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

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

    public function uploadImage(UserRequest $request){
        if($request->hasFile('image')){
            return $request->file('image')->store('profile', 'public');
        }
        return null;
    }

    public function store(UserRequest $request)
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message'=> 'You are not authorized to perform this action.'
            ], 403);
        }

        $userFields = $request->validated();
        $userFields['password'] = Hash::make($userFields['password']);

        $this->uploadImage($request) && $userFields['image'] = $this->uploadImage($request);

        $created_user = User::create($userFields);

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

        $user->update($fields);
        return response()->json([
            'success'=> true,
            'data'=> $user
        ]);
    }

    /**
     * Update the specified user avatar in storage.
    */
    public function updateAvatar(Request $request){
        $request->validate([
            'image'=> 'required|image|mimes:png,jpg,jpeg,svg+xml|max:2048'
        ]);

        try{
            /** @var \App\Models\User $user **/
            $user = Auth::user();

            // Delete old image if exists
            if($user->image){
                Storage::disk('public')->delete($user->image);
            }

            // Store new image
            $path = $request->file('image')->store('profile', 'public');
            $user->image = $path;
            $user->save();

            return response()->json([
                'success'=> true,
                'data'=> $user
            ]);
        }catch(Exception $e){
            Log::error(message: 'Failed to update avatar: ' . $e->getMessage());

            return response()->json([
                'success'=> false,
                'message' => 'Failed to update avatar',
            ], 500);
        }

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        if(!Gate::allows('only_admins') && Auth::user()->id !== $user->id){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        $user->delete();

        return response(status: 204);
    }
}
