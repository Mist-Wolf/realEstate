<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LandlordVerification extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'id_type',
        'id_number',
        'id_document_path',
        'police_clearance_path',
        'police_clearance_date',
        'police_clearance_expiry',
        'business_name',
        'business_registration_number',
        'business_certificate_path',
        'physical_address',
        'address_proof_path',
        'status',
        'rejection_reason',
        'verified_at',
        'verified_by',
    ];

    protected $casts = [
        'police_clearance_date' => 'date',
        'police_clearance_expiry' => 'date',
        'verified_at' => 'datetime',
    ];

    /**
     * Get the user being verified.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the admin who verified.
     */
    public function verifier()
    {
        return $this->belongsTo(User::class, 'verified_by');
    }

    /**
     * Check if verification is approved.
     */
    public function isApproved()
    {
        return $this->status === 'approved';
    }

    /**
     * Check if police clearance is valid.
     */
    public function hasPoliceClearance()
    {
        return $this->police_clearance_path && 
               $this->police_clearance_expiry && 
               $this->police_clearance_expiry->isFuture();
    }

    /**
     * Approve verification.
     */
    public function approve($verifierId)
    {
        $this->update([
            'status' => 'approved',
            'verified_at' => now(),
            'verified_by' => $verifierId,
        ]);
    }

    /**
     * Reject verification.
     */
    public function reject($reason, $verifierId)
    {
        $this->update([
            'status' => 'rejected',
            'rejection_reason' => $reason,
            'verified_by' => $verifierId,
        ]);
    }

    /**
     * Scope to get pending verifications.
     */
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    /**
     * Scope to get approved verifications.
     */
    public function scopeApproved($query)
    {
        return $query->where('status', 'approved');
    }
}
