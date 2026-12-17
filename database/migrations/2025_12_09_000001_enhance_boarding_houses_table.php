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
        Schema::table('boarding_houses', function (Blueprint $table) {
            // Additional details
            $table->text('description')->nullable();
            $table->string('address', 500)->nullable();
            $table->string('phone', 20)->nullable();
            $table->string('whatsapp', 20)->nullable();
            
            // Lease and payment terms
            $table->enum('lease_type', ['monthly', 'semester', 'yearly', 'flexible'])->default('monthly');
            $table->decimal('deposit_amount', 10, 2)->nullable();
            $table->boolean('deposit_refundable')->default(true);
            
            // Utilities and inclusions
            $table->boolean('electricity_included')->default(false);
            $table->boolean('water_included')->default(false);
            $table->decimal('electricity_cap', 10, 2)->nullable();
            
            // House rules
            $table->json('house_rules')->nullable();
            $table->time('curfew_time')->nullable();
            $table->boolean('visitors_allowed')->default(true);
            $table->boolean('pets_allowed')->default(false);
            $table->boolean('smoking_allowed')->default(false);
            
            // Safety features
            $table->json('safety_features')->nullable();
            
            // Availability
            $table->date('available_from')->nullable();
            $table->integer('minimum_stay_months')->default(1);
            
            // Verification and status
            $table->boolean('is_verified')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->enum('status', ['active', 'inactive', 'pending', 'suspended'])->default('active');
            
            // Virtual tour
            $table->string('virtual_tour_url', 500)->nullable();
            $table->string('video_url', 500)->nullable();
            
            // Analytics
            $table->unsignedInteger('views_count')->default(0);
            $table->unsignedInteger('inquiries_count')->default(0);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('boarding_houses', function (Blueprint $table) {
            $table->dropColumn([
                'description', 'address', 'phone', 'whatsapp',
                'lease_type', 'deposit_amount', 'deposit_refundable',
                'electricity_included', 'water_included', 'electricity_cap',
                'house_rules', 'curfew_time', 'visitors_allowed', 'pets_allowed', 'smoking_allowed',
                'safety_features', 'available_from', 'minimum_stay_months',
                'is_verified', 'is_featured', 'status',
                'virtual_tour_url', 'video_url',
                'views_count', 'inquiries_count'
            ]);
        });
    }
};
