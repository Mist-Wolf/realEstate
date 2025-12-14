<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RecentView extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'boarding_house_id',
        'viewed_at',
    ];

    protected $casts = [
        'viewed_at' => 'datetime',
    ];

    /**
     * Get the user.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the viewed boarding house.
     */
    public function boardingHouse()
    {
        return $this->belongsTo(BoardingHouse::class);
    }

    /**
     * Record a view.
     */
    public static function recordView($userId, $boardingHouseId)
    {
        return static::updateOrCreate(
            [
                'user_id' => $userId,
                'boarding_house_id' => $boardingHouseId,
            ],
            [
                'viewed_at' => now(),
            ]
        );
    }
}
