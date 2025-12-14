<?php

namespace Database\Seeders;

use App\Models\BoardingHouse;
use App\Models\University;
use App\Models\User;
use Illuminate\Database\Seeder;

class BoardingHouseSeeder extends Seeder
{
    public function run(): void
    {
        $agent = User::where('email', 'agent@degmak.com')->first();
        
        if (!$agent) {
            return;
        }

        $unza = University::where('name', 'University of Zambia')->first();
        $cbu = University::where('name', 'Copperbelt University')->first();
        $mulungushi = University::where('name', 'Mulungushi University')->first();

        if (!$unza || !$cbu || !$mulungushi) {
            return;
        }

        $boardingHouses = [
            [
                'university_id' => $unza->id,
                'name' => 'UNZA Student Lodge - Great East Road',
                'latitude' => -15.3905,
                'longitude' => 28.3195,
                'price_per_month' => 1500,
                'rooms_available' => 12,
                'gender_preference' => 'any',
                'amenities' => json_encode(['WiFi', 'Security', 'Study Room', 'Kitchen', 'Laundry']),
                'walking_distance_m' => 400,
            ],
            [
                'university_id' => $unza->id,
                'name' => 'Roma Residences (Female Only)',
                'latitude' => -15.3910,
                'longitude' => 28.3210,
                'price_per_month' => 2200,
                'rooms_available' => 8,
                'gender_preference' => 'female',
                'amenities' => json_encode(['WiFi', 'Meals Included', 'Security', 'Ensuite Bathrooms', 'Cleaning Service', 'Laundry']),
                'walking_distance_m' => 600,
            ],
            [
                'university_id' => $unza->id,
                'name' => 'Great East Apartments (Male Only)',
                'latitude' => -15.3895,
                'longitude' => 28.3215,
                'price_per_month' => 900,
                'rooms_available' => 15,
                'gender_preference' => 'male',
                'amenities' => json_encode(['WiFi', 'Security', 'Kitchen', 'Study Room']),
                'walking_distance_m' => 500,
            ],
            [
                'university_id' => $cbu->id,
                'name' => 'CBU Campus Lodge',
                'latitude' => -12.8100,
                'longitude' => 28.2145,
                'price_per_month' => 1800,
                'rooms_available' => 10,
                'gender_preference' => 'any',
                'amenities' => json_encode(['WiFi', 'Security', 'Furnished', 'Kitchen', 'Laundry', 'Study Room']),
                'walking_distance_m' => 200,
            ],
            [
                'university_id' => $cbu->id,
                'name' => 'Riverside Student Hostel (Female Only)',
                'latitude' => -12.8090,
                'longitude' => 28.2130,
                'price_per_month' => 1600,
                'rooms_available' => 6,
                'gender_preference' => 'female',
                'amenities' => json_encode(['WiFi', 'Security', 'Kitchen', 'Study Room', 'Cleaning Service']),
                'walking_distance_m' => 350,
            ],
            [
                'university_id' => $mulungushi->id,
                'name' => 'Mulungushi Heights',
                'latitude' => -14.4469,
                'longitude' => 28.4464,
                'price_per_month' => 800,
                'rooms_available' => 20,
                'gender_preference' => 'any',
                'amenities' => json_encode(['WiFi', 'Security', 'Kitchen']),
                'walking_distance_m' => 800,
            ],
            [
                'university_id' => $unza->id,
                'name' => 'University View Hostel - Chalala',
                'latitude' => -15.3915,
                'longitude' => 28.3190,
                'price_per_month' => 2500,
                'rooms_available' => 5,
                'gender_preference' => 'any',
                'amenities' => json_encode(['WiFi', 'Security', 'Private Study Rooms', 'Kitchen', 'Parking', 'Laundry']),
                'walking_distance_m' => 450,
            ],
        ];

        foreach ($boardingHouses as $houseData) {
            BoardingHouse::create(array_merge($houseData, [
                'owner_id' => $agent->id,
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }
    }
}
