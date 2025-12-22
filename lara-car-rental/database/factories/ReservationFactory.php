<?php

namespace Database\Factories;

use App\Models\Car;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Reservation>
 */
class ReservationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $user_ids = User::pluck('id')->toArray();
        $car_ids = Car::pluck('id')->toArray();
        $start_date = $this->faker->dateTimeBetween('now', '+1 month');
        $end_date = $this->faker->dateTimeBetween($start_date, (clone $start_date)->modify('+10 days'));
        return [
            'user_id'=> fake()->randomElement($user_ids),
            'car_id'=> fake()->randomElement($car_ids),
            'start_date'=> $start_date,
            'end_date' => $end_date,
            'status' => fake()->randomElement(['pending', 'confirmed', 'cancelled']),
            'total_price' => random_int(300, 600)
        ];
    }
}
