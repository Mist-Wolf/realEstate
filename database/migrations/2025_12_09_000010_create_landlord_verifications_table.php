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
        Schema::create('landlord_verifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            
            // Identity verification
            $table->string('id_type', 50)->nullable(); // NRC, Passport, etc.
            $table->string('id_number', 100)->nullable();
            $table->string('id_document_path', 500)->nullable();
            
            // Police clearance
            $table->string('police_clearance_path', 500)->nullable();
            $table->date('police_clearance_date')->nullable();
            $table->date('police_clearance_expiry')->nullable();
            
            // Business registration (optional)
            $table->string('business_name', 255)->nullable();
            $table->string('business_registration_number', 100)->nullable();
            $table->string('business_certificate_path', 500)->nullable();
            
            // Address verification
            $table->text('physical_address')->nullable();
            $table->string('address_proof_path', 500)->nullable();
            
            // Verification status
            $table->enum('status', ['pending', 'in_review', 'approved', 'rejected', 'expired'])->default('pending');
            $table->text('rejection_reason')->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->foreignId('verified_by')->nullable()->constrained('users')->onDelete('set null');
            
            $table->timestamps();
            
            $table->unique('user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('landlord_verifications');
    }
};
