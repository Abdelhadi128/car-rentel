<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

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

    protected $appends = ['image_url'];

    public function getImageUrlAttribute (){
        return $this->image ? url('storage/' . $this->image) : null;
    }

    public function reservations(){
        return $this->hasMany(Reservation::class);
    }

    public function maintenaences(){
        return $this->hasMany(CarMaintenance::class);
    }
}
