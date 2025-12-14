<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'boarding_house_id',
        'booking_id',
        'overall_rating',
        'cleanliness_rating',
        'safety_rating',
        'value_rating',
        'location_rating',
        'landlord_rating',
        'title',
        'content',
        'pros',
        'cons',
        'is_verified_tenant',
        'is_anonymous',
        'owner_response',
        'owner_responded_at',
        'status',
        'moderation_notes',
        'helpful_count',
        'not_helpful_count',
    ];

    protected $casts = [
        'overall_rating' => 'integer',
        'cleanliness_rating' => 'integer',
        'safety_rating' => 'integer',
        'value_rating' => 'integer',
        'location_rating' => 'integer',
        'landlord_rating' => 'integer',
        'pros' => 'array',
        'cons' => 'array',
        'is_verified_tenant' => 'boolean',
        'is_anonymous' => 'boolean',
        'owner_responded_at' => 'datetime',
        'helpful_count' => 'integer',
        'not_helpful_count' => 'integer',
    ];

    /**
     * Get the user who wrote the review.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the boarding house being reviewed.
     */
    public function boardingHouse()
    {
        return $this->belongsTo(BoardingHouse::class);
    }

    /**
     * Get the booking associated with this review.
     */
    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }

    /**
     * Get the display name for the reviewer.
     */
    public function getReviewerNameAttribute()
    {
        if ($this->is_anonymous) {
            return 'Anonymous';
        }
        return $this->user->name ?? 'Unknown';
    }

    /**
     * Get the average of all category ratings.
     */
    public function getAverageRatingAttribute()
    {
        $ratings = array_filter([
            $this->overall_rating,
            $this->cleanliness_rating,
            $this->safety_rating,
            $this->value_rating,
            $this->location_rating,
            $this->landlord_rating,
        ]);

        return count($ratings) > 0 ? round(array_sum($ratings) / count($ratings), 1) : 0;
    }

    /**
     * Add owner response to review.
     */
    public function addOwnerResponse($response)
    {
        $this->update([
            'owner_response' => $response,
            'owner_responded_at' => now(),
        ]);
    }

    /**
     * Mark review as helpful.
     */
    public function markHelpful()
    {
        $this->increment('helpful_count');
    }

    /**
     * Mark review as not helpful.
     */
    public function markNotHelpful()
    {
        $this->increment('not_helpful_count');
    }

    /**
     * Approve the review.
     */
    public function approve()
    {
        $this->update(['status' => 'approved']);
    }

    /**
     * Reject the review.
     */
    public function reject($reason = null)
    {
        $this->update([
            'status' => 'rejected',
            'moderation_notes' => $reason,
        ]);
    }

    /**
     * Scope to get approved reviews.
     */
    public function scopeApproved($query)
    {
        return $query->where('status', 'approved');
    }

    /**
     * Scope to get verified tenant reviews.
     */
    public function scopeVerified($query)
    {
        return $query->where('is_verified_tenant', true);
    }

    /**
     * Scope to order by helpfulness.
     */
    public function scopeMostHelpful($query)
    {
        return $query->orderByDesc('helpful_count');
    }

    /**
     * Scope for a specific boarding house.
     */
    public function scopeForBoardingHouse($query, $boardingHouseId)
    {
        return $query->where('boarding_house_id', $boardingHouseId);
    }
}
