<?php

namespace Database\Seeders;

use App\Models\Property;
use App\Models\PropertyImage;
use App\Models\User;
use Illuminate\Database\Seeder;

class PropertySeeder extends Seeder
{
    public function run(): void
    {
        // Get agent user
        $agent = User::where('email', 'agent@degmak.com')->first();
        
        if (!$agent) {
            return;
        }

        $properties = [
            [
                'title' => 'Modern 3 Bedroom Apartment in Longacres',
                'description' => 'Luxurious fully furnished apartment with modern amenities. Features include a spacious living room, modern kitchen with built-in appliances, master bedroom with ensuite, and two additional bedrooms. Secure parking and 24/7 security.',
                'type' => 'rent',
                'price' => 8500,
                'bedrooms' => 3,
                'bathrooms' => 2,
                'furnished' => true,
                'address' => 'Longacres, Lusaka',
                'location' => 'Longacres',
                'latitude' => -15.3875,
                'longitude' => 28.3228,
                'status' => 'available',
            ],
            [
                'title' => '5 Bedroom House for Sale in Kabulonga',
                'description' => 'Stunning family home in the prestigious Kabulonga area. This property features 5 spacious bedrooms, 4 bathrooms, modern kitchen, large living and dining areas, beautiful garden, swimming pool, and double garage. Perfect for families.',
                'type' => 'sale',
                'price' => 450000,
                'bedrooms' => 5,
                'bathrooms' => 4,
                'furnished' => false,
                'address' => 'Kabulonga, Lusaka',
                'location' => 'Kabulonga',
                'latitude' => -15.3948,
                'longitude' => 28.3117,
                'status' => 'available',
            ],
            [
                'title' => '2 Bedroom Flat Near UNZA',
                'description' => 'Affordable 2 bedroom flat ideal for students or young professionals. Walking distance to UNZA campus. Features include open plan kitchen and living area, 1 bathroom, and secure parking. Water and electricity included in rent.',
                'type' => 'rent',
                'price' => 3500,
                'bedrooms' => 2,
                'bathrooms' => 1,
                'furnished' => false,
                'address' => 'Roma, Lusaka',
                'location' => 'Roma',
                'latitude' => -15.3900,
                'longitude' => 28.3200,
                'status' => 'available',
            ],
            [
                'title' => 'Luxury Penthouse in Roma Park',
                'description' => 'Exclusive penthouse apartment with panoramic city views. Premium finishes throughout, 4 bedrooms all ensuite, gourmet kitchen, spacious balcony, gym access, and concierge services. The epitome of luxury living.',
                'type' => 'rent',
                'price' => 15000,
                'bedrooms' => 4,
                'bathrooms' => 4,
                'furnished' => true,
                'address' => 'Roma Park, Lusaka',
                'location' => 'Roma Park',
                'latitude' => -15.3920,
                'longitude' => 28.3180,
                'status' => 'available',
            ],
            [
                'title' => 'Cozy Studio Apartment in City Center',
                'description' => 'Perfect for singles or couples. Fully furnished studio with kitchenette, bathroom, and all utilities included. Walking distance to shops, restaurants, and public transport.',
                'type' => 'rent',
                'price' => 2800,
                'bedrooms' => 1,
                'bathrooms' => 1,
                'furnished' => true,
                'address' => 'Cairo Road, Lusaka',
                'location' => 'City Center',
                'latitude' => -15.4167,
                'longitude' => 28.2833,
                'status' => 'available',
            ],
            [
                'title' => '4 Bedroom House for Sale in Olympia',
                'description' => 'Beautiful family home in quiet neighborhood. Features include 4 bedrooms, 3 bathrooms, spacious kitchen, living room, dining room, nice garden, and parking for 2 cars. Close to schools and shopping centers.',
                'type' => 'sale',
                'price' => 320000,
                'bedrooms' => 4,
                'bathrooms' => 3,
                'furnished' => false,
                'address' => 'Olympia, Lusaka',
                'location' => 'Olympia',
                'latitude' => -15.4200,
                'longitude' => 28.3400,
                'status' => 'available',
            ],
            [
                'title' => '3 Bedroom Townhouse Near CBU',
                'description' => 'Modern townhouse conveniently located near Copperbelt University. Perfect for students sharing or small families. Features 3 bedrooms, 2 bathrooms, kitchen, lounge, and parking space.',
                'type' => 'rent',
                'price' => 5500,
                'bedrooms' => 3,
                'bathrooms' => 2,
                'furnished' => false,
                'address' => 'Riverside, Kitwe',
                'location' => 'Riverside',
                'latitude' => -12.8094,
                'longitude' => 28.2137,
                'status' => 'available',
            ],
            [
                'title' => 'Executive 2 Bedroom Apartment',
                'description' => 'Upmarket apartment in gated community. Features include modern kitchen, spacious bedrooms with built-in wardrobes, tiled floors, backup water, and secure parking. Ideal for professionals.',
                'type' => 'rent',
                'price' => 6000,
                'bedrooms' => 2,
                'bathrooms' => 2,
                'furnished' => true,
                'address' => 'Chelston, Lusaka',
                'location' => 'Chelston',
                'latitude' => -15.3700,
                'longitude' => 28.3500,
                'status' => 'available',
            ],
        ];

        foreach ($properties as $propertyData) {
            Property::create(array_merge($propertyData, [
                'user_id' => $agent->id,
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }
    }
}
