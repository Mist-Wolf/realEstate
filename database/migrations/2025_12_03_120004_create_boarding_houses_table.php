<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('boarding_houses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('owner_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('university_id')->constrained('universities')->onDelete('cascade');
            $table->string('name', 255);
            $table->decimal('price_per_month', 10, 2);
            $table->integer('rooms_available');
            $table->enum('gender_preference', ['male', 'female', 'any'])->default('any');
            $table->json('amenities')->nullable();
            $table->double('latitude');
            $table->double('longitude');
            $table->double('walking_distance_m')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('boarding_houses');
    }
};
