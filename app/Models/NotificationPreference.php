<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NotificationPreference extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'email_booking_updates',
        'email_messages',
        'email_reviews',
        'email_price_alerts',
        'email_new_listings',
        'email_marketing',
        'push_booking_updates',
        'push_messages',
        'push_reviews',
        'push_price_alerts',
        'push_new_listings',
    ];

    protected $casts = [
        'email_booking_updates' => 'boolean',
        'email_messages' => 'boolean',
        'email_reviews' => 'boolean',
        'email_price_alerts' => 'boolean',
        'email_new_listings' => 'boolean',
        'email_marketing' => 'boolean',
        'push_booking_updates' => 'boolean',
        'push_messages' => 'boolean',
        'push_reviews' => 'boolean',
        'push_price_alerts' => 'boolean',
        'push_new_listings' => 'boolean',
    ];

    /**
     * Get the user.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Check if email notification is enabled for a type.
     */
    public function isEmailEnabled($type)
    {
        $field = "email_{$type}";
        return $this->$field ?? false;
    }

    /**
     * Check if push notification is enabled for a type.
     */
    public function isPushEnabled($type)
    {
        $field = "push_{$type}";
        return $this->$field ?? false;
    }
}
