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
        if (Schema::hasColumn('universities', 'is_verified') && Schema::hasColumn('universities', 'type')) {
            return;
        }

        Schema::table('universities', function (Blueprint $table) {
            if (!Schema::hasColumn('universities', 'is_verified')) {
                $table->boolean('is_verified')->default(true);
            }
            if (!Schema::hasColumn('universities', 'type')) {
                $table->enum('type', ['university', 'college', 'other'])->default('university');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('universities', function (Blueprint $table) {
            $table->dropColumn(['is_verified', 'type']);
        });
    }
};
