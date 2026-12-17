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
        Schema::create('properties', function (Blueprint $table) {
            $table->id();
            $table->string('title', 200);
            $table->text('description');
            $table->enum('type', ['rent', 'sale']);
            $table->unsignedInteger('bedrooms')->default(0);
            $table->unsignedInteger('bathrooms')->default(0);
            $table->boolean('furnished')->default(false);
            $table->double('latitude')->nullable();
            $table->double('longitude')->nullable();
            $table->string('address', 500)->nullable();
            $table->string('location', 200)->nullable();
            $table->decimal('price', 12, 2);
            $table->enum('status', ['available', 'sold', 'rented'])->default('available');
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('properties');
    }
};
