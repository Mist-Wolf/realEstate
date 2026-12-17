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
        if (Schema::hasColumn('users', 'id')) {
            if (!Schema::hasColumn('users', 'phone')) {
                Schema::table('users', function (Blueprint $table) {
                    $table->string('phone', 30)->nullable();
                });
            }
            if (!Schema::hasColumn('users', 'two_factor_secret')) {
                Schema::table('users', function (Blueprint $table) {
                    $table->text('two_factor_secret')->nullable();
                    $table->text('two_factor_recovery_codes')->nullable();
                    $table->timestamp('two_factor_confirmed_at')->nullable();
                });
            }
            return;
        }

        if (Schema::hasTable('users') && Schema::hasColumn('users', 'u_id')) {
            DB::statement('UPDATE users SET u_email = LOWER(u_email)');

            Schema::table('users', function (Blueprint $table) {
                $table->string('name')->after('u_id');
                $table->enum('role', ['admin', 'agent', 'student'])->default('student')->after('u_passcode');
                $table->timestamp('email_verified_at')->nullable()->after('u_email');
                $table->rememberToken();
                $table->text('two_factor_secret')->nullable();
                $table->text('two_factor_recovery_codes')->nullable();
                $table->timestamp('two_factor_confirmed_at')->nullable();
            });

            DB::statement("UPDATE users SET name = CONCAT(u_fname, ' ', u_lname)");
            DB::statement("UPDATE users SET role = CASE WHEN u_type = 'agent' THEN 'agent' WHEN u_type = 'admin' THEN 'admin' ELSE 'student' END");

            Schema::table('users', function (Blueprint $table) {
                $table->renameColumn('u_id', 'id');
                $table->renameColumn('u_email', 'email');
                $table->renameColumn('u_passcode', 'password');
            });

            Schema::table('users', function (Blueprint $table) {
                $table->dropColumn(['u_fname', 'u_lname', 'u_phone', 'u_image', 'u_type']);
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->renameColumn('id', 'u_id');
            $table->renameColumn('email', 'u_email');
            $table->renameColumn('password', 'u_passcode');
            
            $table->string('u_fname', 50);
            $table->string('u_lname', 50);
            $table->string('u_phone', 15);
            $table->string('u_image', 300);
            $table->string('u_type', 50);
            
            $table->dropColumn(['name', 'role']);
        });
    }
};
