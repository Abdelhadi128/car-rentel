<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CarRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'license_plate'     => 'required|min:2',
            'image'             => "nullable|image|mimetypes:image/png,image/jpeg,image/jpg,image/svg+xml|max:2048",
            'car_type'          => 'required|in:Sedan,SUV,Hatchback',
            'transmission_type' => 'required|in:Manual,Automatic',
            'seats'             => 'required|integer|min:1',
            'name'              => 'required|string|min:2',
            'price_per_day'     => 'required|numeric|min:0',
            'status'            => 'required|in:available,rented',
        ];
    }
}
