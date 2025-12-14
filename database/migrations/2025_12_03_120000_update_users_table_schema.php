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
        // Drop foreign key constraints first
        Schema::table('property', function (Blueprint $table) {
            $table->dropForeign(['uid']);
        });

        // Rename and modify users table
        Schema::table('users', function (Blueprint $table) {
            // First merge name fields before renaming id
            DB::statement("ALTER TABLE users ADD COLUMN name VARCHAR(255) AFTER u_id");
            DB::statement("UPDATE users SET name = CONCAT(u_fname, ' ', u_lname)");
            
            // Rename primary key
            DB::statement("ALTER TABLE users CHANGE COLUMN u_id id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT");
            
            // Rename email and password
            DB::statement("ALTER TABLE users CHANGE COLUMN u_email email VARCHAR(50) NOT NULL");
            DB::statement("ALTER TABLE users CHANGE COLUMN u_passcode password VARCHAR(255) NOT NULL");
            
            // Add role enum and email_verified_at
            DB::statement("ALTER TABLE users ADD COLUMN role ENUM('admin', 'agent', 'student') DEFAULT 'student' AFTER password");
            DB::statement("UPDATE users SET role = CASE WHEN u_type = 'agent' THEN 'agent' WHEN u_type = 'admin' THEN 'admin' ELSE 'student' END");
            
            $table->timestamp('email_verified_at')->nullable()->after('email');
            $table->rememberToken()->after('role');
            
            // Drop old columns
            $table->dropColumn(['u_fname', 'u_lname', 'u_phone', 'u_image', 'u_type']);
        });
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
