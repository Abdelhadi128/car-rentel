<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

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
        $user = $this->route('user');
        return [
            "first_name" => ["required", "string", "max:255"],
            "last_name" => ["required", "string", "max:255"],
            "image" => ["nullable", "file", "mimetypes:image/png,image/jpeg,image/jpg,image/svg+xml", "max:2048"],
            "email" => ["required", "email", Rule::unique('users', 'email')->ignore($user?->id), "max:255"],
            "role" => ['string'],
            "phone" => ["nullable", "string", "max:20"],
        ];
    }
}
