<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UserRequest extends FormRequest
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
            "first_name" => ["required", "string", "max:255"],
            "last_name" => ["required", "string", "max:255"],
            "image" => ["nullable", "file", "mimetypes:image/png,image/jpeg,image/jpg,image/svg+xml", "max:2048"],
            "email" => ["required", "string", "email", "max:255", "unique:users,email"],
            "role" => ['string'],
            "phone" => ["nullable", "string", "max:20"],
        ];
    }
}
