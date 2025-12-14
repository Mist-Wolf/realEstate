<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BoardingHouse extends Model
{
    use HasFactory;

    protected $fillable = [
        'owner_id',
        'university_id',
        'name',
        'price_per_month',
        'rooms_available',
        'gender_preference',
        'amenities',
        'latitude',
        'longitude',
        'walking_distance_m',
        // New fields
        'description',
        'address',
        'phone',
        'whatsapp',
        'lease_type',
        'deposit_amount',
        'deposit_refundable',
        'electricity_included',
        'water_included',
        'electricity_cap',
        'house_rules',
        'curfew_time',
        'visitors_allowed',
        'pets_allowed',
        'smoking_allowed',
        'safety_features',
        'available_from',
        'minimum_stay_months',
        'is_verified',
        'is_featured',
        'status',
        'virtual_tour_url',
        'video_url',
        'views_count',
        'inquiries_count',
    ];

    protected $casts = [
        'price_per_month' => 'decimal:2',
        'rooms_available' => 'integer',
        'amenities' => 'array',
        'latitude' => 'double',
        'longitude' => 'double',
        'walking_distance_m' => 'double',
        // New casts
        'deposit_amount' => 'decimal:2',
        'deposit_refundable' => 'boolean',
        'electricity_included' => 'boolean',
        'water_included' => 'boolean',
        'electricity_cap' => 'decimal:2',
        'house_rules' => 'array',
        'curfew_time' => 'datetime:H:i',
        'visitors_allowed' => 'boolean',
        'pets_allowed' => 'boolean',
        'smoking_allowed' => 'boolean',
        'safety_features' => 'array',
        'available_from' => 'date',
        'minimum_stay_months' => 'integer',
        'is_verified' => 'boolean',
        'is_featured' => 'boolean',
        'views_count' => 'integer',
        'inquiries_count' => 'integer',
    ];

    /**
     * Get the owner of the boarding house.
     */
    public function owner()
    {
        return $this->belongsTo(User::class, 'owner_id');
    }

    /**
     * Get the university this boarding house is near.
     */
    public function university()
    {
        return $this->belongsTo(University::class);
    }

    /**
     * Get all images for this boarding house.
     */
    public function images()
    {
        return $this->hasMany(BoardingHouseImage::class)->orderBy('sort_order');
    }

    /**
     * Get the cover image.
     */
    public function coverImage()
    {
        return $this->hasOne(BoardingHouseImage::class)->where('is_cover', true);
    }

    /**
     * Get all rooms in this boarding house.
     */
    public function rooms()
    {
        return $this->hasMany(BoardingHouseRoom::class);
    }

    /**
     * Get available rooms.
     */
    public function availableRooms()
    {
        return $this->rooms()->available();
    }

    /**
     * Get all bookings for this boarding house.
     */
    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    /**
     * Get active bookings.
     */
    public function activeBookings()
    {
        return $this->bookings()->where('status', 'active');
    }

    /**
     * Get pending booking requests.
     */
    public function pendingBookings()
    {
        return $this->bookings()->where('status', 'pending');
    }

    /**
     * Get all reviews for this boarding house.
     */
    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    /**
     * Get approved reviews.
     */
    public function approvedReviews()
    {
        return $this->reviews()->where('status', 'approved');
    }

    /**
     * Get conversations about this boarding house.
     */
    public function conversations()
    {
        return $this->hasMany(Conversation::class);
    }

    /**
     * Get users who favorited this boarding house.
     */
    public function favorites()
    {
        return $this->hasMany(Favorite::class);
    }

    /**
     * Get recent views.
     */
    public function recentViews()
    {
        return $this->hasMany(RecentView::class);
    }

    /**
     * Get price alerts for this boarding house.
     */
    public function priceAlerts()
    {
        return $this->hasMany(PriceAlert::class);
    }

    /**
     * Get the average rating.
     */
    public function getAverageRatingAttribute()
    {
        return $this->approvedReviews()->avg('overall_rating') ?? 0;
    }

    /**
     * Get the review count.
     */
    public function getReviewCountAttribute()
    {
        return $this->approvedReviews()->count();
    }

    /**
     * Get category ratings breakdown.
     */
    public function getRatingsBreakdownAttribute()
    {
        $reviews = $this->approvedReviews();
        
        return [
            'overall' => round($reviews->avg('overall_rating') ?? 0, 1),
            'cleanliness' => round($reviews->avg('cleanliness_rating') ?? 0, 1),
            'safety' => round($reviews->avg('safety_rating') ?? 0, 1),
            'value' => round($reviews->avg('value_rating') ?? 0, 1),
            'location' => round($reviews->avg('location_rating') ?? 0, 1),
            'landlord' => round($reviews->avg('landlord_rating') ?? 0, 1),
        ];
    }

    /**
     * Get the lowest room price.
     */
    public function getMinRoomPriceAttribute()
    {
        return $this->rooms()->min('price_per_month') ?? $this->price_per_month;
    }

    /**
     * Get the highest room price.
     */
    public function getMaxRoomPriceAttribute()
    {
        return $this->rooms()->max('price_per_month') ?? $this->price_per_month;
    }

    /**
     * Get total available beds.
     */
    public function getTotalAvailableBedsAttribute()
    {
        return $this->rooms()
            ->selectRaw('SUM(bed_capacity - current_occupancy) as available')
            ->where('status', 'available')
            ->value('available') ?? $this->rooms_available;
    }

    /**
     * Increment view count.
     */
    public function incrementViews()
    {
        $this->increment('views_count');
    }

    /**
     * Increment inquiry count.
     */
    public function incrementInquiries()
    {
        $this->increment('inquiries_count');
    }

    /**
     * Check if user has favorited this boarding house.
     */
    public function isFavoritedBy($userId)
    {
        return $this->favorites()->where('user_id', $userId)->exists();
    }

    /**
     * Check if boarding house is available.
     */
    public function isAvailable()
    {
        return $this->status === 'active' && 
               ($this->rooms_available > 0 || $this->total_available_beds > 0);
    }

    /**
     * Scope to get active boarding houses.
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Scope to get verified boarding houses.
     */
    public function scopeVerified($query)
    {
        return $query->where('is_verified', true);
    }

    /**
     * Scope to get featured boarding houses.
     */
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    /**
     * Scope to filter by gender preference.
     */
    public function scopeForGender($query, $gender)
    {
        return $query->where(function ($q) use ($gender) {
            $q->where('gender_preference', $gender)
              ->orWhere('gender_preference', 'any');
        });
    }

    /**
     * Scope to filter by max price.
     */
    public function scopeMaxPrice($query, $price)
    {
        return $query->where('price_per_month', '<=', $price);
    }

    /**
     * Scope to filter by amenities.
     */
    public function scopeWithAmenities($query, array $amenities)
    {
        foreach ($amenities as $amenity) {
            $query->whereJsonContains('amenities', $amenity);
        }
        return $query;
    }

    /**
     * Scope to order by rating.
     */
    public function scopeOrderByRating($query, $direction = 'desc')
    {
        return $query->withAvg('approvedReviews', 'overall_rating')
            ->orderBy('approved_reviews_avg_overall_rating', $direction);
    }

    /**
     * Scope to order by popularity (views + inquiries).
     */
    public function scopeOrderByPopularity($query, $direction = 'desc')
    {
        return $query->orderByRaw("(views_count + inquiries_count) {$direction}");
    }
}
