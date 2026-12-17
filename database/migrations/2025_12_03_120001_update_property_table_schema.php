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
        if (Schema::hasTable('property') && !Schema::hasTable('properties')) {
            Schema::rename('property', 'properties');

            Schema::table('properties', function (Blueprint $table) {
                $table->renameColumn('pid', 'id');
                $table->renameColumn('uid', 'user_id');
                $table->renameColumn('pcontent', 'description');
                $table->renameColumn('bedroom', 'bedrooms');
                $table->renameColumn('bathroom', 'bathrooms');
                $table->boolean('furnished')->default(false);
                $table->double('latitude')->nullable();
                $table->double('longitude')->nullable();
                $table->string('address', 500)->nullable();
                $table->string('location', 200)->nullable();
            });

            Schema::table('properties', function (Blueprint $table) {
                $table->dropColumn([
                    'bhk', 'stype', 'balcony', 'kitchen', 'floor', 'size',
                    'pimage', 'pimage1', 'pimage2', 'pimage3', 'pimage4', 'date'
                ]);
                $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
            });
        }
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
