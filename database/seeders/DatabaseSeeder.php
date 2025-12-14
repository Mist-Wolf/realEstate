<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create Admin User
        User::firstOrCreate(
            ['email' => 'faithlukamata@gmail.com'],
            [
                'name' => 'Faith Lukamata',
                'password' => Hash::make('2007'),
                'role' => 'admin',
                'email_verified_at' => now(),
            ]
        );

        // Create Test Agent
        User::firstOrCreate(
            ['email' => 'agent@degmak.com'],
            [
                'name' => 'Test Agent',
                'password' => Hash::make('password'),
                'role' => 'agent',
                'email_verified_at' => now(),
            ]
        );

        // Create Test User
        User::firstOrCreate(
            ['email' => 'user@degmak.com'],
            [
                'name' => 'Test Student',
                'password' => Hash::make('password'),
                'role' => 'student',
                'email_verified_at' => now(),
            ]
        );

        // Seed universities
        $this->call(UniversitySeeder::class);
        
        // Seed sample properties
        $this->call(PropertySeeder::class);
        
        // Seed sample boarding houses
        $this->call(BoardingHouseSeeder::class);
    }
}
