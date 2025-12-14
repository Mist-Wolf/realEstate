<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\University;

class UniversitySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $universities = [
            [
                'name' => 'Copperbelt University',
                'latitude' => -12.8406,
                'longitude' => 28.2133,
            ],
            [
                'name' => 'University of Zambia',
                'latitude' => -15.3875,
                'longitude' => 28.3228,
            ],
            [
                'name' => 'Mulungushi University',
                'latitude' => -14.4424,
                'longitude' => 28.2871,
            ],
            [
                'name' => 'Zambian Open University',
                'latitude' => -15.4167,
                'longitude' => 28.2833,
            ],
        ];

        foreach ($universities as $university) {
            University::create($university);
        }
    }
}
