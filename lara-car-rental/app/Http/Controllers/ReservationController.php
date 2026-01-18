<?php

namespace App\Http\Controllers;

use App\Http\Requests\ReservationRequest;
use App\Models\Car;
use App\Models\Reservation;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Log;

class ReservationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        return response()->json(Reservation::latest()->paginate(9));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ReservationRequest $request)
    {
        try{
            $new_reservation = $request->validated();
            $new_reservation['user_id'] = Auth::user()->id;
            $reservation = Reservation::create($new_reservation);
            $car = Car::find($new_reservation['car_id']);

            $car->update(['status' => 'rented']);
            return response()->json([
                'success' => true,
                'data' => $reservation

            ], 201);
        }catch(QueryException $e){
            // Log the actual error for your debugging
            Log::error('Registration General Error: ' . $e->getMessage());

            return response()->json([
                'error'=> "Could store the reservation"
            ], 500);
        }catch(\Exception $e){
            Log::error(message: "Storing reservations General Error".$e->getMessage());

            return response()->json([
                'error'=> 'An error occurred during storing reservation'
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Reservation $reservation)
    {
        if(!Gate::allows('only_admins') && $reservation->user_id !== Auth::user()->id){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        return response()->json([
            'success' => true,
            'data' => $reservation,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ReservationRequest $request, Reservation $reservation)
    {
        if(!Gate::allows('only_admins') && Auth::user()->id != $reservation->user_id){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        $fields = $request->validated();

        if(!Gate::allows('only_admins')){
            unset($fields['status']);
            unset($fields['car_id']);
        }

        $reservation->update($fields);

        return response()->json([
            'success' => true,
            'data' => $reservation
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Reservation $reservation)
    {
        if(!Gate::allows('only_admins') && Auth::user()->id != $reservation->user_id){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        $reservation->delete();

        return response(status: 204);
    }
}
