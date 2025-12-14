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
        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('boarding_house_id')->constrained('boarding_houses')->onDelete('cascade');
            $table->foreignId('booking_id')->nullable()->constrained('bookings')->onDelete('set null');
            
            // Ratings (1-5 scale)
            $table->unsignedTinyInteger('overall_rating');
            $table->unsignedTinyInteger('cleanliness_rating')->nullable();
            $table->unsignedTinyInteger('safety_rating')->nullable();
            $table->unsignedTinyInteger('value_rating')->nullable();
            $table->unsignedTinyInteger('location_rating')->nullable();
            $table->unsignedTinyInteger('landlord_rating')->nullable();
            
            // Review content
            $table->string('title', 200)->nullable();
            $table->text('content');
            $table->json('pros')->nullable();
            $table->json('cons')->nullable();
            
            // Verification
            $table->boolean('is_verified_tenant')->default(false);
            $table->boolean('is_anonymous')->default(false);
            
            // Owner response
            $table->text('owner_response')->nullable();
            $table->timestamp('owner_responded_at')->nullable();
            
            // Moderation
            $table->enum('status', ['pending', 'approved', 'rejected', 'flagged'])->default('pending');
            $table->text('moderation_notes')->nullable();
            
            // Helpfulness
            $table->unsignedInteger('helpful_count')->default(0);
            $table->unsignedInteger('not_helpful_count')->default(0);
            
            $table->timestamps();
            
            $table->index(['boarding_house_id', 'status']);
            $table->unique(['user_id', 'boarding_house_id']); // One review per user per boarding house
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reviews');
    }
};
