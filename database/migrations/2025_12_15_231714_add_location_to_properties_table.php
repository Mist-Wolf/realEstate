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
        Schema::table('properties', function (Blueprint $table) {
            $table->string('location', 200)->nullable()->after('address');
            
            // Also fix status enum to use 'rented' instead of 'occupied'
            \Illuminate\Support\Facades\DB::statement("ALTER TABLE properties MODIFY COLUMN status ENUM('available', 'sold', 'rented') DEFAULT 'available'");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('properties', function (Blueprint $table) {
            $table->dropColumn('location');
            
            // Revert status enum back to 'occupied'
            \Illuminate\Support\Facades\DB::statement("ALTER TABLE properties MODIFY COLUMN status ENUM('available', 'sold', 'occupied') DEFAULT 'available'");
        });
    }
};
