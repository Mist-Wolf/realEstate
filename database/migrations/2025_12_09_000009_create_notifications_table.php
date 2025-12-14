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
        Schema::create('notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            
            // Notification type and reference
            $table->enum('type', [
                'booking_request',      // New booking request
                'booking_confirmed',    // Booking was confirmed
                'booking_rejected',     // Booking was rejected
                'booking_cancelled',    // Booking was cancelled
                'new_message',          // New message received
                'new_review',           // New review on your listing
                'review_response',      // Owner responded to your review
                'price_drop',           // Price dropped on favorited listing
                'new_listing',          // New listing near your preferred university
                'room_available',       // Room became available in favorited listing
                'verification_approved', // Landlord verification approved
                'payment_reminder',     // Deposit or rent payment reminder
                'system'                // System notifications
            ]);
            
            $table->string('title', 255);
            $table->text('message');
            $table->string('action_url', 500)->nullable();
            $table->json('data')->nullable(); // Additional context data
            
            // Reference to related entity
            $table->string('reference_type', 50)->nullable(); // e.g., 'booking', 'message', 'review'
            $table->unsignedBigInteger('reference_id')->nullable();
            
            // Status
            $table->boolean('is_read')->default(false);
            $table->timestamp('read_at')->nullable();
            $table->boolean('is_email_sent')->default(false);
            $table->timestamp('email_sent_at')->nullable();
            
            $table->timestamps();
            
            $table->index(['user_id', 'is_read']);
            $table->index(['user_id', 'type']);
        });

        // User notification preferences
        Schema::create('notification_preferences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            
            // Email notifications
            $table->boolean('email_booking_updates')->default(true);
            $table->boolean('email_messages')->default(true);
            $table->boolean('email_reviews')->default(true);
            $table->boolean('email_price_alerts')->default(true);
            $table->boolean('email_new_listings')->default(false);
            $table->boolean('email_marketing')->default(false);
            
            // Push/In-app notifications
            $table->boolean('push_booking_updates')->default(true);
            $table->boolean('push_messages')->default(true);
            $table->boolean('push_reviews')->default(true);
            $table->boolean('push_price_alerts')->default(true);
            $table->boolean('push_new_listings')->default(true);
            
            $table->timestamps();
            
            $table->unique('user_id');
        });

        // Price alert subscriptions
        Schema::create('price_alerts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('boarding_house_id')->nullable()->constrained('boarding_houses')->onDelete('cascade');
            $table->foreignId('university_id')->nullable()->constrained('universities')->onDelete('cascade');
            $table->decimal('max_price', 10, 2)->nullable();
            $table->enum('gender_preference', ['male', 'female', 'any'])->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            
            $table->index(['user_id', 'is_active']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('price_alerts');
        Schema::dropIfExists('notification_preferences');
        Schema::dropIfExists('notifications');
    }
};
