<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Comparison extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'boarding_house_id',
    ];

    /**
     * Get the user.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the boarding house.
     */
    public function boardingHouse()
    {
        return $this->belongsTo(BoardingHouse::class);
    }

    /**
     * Add to comparison.
     */
    public static function addToComparison($userId, $boardingHouseId)
    {
        // Limit to 4 items
        $count = static::where('user_id', $userId)->count();
        if ($count >= 4) {
            // Remove oldest
            static::where('user_id', $userId)->oldest()->first()?->delete();
        }

        return static::firstOrCreate([
            'user_id' => $userId,
            'boarding_house_id' => $boardingHouseId,
        ]);
    }

    /**
     * Remove from comparison.
     */
    public static function removeFromComparison($userId, $boardingHouseId)
    {
        return static::where('user_id', $userId)
            ->where('boarding_house_id', $boardingHouseId)
            ->delete();
    }

    /**
     * Clear comparison list.
     */
    public static function clearComparison($userId)
    {
        return static::where('user_id', $userId)->delete();
    }
}
