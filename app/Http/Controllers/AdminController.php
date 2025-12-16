<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Models\Property;
use App\Models\PropertyImage;
use App\Models\User;
use App\Models\BoardingHouse;
use App\Models\BoardingHouseImage;
use App\Models\University;
use App\Models\Contact;
use App\Models\Booking;
use App\Models\Review;
use App\Models\Conversation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function __construct()
    {
        $this->middleware(function ($request, $next) {
            if (!Auth::check() || Auth::user()->role !== 'admin') {
                return redirect()->route('home')->with('error', 'Admin access required');
            }
            return $next($request);
        });
    }

    public function dashboard()
    {
        $stats = [
            'total_users' => User::count(),
            'total_properties' => Property::count(),
            'total_boarding_houses' => BoardingHouse::count(),
            'total_agents' => User::where('role', 'agent')->count(),
            'total_students' => User::where('role', 'student')->count(),
            'available_properties' => Property::where('status', 'available')->count(),
            'rented_properties' => Property::where('status', 'rented')->count(),
            'sold_properties' => Property::where('status', 'sold')->count(),
            'total_universities' => University::count(),
            'verified_universities' => University::where('is_verified', true)->count(),
            'unverified_universities' => University::where('is_verified', false)->count(),
        ];

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
        ]);
    }

    public function usersList()
    {
        $users = User::orderBy('id', 'desc')->get()->map(function ($user) {
            return [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'email_verified_at' => $user->email_verified_at,
                'created_at' => $user->created_at->format('Y-m-d'),
            ];
        });

        return Inertia::render('Admin/UsersList', [
            'users' => $users
        ]);
    }

    public function agentsList()
    {
        $agents = User::where('role', 'agent')
            ->withCount('properties')
            ->orderBy('id', 'desc')
            ->get()
            ->map(function ($user) {
                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'phone' => $user->phone ?? 'N/A',
                    'image' => $user->profile_photo_path ? asset('storage/' . $user->profile_photo_path) : null,
                    'properties_count' => $user->properties_count,
                    'created_at' => $user->created_at->format('Y-m-d'),
                ];
            });

        return Inertia::render('Admin/AgentsList', [
            'agents' => $agents
        ]);
    }

    public function deleteUser($id)
    {
        $user = User::findOrFail($id);

        // Delete user's profile photo
        if ($user->profile_photo_path) {
            Storage::disk('public')->delete($user->profile_photo_path);
        }

        // Delete all user's properties and their images
        $properties = Property::where('user_id', $user->id)->get();
        foreach ($properties as $property) {
            // Delete property images
            foreach ($property->images as $image) {
                Storage::disk('public')->delete($image->image_url);
                $image->delete();
            }
            $property->delete();
        }

        // Delete all user's boarding houses and their images
        $boardingHouses = BoardingHouse::where('owner_id', $user->id)->get();
        foreach ($boardingHouses as $bh) {
            // Delete boarding house images
            foreach ($bh->images as $image) {
                Storage::disk('public')->delete($image->image_url);
                $image->delete();
            }
            $bh->delete();
        }

        $user->delete();

        return redirect()->back()->with('success', 'User and all associated data deleted successfully!');
    }

    public function propertiesList()
    {
        $properties = Property::with(['user', 'images'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($property) {
                return [
                    'id' => $property->id,
                    'title' => $property->title,
                    'type' => $property->type,
                    'bedrooms' => $property->bedrooms,
                    'bathrooms' => $property->bathrooms,
                    'price' => $property->price,
                    'address' => $property->address,
                    'location' => $property->location,
                    'furnished' => $property->furnished,
                    'status' => $property->status,
                    'created_at' => $property->created_at->format('Y-m-d'),
                    'owner' => $property->user->name,
                    'owner_email' => $property->user->email,
                    'images' => $property->images->map(function ($image) {
                        return [
                            'id' => $image->id,
                            'image_url' => asset('storage/' . $image->image_url),
                        ];
                    }),
                ];
            });

        return Inertia::render('Admin/PropertiesList', [
            'properties' => $properties
        ]);
    }

    public function boardingHousesList()
    {
        $boardingHouses = BoardingHouse::with(['owner', 'university'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($house) {
                return [
                    'id' => $house->id,
                    'name' => $house->name,
                    'price_per_month' => $house->price_per_month,
                    'rooms_available' => $house->rooms_available,
                    'gender_preference' => $house->gender_preference,
                    'amenities' => $house->amenities,
                    'walking_distance_m' => $house->walking_distance_m,
                    'created_at' => $house->created_at->format('Y-m-d'),
                    'owner' => $house->owner->name,
                    'owner_email' => $house->owner->email,
                    'university' => [
                        'id' => $house->university->id,
                        'name' => $house->university->name,
                    ],
                ];
            });

        return Inertia::render('Admin/BoardingHousesList', [
            'boardingHouses' => $boardingHouses
        ]);
    }

    public function propertyAdd()
    {
        return Inertia::render('Admin/PropertyAdd');
    }

    public function propertyStore(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:200',
            'content' => 'required|string',
            'type' => 'required|in:apartment,flat,building,house,office',
            'bhk' => 'required|string|max:50',
            'stype' => 'required|in:rent,sale',
            'bedroom' => 'required|integer|min:1|max:10',
            'bathroom' => 'required|integer|min:1|max:10',
            'balcony' => 'required|integer|min:0|max:10',
            'kitchen' => 'required|integer|min:1|max:10',
            'floor' => 'required|string|max:50',
            'size' => 'required|integer',
            'price' => 'required|integer',
            'location' => 'required|string|max:200',
            'status' => 'required|in:available,sold out',
            'uid' => 'required|exists:users,u_id',
            'pimage' => 'required|image|mimes:jpeg,png,jpg|max:2048',
            'pimage1' => 'required|image|mimes:jpeg,png,jpg|max:2048',
            'pimage2' => 'required|image|mimes:jpeg,png,jpg|max:2048',
            'pimage3' => 'required|image|mimes:jpeg,png,jpg|max:2048',
            'pimage4' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        // Handle image uploads
        $imageFields = ['pimage', 'pimage1', 'pimage2', 'pimage3', 'pimage4'];
        foreach ($imageFields as $field) {
            if ($request->hasFile($field)) {
                $image = $request->file($field);
                $imageName = time() . '_' . $field . '_' . $image->getClientOriginalName();
                $image->storeAs('public/property', $imageName);
                $validated[$field] = $imageName;
            }
        }

        Property::create($validated);

        return redirect()->route('admin.properties')->with('success', 'Property added successfully!');
    }

    public function propertyView($pid)
    {
        $property = Property::with('user')->findOrFail($pid);

        return Inertia::render('Admin/PropertyView', [
            'property' => $property
        ]);
    }

    public function propertyDelete($pid)
    {
        $property = Property::findOrFail($pid);

        // Delete images from storage
        $imageFields = ['pimage', 'pimage1', 'pimage2', 'pimage3', 'pimage4'];
        foreach ($imageFields as $field) {
            if ($property->$field) {
                Storage::delete('public/property/' . $property->$field);
            }
        }

        $property->delete();

        return redirect()->route('admin.properties')->with('success', 'Property deleted successfully!');
    }

    public function universitiesList()
    {
        $universities = University::withCount('boardingHouses')
            ->orderBy('name')
            ->get()
            ->map(function ($uni) {
                return [
                    'id' => $uni->id,
                    'name' => $uni->name,
                    'type' => $uni->type,
                    'is_verified' => $uni->is_verified,
                    'latitude' => $uni->latitude,
                    'longitude' => $uni->longitude,
                    'boarding_houses_count' => $uni->boarding_houses_count,
                    'created_at' => $uni->created_at->format('M d, Y'),
                ];
            });

        return Inertia::render('Admin/UniversitiesList', [
            'universities' => $universities,
        ]);
    }

    public function toggleUniversityVerification($id)
    {
        $university = University::findOrFail($id);
        $university->is_verified = !$university->is_verified;
        $university->save();

        $status = $university->is_verified ? 'verified' : 'unverified';
        
        return redirect()->back()->with('success', "University {$status} successfully!");
    }

    public function updateUniversity(Request $request, $id)
    {
        $university = University::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|in:university,college,other',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
            'is_verified' => 'boolean',
        ]);

        $university->update($validated);

        return redirect()->back()->with('success', 'University updated successfully!');
    }

    public function deleteUniversity($id)
    {
        $university = University::findOrFail($id);
        
        // Check if university has boarding houses
        if ($university->boardingHouses()->count() > 0) {
            return redirect()->back()->with('error', 'Cannot delete university with associated boarding houses!');
        }

        $university->delete();

        return redirect()->route('admin.universities')->with('success', 'University deleted successfully!');
    }

    // Contact Management
    public function contactsList()
    {
        $contacts = Contact::orderBy('created_at', 'desc')->get()->map(function ($contact) {
            return [
                'id' => $contact->c_id,
                'name' => $contact->c_name,
                'email' => $contact->c_email,
                'phone' => $contact->c_phone,
                'subject' => $contact->c_subject,
                'message' => $contact->c_message,
                'created_at' => $contact->created_at->format('M d, Y H:i'),
            ];
        });

        return Inertia::render('Admin/ContactsList', [
            'contacts' => $contacts,
        ]);
    }

    public function deleteContact($id)
    {
        $contact = Contact::findOrFail($id);
        $contact->delete();

        return redirect()->back()->with('success', 'Contact submission deleted successfully!');
    }

    // Bookings Management
    public function bookingsList()
    {
        $bookings = Booking::with(['user', 'boardingHouse', 'room'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($booking) {
                return [
                    'id' => $booking->id,
                    'user_name' => $booking->user->name,
                    'user_email' => $booking->user->email,
                    'boarding_house' => $booking->boardingHouse->name,
                    'room_number' => $booking->room->room_number ?? 'N/A',
                    'check_in_date' => $booking->check_in_date->format('M d, Y'),
                    'check_out_date' => $booking->check_out_date ? $booking->check_out_date->format('M d, Y') : 'N/A',
                    'duration_months' => $booking->duration_months,
                    'monthly_rent' => number_format($booking->monthly_rent, 2),
                    'total_amount' => number_format($booking->total_amount, 2),
                    'status' => $booking->status,
                    'created_at' => $booking->created_at->format('M d, Y'),
                ];
            });

        $stats = [
            'total_bookings' => Booking::count(),
            'pending' => Booking::where('status', 'pending')->count(),
            'confirmed' => Booking::where('status', 'confirmed')->count(),
            'active' => Booking::where('status', 'active')->count(),
            'completed' => Booking::where('status', 'completed')->count(),
            'cancelled' => Booking::where('status', 'cancelled')->count(),
            'total_revenue' => Booking::whereIn('status', ['active', 'completed'])->sum('total_amount'),
        ];

        return Inertia::render('Admin/BookingsList', [
            'bookings' => $bookings,
            'stats' => $stats,
        ]);
    }

    public function updateBookingStatus(Request $request, $id)
    {
        $booking = Booking::findOrFail($id);
        
        $validated = $request->validate([
            'status' => 'required|in:pending,confirmed,deposit_paid,active,completed,cancelled,rejected',
        ]);

        $booking->update(['status' => $validated['status']]);

        return redirect()->back()->with('success', 'Booking status updated successfully!');
    }

    // Reviews Management
    public function reviewsList()
    {
        $reviews = Review::with(['user', 'boardingHouse'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($review) {
                return [
                    'id' => $review->id,
                    'user_name' => $review->user->name,
                    'user_email' => $review->user->email,
                    'boarding_house' => $review->boardingHouse->name,
                    'overall_rating' => $review->overall_rating,
                    'cleanliness_rating' => $review->cleanliness_rating,
                    'safety_rating' => $review->safety_rating,
                    'location_rating' => $review->location_rating,
                    'value_rating' => $review->value_rating,
                    'landlord_rating' => $review->landlord_rating,
                    'title' => $review->title,
                    'content' => $review->content,
                    'status' => $review->status,
                    'is_verified_tenant' => $review->is_verified_tenant,
                    'created_at' => $review->created_at->format('M d, Y'),
                ];
            });

        return Inertia::render('Admin/ReviewsList', [
            'reviews' => $reviews,
        ]);
    }

    public function deleteReview($id)
    {
        $review = Review::findOrFail($id);
        $review->delete();

        return redirect()->back()->with('success', 'Review deleted successfully!');
    }

    // Conversations Management
    public function conversationsList()
    {
        $conversations = Conversation::with(['user', 'owner', 'boardingHouse', 'messages'])
            ->orderBy('last_message_at', 'desc')
            ->get()
            ->map(function ($conversation) {
                return [
                    'id' => $conversation->id,
                    'user_name' => $conversation->user->name,
                    'owner_name' => $conversation->owner->name,
                    'boarding_house' => $conversation->boardingHouse->name,
                    'subject' => $conversation->subject,
                    'status' => $conversation->status,
                    'messages_count' => $conversation->messages->count(),
                    'last_message_at' => $conversation->last_message_at ? $conversation->last_message_at->format('M d, Y H:i') : 'N/A',
                    'created_at' => $conversation->created_at->format('M d, Y'),
                ];
            });

        return Inertia::render('Admin/ConversationsList', [
            'conversations' => $conversations,
        ]);
    }

    public function viewConversation($id)
    {
        $conversation = Conversation::with(['user', 'owner', 'boardingHouse', 'messages.sender'])
            ->findOrFail($id);

        return Inertia::render('Admin/ConversationDetail', [
            'conversation' => $conversation,
        ]);
    }

    // Analytics
    public function analytics()
    {
        $stats = [
            'total_revenue' => Booking::whereIn('status', ['active', 'completed'])->sum('total_amount'),
            'monthly_revenue' => Booking::whereIn('status', ['active', 'completed'])
                ->whereMonth('created_at', now()->month)
                ->sum('total_amount'),
            'total_bookings' => Booking::count(),
            'monthly_bookings' => Booking::whereMonth('created_at', now()->month)->count(),
            'total_users' => User::count(),
            'monthly_users' => User::whereMonth('created_at', now()->month)->count(),
            'total_properties' => Property::count(),
            'total_boarding_houses' => BoardingHouse::count(),
            'total_reviews' => Review::count(),
            'average_rating' => Review::avg('overall_rating'),
        ];

        // Monthly booking trends (last 6 months)
        $bookingTrends = [];
        for ($i = 5; $i >= 0; $i--) {
            $date = now()->subMonths($i);
            $bookingTrends[] = [
                'month' => $date->format('M Y'),
                'count' => Booking::whereYear('created_at', $date->year)
                    ->whereMonth('created_at', $date->month)
                    ->count(),
                'revenue' => Booking::whereYear('created_at', $date->year)
                    ->whereMonth('created_at', $date->month)
                    ->whereIn('status', ['active', 'completed'])
                    ->sum('total_amount'),
            ];
        }

        // User registration trends (last 6 months)
        $userTrends = [];
        for ($i = 5; $i >= 0; $i--) {
            $date = now()->subMonths($i);
            $userTrends[] = [
                'month' => $date->format('M Y'),
                'count' => User::whereYear('created_at', $date->year)
                    ->whereMonth('created_at', $date->month)
                    ->count(),
            ];
        }

        // Top performing boarding houses
        $topBoardingHouses = BoardingHouse::withCount('bookings')
            ->orderByDesc('bookings_count')
            ->limit(5)
            ->get()
            ->map(function ($bh) {
                return [
                    'name' => $bh->name,
                    'bookings_count' => $bh->bookings_count,
                    'average_rating' => $bh->reviews()->avg('overall_rating') ?? 0,
                ];
            });

        return Inertia::render('Admin/Analytics', [
            'stats' => $stats,
            'bookingTrends' => $bookingTrends,
            'userTrends' => $userTrends,
            'topBoardingHouses' => $topBoardingHouses,
        ]);
    }

    // User Role Management
    public function updateUserRole(Request $request, $id)
    {
        $user = User::findOrFail($id);
        
        $validated = $request->validate([
            'role' => 'required|in:student,agent,admin',
        ]);

        $user->update(['role' => $validated['role']]);

        return redirect()->back()->with('success', 'User role updated successfully!');
    }

    // Property Status Management
    public function updatePropertyStatus(Request $request, $id)
    {
        $property = Property::findOrFail($id);
        
        $validated = $request->validate([
            'status' => 'required|in:available,rented,sold',
        ]);

        $property->update(['status' => $validated['status']]);

        return redirect()->back()->with('success', 'Property status updated successfully!');
    }
}
