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
            $table->text('description')->nullable()->after('walking_distance_m');
            $table->string('address', 500)->nullable()->after('description');
            $table->string('phone', 20)->nullable()->after('address');
            $table->string('whatsapp', 20)->nullable()->after('phone');
            
            // Lease and payment terms
            $table->enum('lease_type', ['monthly', 'semester', 'yearly', 'flexible'])->default('monthly')->after('whatsapp');
            $table->decimal('deposit_amount', 10, 2)->nullable()->after('lease_type');
            $table->boolean('deposit_refundable')->default(true)->after('deposit_amount');
            
            // Utilities and inclusions
            $table->boolean('electricity_included')->default(false)->after('deposit_refundable');
            $table->boolean('water_included')->default(false)->after('electricity_included');
            $table->decimal('electricity_cap', 10, 2)->nullable()->after('water_included');
            
            // House rules
            $table->json('house_rules')->nullable()->after('electricity_cap');
            $table->time('curfew_time')->nullable()->after('house_rules');
            $table->boolean('visitors_allowed')->default(true)->after('curfew_time');
            $table->boolean('pets_allowed')->default(false)->after('visitors_allowed');
            $table->boolean('smoking_allowed')->default(false)->after('pets_allowed');
            
            // Safety features
            $table->json('safety_features')->nullable()->after('smoking_allowed');
            
            // Availability
            $table->date('available_from')->nullable()->after('safety_features');
            $table->integer('minimum_stay_months')->default(1)->after('available_from');
            
            // Verification and status
            $table->boolean('is_verified')->default(false)->after('minimum_stay_months');
            $table->boolean('is_featured')->default(false)->after('is_verified');
            $table->enum('status', ['active', 'inactive', 'pending', 'suspended'])->default('active')->after('is_featured');
            
            // Virtual tour
            $table->string('virtual_tour_url', 500)->nullable()->after('status');
            $table->string('video_url', 500)->nullable()->after('virtual_tour_url');
            
            // Analytics
            $table->unsignedInteger('views_count')->default(0)->after('video_url');
            $table->unsignedInteger('inquiries_count')->default(0)->after('views_count');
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
