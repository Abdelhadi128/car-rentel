<?php

namespace App\Http\Controllers;

use App\Http\Requests\CarMaintenanceRequest;
use App\Models\CarMaintenance;
use Illuminate\Http\Request; // Keep this if needed elsewhere, otherwise remove
use Illuminate\Support\Facades\Gate;

class CarMaintenanceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Using Gate::authorize throws a 403 automatically if failed
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        return response()->json([
            'success' => true,
            'data' => CarMaintenance::latest()->paginate(9)
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CarMaintenanceRequest $request)
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        // Create the record
        $maintenance = CarMaintenance::create($request->validated());

        return response()->json([
            'success' => true,
            'data' => $maintenance // Return the model object, not just the input
        ], 201); // 201 Created status code is standard for POST
    }

    /**
     * Display the specified resource.
     */
    public function show(CarMaintenance $carMaintenance)
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        return response()->json([
            'success' => true,
            'data' => $carMaintenance
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(CarMaintenanceRequest $request, CarMaintenance $carMaintenance) // FIX: Changed Request to CarMaintenanceRequest
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        $carMaintenance->update($request->validated());

        return response()->json([
            'success' => true,
            'data' => $carMaintenance // Return the updated model
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(CarMaintenance $carMaintenance)
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }

        $carMaintenance->delete();

        return response()->json(null, 204); // 204 No Content
    }
}
