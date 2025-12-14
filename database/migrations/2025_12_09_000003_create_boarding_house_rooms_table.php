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
        Schema::create('boarding_house_rooms', function (Blueprint $table) {
            $table->id();
            $table->foreignId('boarding_house_id')->constrained('boarding_houses')->onDelete('cascade');
            $table->string('room_number', 50);
            $table->string('name', 100)->nullable();
            $table->enum('type', ['single', 'double', 'shared', 'self_contained', 'studio'])->default('single');
            $table->decimal('price_per_month', 10, 2);
            $table->unsignedInteger('bed_capacity')->default(1);
            $table->unsignedInteger('current_occupancy')->default(0);
            $table->decimal('size_sqm', 8, 2)->nullable();
            $table->json('amenities')->nullable();
            $table->boolean('has_ensuite')->default(false);
            $table->boolean('has_balcony')->default(false);
            $table->boolean('has_ac')->default(false);
            $table->enum('status', ['available', 'occupied', 'reserved', 'maintenance'])->default('available');
            $table->string('floor', 20)->nullable();
            $table->text('description')->nullable();
            $table->timestamps();
            
            $table->unique(['boarding_house_id', 'room_number']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('boarding_house_rooms');
    }
};
