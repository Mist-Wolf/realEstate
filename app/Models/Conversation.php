<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Conversation extends Model
{
    use HasFactory;

    protected $fillable = [
        'boarding_house_id',
        'user_id',
        'owner_id',
        'subject',
        'status',
        'last_message_at',
    ];

    protected $casts = [
        'last_message_at' => 'datetime',
    ];

    /**
     * Get the boarding house this conversation is about.
     */
    public function boardingHouse()
    {
        return $this->belongsTo(BoardingHouse::class);
    }

    /**
     * Get the user (inquirer) in this conversation.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the owner in this conversation.
     */
    public function owner()
    {
        return $this->belongsTo(User::class, 'owner_id');
    }

    /**
     * Get all messages in this conversation.
     */
    public function messages()
    {
        return $this->hasMany(Message::class)->orderBy('created_at');
    }

    /**
     * Get the latest message.
     */
    public function latestMessage()
    {
        return $this->hasOne(Message::class)->latestOfMany();
    }

    /**
     * Get unread messages count for a user.
     */
    public function unreadCountFor($userId)
    {
        return $this->messages()
            ->where('sender_id', '!=', $userId)
            ->where('is_read', false)
            ->count();
    }

    /**
     * Mark all messages as read for a user.
     */
    public function markAsReadFor($userId)
    {
        $this->messages()
            ->where('sender_id', '!=', $userId)
            ->where('is_read', false)
            ->update([
                'is_read' => true,
                'read_at' => now(),
            ]);
    }

    /**
     * Send a message in this conversation.
     */
    public function sendMessage($senderId, $content, $type = 'text', $attachmentPath = null)
    {
        $message = $this->messages()->create([
            'sender_id' => $senderId,
            'content' => $content,
            'type' => $type,
            'attachment_path' => $attachmentPath,
        ]);

        $this->update(['last_message_at' => now()]);

        return $message;
    }

    /**
     * Archive the conversation.
     */
    public function archive()
    {
        $this->update(['status' => 'archived']);
    }

    /**
     * Block the conversation.
     */
    public function block()
    {
        $this->update(['status' => 'blocked']);
    }

    /**
     * Scope to get active conversations.
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Scope for a specific user (as either user or owner).
     */
    public function scopeForUser($query, $userId)
    {
        return $query->where(function ($q) use ($userId) {
            $q->where('user_id', $userId)
              ->orWhere('owner_id', $userId);
        });
    }

    /**
     * Scope ordered by latest message.
     */
    public function scopeLatestFirst($query)
    {
        return $query->orderByDesc('last_message_at');
    }
}
