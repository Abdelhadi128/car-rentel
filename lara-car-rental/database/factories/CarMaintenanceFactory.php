<?php

namespace Database\Factories;

use App\Models\Car;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\CarMaintenance>
 */
class CarMaintenanceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $car_ids = Car::pluck('id')->toArray();
        return [
            'car_id' => fake()->randomElement($car_ids),
            'maintenance_date' => now(),
            'description' => fake()->text(),
            'cost' => random_int(200, 500)
        ];
    }
}
