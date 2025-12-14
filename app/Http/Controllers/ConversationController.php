<?php

namespace App\Http\Controllers;

use App\Models\Conversation;
use App\Models\Message;
use App\Models\BoardingHouse;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ConversationController extends Controller
{
    public function index()
    {
        $conversations = Conversation::forUser(Auth::id())
            ->with(['boardingHouse', 'user', 'owner', 'latestMessage'])
            ->active()
            ->latestFirst()
            ->get()
            ->map(function ($conversation) {
                $isOwner = $conversation->owner_id === Auth::id();
                $otherUser = $isOwner ? $conversation->user : $conversation->owner;

                return [
                    'id' => $conversation->id,
                    'boarding_house' => [
                        'id' => $conversation->boardingHouse->id,
                        'name' => $conversation->boardingHouse->name,
                    ],
                    'other_user' => [
                        'id' => $otherUser->id,
                        'name' => $otherUser->name,
                    ],
                    'last_message' => $conversation->latestMessage ? [
                        'content' => $conversation->latestMessage->content,
                        'created_at' => $conversation->latestMessage->created_at->diffForHumans(),
                    ] : null,
                    'unread_count' => $conversation->unreadCountFor(Auth::id()),
                    'last_message_at' => $conversation->last_message_at?->diffForHumans(),
                    'updated_at' => $conversation->updated_at,
                    'status' => $conversation->status,
                ];
            });

        return Inertia::render('Conversations/Index', [
            'conversations' => $conversations,
        ]);
    }

    // Enhanced Agent Messages View
    public function agentIndex()
    {
        $conversations = Conversation::where('owner_id', Auth::id())
            ->with(['boardingHouse', 'user', 'latestMessage'])
            ->orderBy('updated_at', 'desc')
            ->get()
            ->map(function ($conversation) {
                $unreadCount = $conversation->unreadCountFor(Auth::id());
                
                // Determine lead status based on conversation state
                $leadStatus = 'contacted';
                if ($unreadCount > 0 && !$conversation->latestMessage) {
                    $leadStatus = 'new';
                } elseif ($conversation->status === 'archived') {
                    $leadStatus = 'closed';
                }

                return [
                    'id' => $conversation->id,
                    'boarding_house' => [
                        'id' => $conversation->boardingHouse->id,
                        'name' => $conversation->boardingHouse->name,
                    ],
                    'other_user' => [
                        'id' => $conversation->user->id,
                        'name' => $conversation->user->name,
                        'email' => $conversation->user->email,
                    ],
                    'latest_message' => $conversation->latestMessage ? [
                        'id' => $conversation->latestMessage->id,
                        'content' => $conversation->latestMessage->content,
                        'created_at' => $conversation->latestMessage->created_at->toIso8601String(),
                    ] : null,
                    'unread_count' => $unreadCount,
                    'status' => $conversation->status,
                    'priority' => $unreadCount > 3 ? 'high' : 'normal',
                    'lead_status' => $leadStatus,
                    'updated_at' => $conversation->updated_at->toIso8601String(),
                ];
            });

        // Calculate stats
        $stats = [
            'total' => $conversations->count(),
            'unread' => $conversations->where('unread_count', '>', 0)->count(),
            'new_leads' => $conversations->where('lead_status', 'new')->count(),
            'avg_response_time' => '2.5 hours', // TODO: Calculate actual average
        ];

        return Inertia::render('Agent/Messages', [
            'conversations' => $conversations,
            'stats' => $stats,
        ]);
    }

    public function show($id)
    {
        $conversation = Conversation::with(['boardingHouse', 'user', 'owner'])
            ->findOrFail($id);

        // Check authorization
        if ($conversation->user_id !== Auth::id() && $conversation->owner_id !== Auth::id()) {
            abort(403);
        }

        // Mark as read
        $conversation->markAsReadFor(Auth::id());

        $messages = $conversation->messages()
            ->with('sender')
            ->get()
            ->map(function ($message) {
                return [
                    'id' => $message->id,
                    'content' => $message->content,
                    'sender_id' => $message->sender_id,
                    'created_at' => $message->created_at->toIso8601String(),
                    'is_read' => $message->is_read,
                ];
            });

        $isOwner = $conversation->owner_id === Auth::id();
        $otherUser = $isOwner ? $conversation->user : $conversation->owner;

        return Inertia::render('Conversations/Detail', [
            'conversation' => [
                'id' => $conversation->id,
                'boarding_house' => [
                    'id' => $conversation->boardingHouse->id,
                    'name' => $conversation->boardingHouse->name,
                    'address' => $conversation->boardingHouse->address,
                ],
                'other_user' => [
                    'id' => $otherUser->id,
                    'name' => $otherUser->name,
                    'email' => $otherUser->email,
                ],
                'status' => $conversation->status,
            ],
            'messages' => $messages,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'boarding_house_id' => 'required|exists:boarding_houses,id',
            'message' => 'required|string|max:2000',
        ]);

        $boardingHouse = BoardingHouse::findOrFail($validated['boarding_house_id']);

        // Create or get conversation
        $conversation = Conversation::firstOrCreate(
            [
                'boarding_house_id' => $validated['boarding_house_id'],
                'user_id' => Auth::id(),
                'owner_id' => $boardingHouse->owner_id,
            ],
            [
                'subject' => "Inquiry about {$boardingHouse->name}",
                'status' => 'active',
            ]
        );

        // Send message
        $conversation->sendMessage(Auth::id(), $validated['message']);

        // Notify owner
        Notification::createMessageNotification(
            $boardingHouse->owner_id,
            Auth::user()->name,
            $conversation->id,
            route('conversations.show', $conversation->id)
        );

        return redirect()->route('conversations.show', $conversation->id);
    }

    public function sendMessage(Request $request, $id)
    {
        $conversation = Conversation::findOrFail($id);

        // Check authorization
        if ($conversation->user_id !== Auth::id() && $conversation->owner_id !== Auth::id()) {
            abort(403);
        }

        $validated = $request->validate([
            'message' => 'required|string|max:2000',
        ]);

        $conversation->sendMessage(Auth::id(), $validated['message']);

        // Notify other party
        $recipientId = $conversation->user_id === Auth::id() 
            ? $conversation->owner_id 
            : $conversation->user_id;

        Notification::createMessageNotification(
            $recipientId,
            Auth::user()->name,
            $conversation->id,
            route('conversations.show', $conversation->id)
        );

        return back();
    }

    public function archive($id)
    {
        $conversation = Conversation::findOrFail($id);

        // Check authorization
        if ($conversation->user_id !== Auth::id() && $conversation->owner_id !== Auth::id()) {
            abort(403);
        }

        $conversation->update(['status' => 'archived']);

        return redirect()->route('conversations.index')
            ->with('success', 'Conversation archived successfully.');
    }

    public function block($id)
    {
        $conversation = Conversation::findOrFail($id);

        // Check authorization
        if ($conversation->user_id !== Auth::id() && $conversation->owner_id !== Auth::id()) {
            abort(403);
        }

        $conversation->update(['status' => 'blocked']);

        return redirect()->route('conversations.index')
            ->with('success', 'User blocked successfully.');
    }
}
