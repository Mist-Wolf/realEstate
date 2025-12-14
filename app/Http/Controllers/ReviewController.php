<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Models\Booking;
use App\Models\BoardingHouse;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReviewController extends Controller
{
    public function store(Request $request)
    {
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        $validated = $request->validate([
            'boarding_house_id' => 'required|exists:boarding_houses,id',
            'booking_id' => 'nullable|exists:bookings,id',
            'overall_rating' => 'required|integer|min:1|max:5',
            'cleanliness_rating' => 'nullable|integer|min:1|max:5',
            'safety_rating' => 'nullable|integer|min:1|max:5',
            'value_rating' => 'nullable|integer|min:1|max:5',
            'location_rating' => 'nullable|integer|min:1|max:5',
            'landlord_rating' => 'nullable|integer|min:1|max:5',
            'title' => 'nullable|string|max:200',
            'content' => 'required|string|max:2000',
            'pros' => 'nullable|array',
            'cons' => 'nullable|array',
            'is_anonymous' => 'boolean',
        ]);

        // Check if user has a completed booking
        $isVerifiedTenant = false;
        if ($validated['booking_id']) {
            $booking = Booking::find($validated['booking_id']);
            $isVerifiedTenant = $booking && 
                               $booking->user_id === Auth::id() && 
                               $booking->isCompleted();
        }

        $review = Review::create([
            'user_id' => Auth::id(),
            'boarding_house_id' => $validated['boarding_house_id'],
            'booking_id' => $validated['booking_id'],
            'overall_rating' => $validated['overall_rating'],
            'cleanliness_rating' => $validated['cleanliness_rating'] ?? null,
            'safety_rating' => $validated['safety_rating'] ?? null,
            'value_rating' => $validated['value_rating'] ?? null,
            'location_rating' => $validated['location_rating'] ?? null,
            'landlord_rating' => $validated['landlord_rating'] ?? null,
            'title' => $validated['title'] ?? null,
            'content' => $validated['content'],
            'pros' => $validated['pros'] ?? [],
            'cons' => $validated['cons'] ?? [],
            'is_verified_tenant' => $isVerifiedTenant,
            'is_anonymous' => $validated['is_anonymous'] ?? false,
            'status' => 'approved', // Auto-approve for now
        ]);

        // Notify owner
        $boardingHouse = BoardingHouse::find($validated['boarding_house_id']);
        Notification::createReviewNotification(
            $boardingHouse->owner_id,
            $boardingHouse->name,
            $review->id,
            route('boarding-houses.show', $boardingHouse->id)
        );

        return back()->with('success', 'Thank you for your review!');
    }

    public function addOwnerResponse(Request $request, $id)
    {
        $review = Review::findOrFail($id);

        if ($review->boardingHouse->owner_id !== Auth::id()) {
            abort(403);
        }

        $validated = $request->validate([
            'response' => 'required|string|max:1000',
        ]);

        $review->addOwnerResponse($validated['response']);

        // Notify reviewer
        if (!$review->is_anonymous) {
            Notification::create([
                'user_id' => $review->user_id,
                'type' => 'review_response',
                'title' => 'Owner Responded',
                'message' => "The owner of {$review->boardingHouse->name} responded to your review",
                'action_url' => route('boarding-houses.show', $review->boarding_house_id),
                'reference_type' => 'review',
                'reference_id' => $review->id,
            ]);
        }

        return back()->with('success', 'Response added successfully');
    }

    public function markHelpful($id)
    {
        $review = Review::findOrFail($id);
        $review->markHelpful();
        return back();
    }

    public function markNotHelpful($id)
    {
        $review = Review::findOrFail($id);
        $review->markNotHelpful();
        return back();
    }
}
