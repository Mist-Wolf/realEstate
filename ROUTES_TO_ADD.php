<?php

/**
 * ADD THESE ROUTES TO routes/web.php
 * 
 * Place these after your existing boarding house routes
 */

use App\Http\Controllers\BookingController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\ConversationController;
use App\Http\Controllers\FavoriteController;

// ============================================================================
// BOOKINGS
// ============================================================================

Route::middleware('auth')->group(function () {
    // Student actions
    Route::post('/bookings', [BookingController::class, 'store'])->name('bookings.store');
    Route::get('/bookings', [BookingController::class, 'index'])->name('bookings.index');
    Route::get('/bookings/{id}', [BookingController::class, 'show'])->name('bookings.show');
    Route::post('/bookings/{id}/cancel', [BookingController::class, 'cancel'])->name('bookings.cancel');
    
    // Owner actions (authorization checked in controller)
    Route::post('/bookings/{id}/confirm', [BookingController::class, 'confirm'])->name('bookings.confirm');
    Route::post('/bookings/{id}/reject', [BookingController::class, 'reject'])->name('bookings.reject');
});

// ============================================================================
// REVIEWS
// ============================================================================

Route::middleware('auth')->group(function () {
    Route::post('/reviews', [ReviewController::class, 'store'])->name('reviews.store');
    Route::post('/reviews/{id}/response', [ReviewController::class, 'addOwnerResponse'])->name('reviews.response');
    Route::post('/reviews/{id}/helpful', [ReviewController::class, 'markHelpful'])->name('reviews.helpful');
    Route::post('/reviews/{id}/not-helpful', [ReviewController::class, 'markNotHelpful'])->name('reviews.not-helpful');
});

// ============================================================================
// MESSAGES / CONVERSATIONS
// ============================================================================

Route::middleware('auth')->group(function () {
    Route::get('/conversations', [ConversationController::class, 'index'])->name('conversations.index');
    Route::get('/conversations/{id}', [ConversationController::class, 'show'])->name('conversations.show');
    Route::post('/conversations', [ConversationController::class, 'store'])->name('conversations.store');
    Route::post('/conversations/{id}/messages', [ConversationController::class, 'sendMessage'])->name('conversations.send');
});

// ============================================================================
// FAVORITES & COMPARISON
// ============================================================================

Route::middleware('auth')->group(function () {
    // Favorites
    Route::get('/favorites', [FavoriteController::class, 'index'])->name('favorites.index');
    Route::post('/favorites/toggle', [FavoriteController::class, 'toggle'])->name('favorites.toggle');
    
    // Comparison
    Route::get('/comparison', [FavoriteController::class, 'getComparison'])->name('comparison.index');
    Route::post('/comparison/add', [FavoriteController::class, 'addToComparison'])->name('comparison.add');
    Route::post('/comparison/remove', [FavoriteController::class, 'removeFromComparison'])->name('comparison.remove');
    Route::post('/comparison/clear', [FavoriteController::class, 'clearComparison'])->name('comparison.clear');
});

// ============================================================================
// ADDITIONAL ENHANCEMENTS TO EXISTING ROUTES (OPTIONAL)
// ============================================================================

// Enhanced boarding house show route with view tracking
Route::get('/boarding-houses/{id}', function ($id) {
    $boardingHouse = \App\Models\BoardingHouse::with([
        'owner',
        'university',
        'images' => fn($q) => $q->ordered(),
        'coverImage',
        'rooms' => fn($q) => $q->available(),
        'approvedReviews' => fn($q) => $q->with('user')->latest(),
    ])
    ->withCount('approvedReviews')
    ->withAvg('approvedReviews', 'overall_rating')
    ->findOrFail($id);

    // Increment view count
    $boardingHouse->incrementViews();

    // Record user's recent view (if authenticated)
    if (auth()->check()) {
        \App\Models\RecentView::recordView(auth()->id(), $id);
    }

    return inertia('BoardingHouses/Detail', [
        'boardingHouse' => [
            'id' => $boardingHouse->id,
            'name' => $boardingHouse->name,
            'description' => $boardingHouse->description,
            'address' => $boardingHouse->address,
            'phone' => $boardingHouse->phone,
            'whatsapp' => $boardingHouse->whatsapp,
            'price_per_month' => $boardingHouse->price_per_month,
            'rooms_available' => $boardingHouse->rooms_available,
            'gender_preference' => $boardingHouse->gender_preference,
            'amenities' => $boardingHouse->amenities,
            'latitude' => $boardingHouse->latitude,
            'longitude' => $boardingHouse->longitude,
            'walking_distance_m' => $boardingHouse->walking_distance_m,
            'created_at' => $boardingHouse->created_at->format('Y-m-d'),
            
            // New fields
            'lease_type' => $boardingHouse->lease_type,
            'deposit_amount' => $boardingHouse->deposit_amount,
            'deposit_refundable' => $boardingHouse->deposit_refundable,
            'electricity_included' => $boardingHouse->electricity_included,
            'water_included' => $boardingHouse->water_included,
            'house_rules' => $boardingHouse->house_rules,
            'curfew_time' => $boardingHouse->curfew_time,
            'visitors_allowed' => $boardingHouse->visitors_allowed,
            'pets_allowed' => $boardingHouse->pets_allowed,
            'smoking_allowed' => $boardingHouse->smoking_allowed,
            'safety_features' => $boardingHouse->safety_features,
            'available_from' => $boardingHouse->available_from?->format('Y-m-d'),
            'minimum_stay_months' => $boardingHouse->minimum_stay_months,
            'is_verified' => $boardingHouse->is_verified,
            'is_featured' => $boardingHouse->is_featured,
            'virtual_tour_url' => $boardingHouse->virtual_tour_url,
            'video_url' => $boardingHouse->video_url,
            'views_count' => $boardingHouse->views_count,
            
            // Computed attributes
            'average_rating' => round($boardingHouse->average_rating, 1),
            'review_count' => $boardingHouse->review_count,
            'ratings_breakdown' => $boardingHouse->ratings_breakdown,
            
            // Images
            'images' => $boardingHouse->images->map(fn($img) => [
                'id' => $img->id,
                'url' => $img->image_url,
                'caption' => $img->caption,
                'type' => $img->type,
                'is_cover' => $img->is_cover,
            ]),
            'cover_image' => $boardingHouse->coverImage?->image_url,
            
            // Rooms
            'rooms' => $boardingHouse->rooms->map(fn($room) => [
                'id' => $room->id,
                'name' => $room->name,
                'room_number' => $room->room_number,
                'type' => $room->type,
                'price_per_month' => $room->price_per_month,
                'bed_capacity' => $room->bed_capacity,
                'current_occupancy' => $room->current_occupancy,
                'available_beds' => $room->available_beds,
                'size_sqm' => $room->size_sqm,
                'amenities' => $room->amenities,
                'has_ensuite' => $room->has_ensuite,
                'has_balcony' => $room->has_balcony,
                'has_ac' => $room->has_ac,
                'status' => $room->status,
                'description' => $room->description,
            ]),
            
            // Reviews (paginated or limited)
            'reviews' => $boardingHouse->approvedReviews->take(10)->map(fn($review) => [
                'id' => $review->id,
                'overall_rating' => $review->overall_rating,
                'cleanliness_rating' => $review->cleanliness_rating,
                'safety_rating' => $review->safety_rating,
                'value_rating' => $review->value_rating,
                'location_rating' => $review->location_rating,
                'landlord_rating' => $review->landlord_rating,
                'title' => $review->title,
                'content' => $review->content,
                'pros' => $review->pros,
                'cons' => $review->cons,
                'reviewer_name' => $review->reviewer_name,
                'is_verified_tenant' => $review->is_verified_tenant,
                'owner_response' => $review->owner_response,
                'owner_responded_at' => $review->owner_responded_at?->diffForHumans(),
                'helpful_count' => $review->helpful_count,
                'not_helpful_count' => $review->not_helpful_count,
                'created_at' => $review->created_at->diffForHumans(),
            ]),
            
            'owner' => [
                'id' => $boardingHouse->owner->id,
                'name' => $boardingHouse->owner->name,
                'email' => $boardingHouse->owner->email,
                'is_verified' => $boardingHouse->owner->landlordVerification?->isApproved() ?? false,
            ],
            'university' => [
                'id' => $boardingHouse->university->id,
                'name' => $boardingHouse->university->name,
                'latitude' => $boardingHouse->university->latitude,
                'longitude' => $boardingHouse->university->longitude,
            ],
            
            // User-specific data (if authenticated)
            'is_favorited' => auth()->check() 
                ? $boardingHouse->isFavoritedBy(auth()->id()) 
                : false,
        ],
    ]);
})->name('boarding-houses.show');

// ============================================================================
// AGENT DASHBOARD ENHANCEMENTS
// ============================================================================

Route::middleware('auth')->prefix('agent')->name('agent.')->group(function () {
    // Existing routes...
    
    // Bookings management
    Route::get('/bookings', function () {
        $bookings = \App\Models\Booking::with(['user', 'boardingHouse', 'room'])
            ->whereHas('boardingHouse', fn($q) => $q->where('owner_id', auth()->id()))
            ->latest()
            ->paginate(20);
            
        return inertia('Agent/Bookings', ['bookings' => $bookings]);
    })->name('bookings');
    
    Route::get('/bookings/{id}', function ($id) {
        $booking = \App\Models\Booking::with(['user', 'boardingHouse', 'room'])
            ->whereHas('boardingHouse', fn($q) => $q->where('owner_id', auth()->id()))
            ->findOrFail($id);
            
        return inertia('Agent/BookingDetail', ['booking' => $booking]);
    })->name('bookings.show');
    
    // Messages
    Route::get('/messages', [ConversationController::class, 'index'])->name('messages');
    
    // Reviews
    Route::get('/reviews', function () {
        $reviews = \App\Models\Review::with(['boardingHouse', 'user'])
            ->whereHas('boardingHouse', fn($q) => $q->where('owner_id', auth()->id()))
            ->latest()
            ->paginate(20);
            
        return inertia('Agent/Reviews', ['reviews' => $reviews]);
    })->name('reviews');
    
    // Analytics
    Route::get('/analytics', function () {
        $listings = \App\Models\BoardingHouse::where('owner_id', auth()->id())->get();
        
        return inertia('Agent/Analytics', [
            'totalListings' => $listings->count(),
            'totalViews' => $listings->sum('views_count'),
            'totalInquiries' => $listings->sum('inquiries_count'),
            'totalBookings' => \App\Models\Booking::whereIn('boarding_house_id', $listings->pluck('id'))->count(),
            'activeBookings' => \App\Models\Booking::whereIn('boarding_house_id', $listings->pluck('id'))
                ->where('status', 'active')->count(),
            'pendingBookings' => \App\Models\Booking::whereIn('boarding_house_id', $listings->pluck('id'))
                ->where('status', 'pending')->count(),
            'averageRating' => \App\Models\Review::whereIn('boarding_house_id', $listings->pluck('id'))
                ->where('status', 'approved')->avg('overall_rating'),
            'totalReviews' => \App\Models\Review::whereIn('boarding_house_id', $listings->pluck('id'))
                ->where('status', 'approved')->count(),
        ]);
    })->name('analytics');
});
