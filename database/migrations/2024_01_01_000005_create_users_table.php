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
        Schema::create('users', function (Blueprint $table) {
            $table->id('u_id');
            $table->string('u_fname', 50);
            $table->string('u_lname', 50);
            $table->string('u_email', 50)->unique();
            $table->string('u_phone', 15);
            $table->string('u_passcode', 50)->unique();
            $table->string('u_image', 300);
            $table->string('u_type', 50);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
