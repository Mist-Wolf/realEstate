<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BoardingHouseRoom extends Model
{
    use HasFactory;

    protected $fillable = [
        'boarding_house_id',
        'room_number',
        'name',
        'type',
        'price_per_month',
        'bed_capacity',
        'current_occupancy',
        'size_sqm',
        'amenities',
        'has_ensuite',
        'has_balcony',
        'has_ac',
        'status',
        'floor',
        'description',
    ];

    protected $casts = [
        'price_per_month' => 'decimal:2',
        'bed_capacity' => 'integer',
        'current_occupancy' => 'integer',
        'size_sqm' => 'decimal:2',
        'amenities' => 'array',
        'has_ensuite' => 'boolean',
        'has_balcony' => 'boolean',
        'has_ac' => 'boolean',
    ];

    /**
     * Get the boarding house this room belongs to.
     */
    public function boardingHouse()
    {
        return $this->belongsTo(BoardingHouse::class);
    }

    /**
     * Get the images for this room.
     */
    public function images()
    {
        return $this->hasMany(RoomImage::class, 'room_id');
    }

    /**
     * Get bookings for this room.
     */
    public function bookings()
    {
        return $this->hasMany(Booking::class, 'room_id');
    }

    /**
     * Check if room is available.
     */
    public function isAvailable()
    {
        return $this->status === 'available' && $this->current_occupancy < $this->bed_capacity;
    }

    /**
     * Get available beds count.
     */
    public function getAvailableBedsAttribute()
    {
        return $this->bed_capacity - $this->current_occupancy;
    }

    /**
     * Scope to get available rooms.
     */
    public function scopeAvailable($query)
    {
        return $query->where('status', 'available')
            ->whereRaw('current_occupancy < bed_capacity');
    }

    /**
     * Scope to filter by type.
     */
    public function scopeOfType($query, $type)
    {
        return $query->where('type', $type);
    }

    /**
     * Scope to filter by max price.
     */
    public function scopeMaxPrice($query, $price)
    {
        return $query->where('price_per_month', '<=', $price);
    }
}
