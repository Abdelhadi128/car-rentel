<?php

namespace App\Http\Controllers;

use Illuminate\Routing\Controller;
use App\Http\Requests\CarRequest;
use App\Models\Car;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class CarController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function __construct(){
        $this->middleware('auth:sanctum')->only(['store', 'update', 'show', 'delete']);
    }

    public function index(Request $request)
    {
        $prePage = $request->input('per_page', 9);
        if(Gate::allows('only_admins')){
            $cars = Car::with('maintenaences')->latest()->paginate();
        }else{
            $cars = Car::latest()->paginate(9);
        }

        return response()->json([
            'success' => true,
            'cars' => $cars,
        ]);
    }

    public function uploadImage(CarRequest $request){
        if($request->hasFile('image')){
            return $request->file('image')->store('cars', 'public');
        }
        return null;
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CarRequest $request)
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }
        
        try{
            $car = $request->validated();

            $this->uploadImage($request) && $car['image'] = $this->uploadImage($request);

            $newCar = Car::create($car);
            return response()->json([
                'message' => 'Car created successfully',
                'data' => $newCar
            ],201);
        }catch(QueryException $e){
            return response()->json([
                'message'=> $e->getMessage()

            ], 500);
        }catch(\Exception $e){
            return response()->json([
                'message'=> $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Car $car)
    {
        try{
            return response()->json([
                'success'=> true,
                'data' => $car,
            ], 201);
        }catch(QueryException $e){
            return response()->json([
                'message'=> $e->getMessage()

            ], 500);
        }catch(\Exception $e){
            return response()->json([
                'message'=> $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(CarRequest $request, Car $car)
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }
        try{
            $carData = $request->validated();
            $car->fill($carData)->save();
            return response()->json([
                'success' => true,
                'data'=> $car
            ], 200);
        }catch(QueryException $e){
            return response()->json([
                'message'=> $e->getMessage()

            ], 500);
        }catch(\Exception $e){
            return response()->json([
                'message'=> $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Car $car)
    {
        if(!Gate::allows('only_admins')){
            return response()->json([
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }
        try{
            $car->delete();
            return response()->json([
                'message' => 'Car deleted successfully',
            ], 200);
        }catch(QueryException $e){
            return response()->json([
                'message'=> $e->getMessage()
            ], 500);
        }catch(\Exception $e){
            return response()->json([
                'message'=> $e->getMessage()
            ], 500);
        }
    }
}
