<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    use HasFactory;
    protected $fillable = ['user_id', 'car_id', 'start_date', 'end_date', 'status', 'total_price'];

    protected $casts = [
        'start_date' => 'date',
        'end_date'   => 'date',
    ];

    public function user(){
        return $this->hasOne(User::class,'id','user_id');
    }

    public function car(){
        return $this->hasOne(Car::class,'id','car_id');
    }

    public function payment(){
        return $this->hasOne(Payment::class,'id','payment_id');
    }
}
