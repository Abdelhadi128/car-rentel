<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Car extends Model
{
    use HasFactory;
    protected $fillable = [
        'license_plate',
        'image',
        'car_type',
        'transmission_type',
        'seats',
        'name',
        'price_per_day',
        'status',
    ];
}
