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
        Schema::create('property', function (Blueprint $table) {
            $table->id('pid');
            $table->string('title', 200);
            $table->longText('pcontent');
            $table->string('type', 100);
            $table->string('bhk', 50);
            $table->string('stype', 100);
            $table->integer('bedroom');
            $table->integer('bathroom');
            $table->integer('balcony');
            $table->integer('kitchen');
            $table->string('floor', 50);
            $table->integer('size');
            $table->integer('price');
            $table->string('location', 200);
            $table->string('pimage', 300);
            $table->string('pimage1', 300);
            $table->string('pimage2', 300);
            $table->string('pimage3', 300);
            $table->string('pimage4', 300);
            $table->unsignedBigInteger('uid');
            $table->string('status', 50);
            $table->timestamp('date')->useCurrent();
            $table->timestamps();

            $table->foreign('uid')->references('u_id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('property');
    }
};
