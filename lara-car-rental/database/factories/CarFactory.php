<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Car>
 */
class CarFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'license_plate'=> strtoupper(fake()->bothify('??-######')),
            'image'=>fake()->imageUrl(640, 480, 'cars', true),
            'car_type'=> fake()->randomElement(['Sedan', 'SUV', 'Hatchback']),
            'transmission_type'=> fake()->randomElement(['Manual', 'Automatic']),
            'seats'=> random_int(2, 5),
            'name'=> fake()->randomElement([
                'Toyota Corolla',
                'Toyota Yaris',
                'Honda Civic',
                'Honda Accord',
                'Hyundai i10',
                'Hyundai Tucson',
                'Kia Sportage',
                'Peugeot 208',
                'Peugeot 308',
                'Renault Clio',
                'Renault Megane',
                'Dacia Logan',
                'Volkswagen Golf',
                'BMW Series 3',
                'Mercedes C-Class',
                'Audi A4',
            ]),
            'price_per_day'=>fake()->numberBetween(300, 1500),
            'status'=>fake()->randomElement(['available', 'rented'])
        ];
    }
}
