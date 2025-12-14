<?php

namespace Database\Seeders;

use App\Models\BoardingHouse;
use App\Models\BoardingHouseImage;
use Illuminate\Database\Seeder;

class BoardingHouseImageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get all boarding houses
        $boardingHouses = BoardingHouse::all();

        // Available images in public/images folder
        $availableImages = [
            'zillhms1.jpg',
            'zillhms2.jpg',
            'zillhms3.jpg',
            'zillhms4.jpg',
            'zillhms5.jpg',
            'zillhms6.jpg',
            'zillhms7.jpg',
            '1.jpg',
            '2.jpg',
            '3.jpg',
        ];

        foreach ($boardingHouses as $index => $boardingHouse) {
            // Assign 3-5 random images to each boarding house
            $imageCount = rand(3, 5);
            $selectedImages = array_rand(array_flip($availableImages), $imageCount);
            
            // If only one image selected, make it an array
            if (!is_array($selectedImages)) {
                $selectedImages = [$selectedImages];
            }

            // Image types to cycle through
            $imageTypes = ['exterior', 'room', 'common_area', 'kitchen', 'bathroom'];

            foreach ($selectedImages as $sortOrder => $imagePath) {
                BoardingHouseImage::create([
                    'boarding_house_id' => $boardingHouse->id,
                    'image_path' => 'images/' . $imagePath, // Path relative to storage/app/public
                    'caption' => $sortOrder === 0 ? 'Main view' : null,
                    'type' => $imageTypes[$sortOrder % count($imageTypes)],
                    'is_cover' => $sortOrder === 0, // First image is the cover
                    'sort_order' => $sortOrder,
                ]);
            }

            $this->command->info("Added {$imageCount} images to: {$boardingHouse->name}");
        }

        $this->command->info('Boarding house images seeded successfully!');
    }
}
