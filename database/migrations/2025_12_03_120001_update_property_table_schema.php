<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Rename table
        Schema::rename('property', 'properties');
        
        Schema::table('properties', function (Blueprint $table) {
            // Rename columns using raw SQL
            DB::statement("ALTER TABLE properties CHANGE COLUMN pid id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT");
            DB::statement("ALTER TABLE properties CHANGE COLUMN uid user_id BIGINT UNSIGNED NOT NULL");
            DB::statement("ALTER TABLE properties CHANGE COLUMN pcontent description TEXT NOT NULL");
            DB::statement("ALTER TABLE properties CHANGE COLUMN bedroom bedrooms INT NOT NULL");
            DB::statement("ALTER TABLE properties CHANGE COLUMN bathroom bathrooms INT NOT NULL");
            
            // Add new columns
            DB::statement("ALTER TABLE properties ADD COLUMN furnished BOOLEAN DEFAULT FALSE AFTER bathrooms");
            DB::statement("ALTER TABLE properties ADD COLUMN latitude DOUBLE NULL AFTER furnished");
            DB::statement("ALTER TABLE properties ADD COLUMN longitude DOUBLE NULL AFTER latitude");
            DB::statement("ALTER TABLE properties ADD COLUMN address VARCHAR(255) NULL AFTER longitude");
            DB::statement("ALTER TABLE properties ADD COLUMN location VARCHAR(200) NULL AFTER address");
            
            // Modify type column to enum
            DB::statement("ALTER TABLE properties MODIFY COLUMN type ENUM('rent', 'sale') NOT NULL");
            
            // Modify status column to enum
            DB::statement("ALTER TABLE properties MODIFY COLUMN status ENUM('available', 'sold', 'rented') DEFAULT 'available'");
            
            // Modify price to decimal
            DB::statement("ALTER TABLE properties MODIFY COLUMN price DECIMAL(10, 2) NOT NULL");
            
            // Drop unnecessary columns
            $table->dropColumn([
                'bhk', 'stype', 'balcony', 'kitchen', 'floor', 'size',
                'pimage', 'pimage1', 'pimage2', 'pimage3', 'pimage4', 'date'
            ]);
            
            // Add foreign key
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('properties', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
        });
        
        Schema::rename('properties', 'property');
        
        Schema::table('property', function (Blueprint $table) {
            $table->renameColumn('id', 'pid');
            $table->renameColumn('user_id', 'uid');
            $table->renameColumn('description', 'pcontent');
            $table->renameColumn('bedrooms', 'bedroom');
            $table->renameColumn('bathrooms', 'bathroom');
            
            $table->dropColumn(['furnished', 'latitude', 'longitude', 'address', 'location']);
            
            $table->string('bhk', 50);
            $table->string('stype', 100);
            $table->integer('balcony');
            $table->integer('kitchen');
            $table->string('floor', 50);
            $table->integer('size');
            $table->string('pimage', 300);
            $table->string('pimage1', 300);
            $table->string('pimage2', 300);
            $table->string('pimage3', 300);
            $table->string('pimage4', 300);
            $table->timestamp('date')->useCurrent();
        });
    }
};
