<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class University extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'type',
        'latitude',
        'longitude',
        'is_verified',
    ];

    protected $casts = [
        'latitude' => 'double',
        'longitude' => 'double',
        'is_verified' => 'boolean',
    ];

    /**
     * Get the boarding houses near this university.
     */
    public function boardingHouses()
    {
        return $this->hasMany(BoardingHouse::class);
    }

    /**
     * Scope to get only verified universities.
     */
    public function scopeVerified($query)
    {
        return $query->where('is_verified', true);
    }
}
