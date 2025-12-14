<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'type',
        'title',
        'message',
        'action_url',
        'data',
        'reference_type',
        'reference_id',
        'is_read',
        'read_at',
        'is_email_sent',
        'email_sent_at',
    ];

    protected $casts = [
        'data' => 'array',
        'is_read' => 'boolean',
        'read_at' => 'datetime',
        'is_email_sent' => 'boolean',
        'email_sent_at' => 'datetime',
    ];

    /**
     * Get the user this notification is for.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Mark notification as read.
     */
    public function markAsRead()
    {
        if (!$this->is_read) {
            $this->update([
                'is_read' => true,
                'read_at' => now(),
            ]);
        }
    }

    /**
     * Create a booking notification.
     */
    public static function createBookingNotification($userId, $type, $title, $message, $bookingId, $actionUrl = null)
    {
        return static::create([
            'user_id' => $userId,
            'type' => $type,
            'title' => $title,
            'message' => $message,
            'action_url' => $actionUrl,
            'reference_type' => 'booking',
            'reference_id' => $bookingId,
        ]);
    }

    /**
     * Create a message notification.
     */
    public static function createMessageNotification($userId, $senderName, $conversationId, $actionUrl = null)
    {
        return static::create([
            'user_id' => $userId,
            'type' => 'new_message',
            'title' => 'New Message',
            'message' => "You have a new message from {$senderName}",
            'action_url' => $actionUrl,
            'reference_type' => 'conversation',
            'reference_id' => $conversationId,
        ]);
    }

    /**
     * Create a review notification.
     */
    public static function createReviewNotification($userId, $boardingHouseName, $reviewId, $actionUrl = null)
    {
        return static::create([
            'user_id' => $userId,
            'type' => 'new_review',
            'title' => 'New Review',
            'message' => "Your listing '{$boardingHouseName}' received a new review",
            'action_url' => $actionUrl,
            'reference_type' => 'review',
            'reference_id' => $reviewId,
        ]);
    }

    /**
     * Create a price drop notification.
     */
    public static function createPriceDropNotification($userId, $boardingHouseName, $oldPrice, $newPrice, $boardingHouseId, $actionUrl = null)
    {
        return static::create([
            'user_id' => $userId,
            'type' => 'price_drop',
            'title' => 'Price Drop Alert!',
            'message' => "{$boardingHouseName} dropped from K{$oldPrice} to K{$newPrice}/month",
            'action_url' => $actionUrl,
            'data' => [
                'old_price' => $oldPrice,
                'new_price' => $newPrice,
            ],
            'reference_type' => 'boarding_house',
            'reference_id' => $boardingHouseId,
        ]);
    }

    /**
     * Scope to get unread notifications.
     */
    public function scopeUnread($query)
    {
        return $query->where('is_read', false);
    }

    /**
     * Scope to filter by type.
     */
    public function scopeOfType($query, $type)
    {
        return $query->where('type', $type);
    }

    /**
     * Scope for a specific user.
     */
    public function scopeForUser($query, $userId)
    {
        return $query->where('user_id', $userId);
    }

    /**
     * Scope ordered by most recent.
     */
    public function scopeRecent($query)
    {
        return $query->orderByDesc('created_at');
    }
}
