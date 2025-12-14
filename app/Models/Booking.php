<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'boarding_house_id',
        'room_id',
        'check_in_date',
        'check_out_date',
        'duration_type',
        'duration_months',
        'monthly_rent',
        'deposit_amount',
        'total_amount',
        'status',
        'special_requests',
        'owner_notes',
        'cancellation_reason',
        'confirmed_at',
        'deposit_paid_at',
        'cancelled_at',
    ];

    protected $casts = [
        'check_in_date' => 'date',
        'check_out_date' => 'date',
        'duration_months' => 'integer',
        'monthly_rent' => 'decimal:2',
        'deposit_amount' => 'decimal:2',
        'total_amount' => 'decimal:2',
        'confirmed_at' => 'datetime',
        'deposit_paid_at' => 'datetime',
        'cancelled_at' => 'datetime',
    ];

    /**
     * Get the user who made the booking.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the boarding house for this booking.
     */
    public function boardingHouse()
    {
        return $this->belongsTo(BoardingHouse::class);
    }

    /**
     * Get the specific room for this booking.
     */
    public function room()
    {
        return $this->belongsTo(BoardingHouseRoom::class, 'room_id');
    }

    /**
     * Get the review for this booking.
     */
    public function review()
    {
        return $this->hasOne(Review::class);
    }

    /**
     * Check if booking can be cancelled.
     */
    public function canBeCancelled()
    {
        return in_array($this->status, ['pending', 'confirmed', 'deposit_paid']);
    }

    /**
     * Check if booking is active.
     */
    public function isActive()
    {
        return $this->status === 'active';
    }

    /**
     * Check if booking is completed.
     */
    public function isCompleted()
    {
        return $this->status === 'completed';
    }

    /**
     * Confirm the booking.
     */
    public function confirm()
    {
        $this->update([
            'status' => 'confirmed',
            'confirmed_at' => now(),
        ]);
    }

    /**
     * Mark deposit as paid.
     */
    public function markDepositPaid()
    {
        $this->update([
            'status' => 'deposit_paid',
            'deposit_paid_at' => now(),
        ]);
    }

    /**
     * Activate the booking.
     */
    public function activate()
    {
        $this->update(['status' => 'active']);
        
        // Update room occupancy
        if ($this->room) {
            $this->room->increment('current_occupancy');
        }
    }

    /**
     * Complete the booking.
     */
    public function complete()
    {
        $this->update(['status' => 'completed']);
        
        // Update room occupancy
        if ($this->room) {
            $this->room->decrement('current_occupancy');
        }
    }

    /**
     * Cancel the booking.
     */
    public function cancel($reason = null)
    {
        $this->update([
            'status' => 'cancelled',
            'cancellation_reason' => $reason,
            'cancelled_at' => now(),
        ]);
    }

    /**
     * Reject the booking.
     */
    public function reject($reason = null)
    {
        $this->update([
            'status' => 'rejected',
            'owner_notes' => $reason,
        ]);
    }

    /**
     * Scope to filter by status.
     */
    public function scopeStatus($query, $status)
    {
        return $query->where('status', $status);
    }

    /**
     * Scope to get pending bookings.
     */
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    /**
     * Scope to get active bookings.
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Scope for a specific boarding house.
     */
    public function scopeForBoardingHouse($query, $boardingHouseId)
    {
        return $query->where('boarding_house_id', $boardingHouseId);
    }
}
