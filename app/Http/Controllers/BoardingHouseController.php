<?php

namespace App\Http\Controllers;

use App\Models\BoardingHouse;
use App\Models\University;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class BoardingHouseController extends Controller
{
    public function index(Request $request)
    {
        // Only show verified universities/colleges
        $universities = University::verified()->orderBy('name')->get();
        
        // Only show boarding houses near verified universities
        $query = BoardingHouse::with(['owner', 'university', 'images', 'reviews'])
            ->withCount('reviews')
            ->active()
            ->whereHas('university', fn($q) => $q->where('is_verified', true));

        // University filter
        if ($request->filled('university_id')) {
            $query->where('university_id', $request->university_id);
        }

        // Distance filter (requires latitude/longitude calculation)
        if ($request->filled('university_id') && $request->filled('max_distance')) {
            $university = University::find($request->university_id);
            if ($university) {
                // Use Haversine formula for distance filtering
                $maxDistance = $request->max_distance;
                $query->whereRaw(
                    "(6371000 * acos(cos(radians(?)) * cos(radians(latitude)) * cos(radians(longitude) - radians(?)) + sin(radians(?)) * sin(radians(latitude)))) <= ?",
                    [$university->latitude, $university->longitude, $university->latitude, $maxDistance]
                );
            }
        }

        // Price filter
        if ($request->filled('max_price')) {
            $query->where('price_per_month', '<=', $request->max_price);
        }

        // Gender filter
        if ($request->filled('gender')) {
            $query->where('gender_preference', $request->gender);
        }

        // Sorting
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');
        
        if ($sortBy === 'rating') {
            $query->orderByRating($sortOrder);
        } elseif ($sortBy === 'price') {
            $query->orderBy('price_per_month', $sortOrder);
        } else {
            $query->orderBy('created_at', $sortOrder);
        }

        $boardingHouses = $query->get()->map(function ($house) use ($request) {
            // Calculate walking distance
            $walkingDistance = $house->walking_distance_m ?? 0;
            
            // Get cover image
            $coverImage = $house->images->where('is_cover', true)->first() 
                ?? $house->images->first();

            return [
                'id' => $house->id,
                'name' => $house->name,
                'price_per_month' => $house->price_per_month,
                'rooms_available' => $house->rooms_available,
                'gender_preference' => $house->gender_preference,
                'amenities' => $house->amenities,
                'latitude' => $house->latitude,
                'longitude' => $house->longitude,
                'walking_distance_m' => $walkingDistance,
                'description' => $house->description,
                'created_at' => $house->created_at->format('Y-m-d'),
                'average_rating' => $house->average_rating,
                'review_count' => $house->reviews_count,
                'cover_image' => $coverImage ? $coverImage->image_url : null,
                'is_favorited' => Auth::check() ? $house->isFavoritedBy(Auth::user()) : false,
                'owner' => [
                    'id' => $house->owner->id,
                    'name' => $house->owner->name,
                    'email' => $house->owner->email,
                ],
                'university' => [
                    'id' => $house->university->id,
                    'name' => $house->university->name,
                    'latitude' => $house->university->latitude,
                    'longitude' => $house->university->longitude,
                ],
            ];
        });

        return Inertia::render('BoardingHouses/Index', [
            'boardingHouses' => $boardingHouses,
            'universities' => $universities->map(function ($uni) {
                return [
                    'id' => $uni->id,
                    'name' => $uni->name,
                    'type' => $uni->type,
                    'latitude' => $uni->latitude,
                    'longitude' => $uni->longitude,
                    'is_verified' => $uni->is_verified,
                ];
            }),
            'filters' => $request->only(['university_id', 'max_distance', 'max_price', 'gender']),
        ]);
    }

    public function show($id)
    {
        $boardingHouse = BoardingHouse::with([
            'owner', 
            'university', 
            'images' => fn($q) => $q->orderBy('is_cover', 'desc')->orderBy('id'),
            'rooms.images',
            'reviews.user'
        ])->findOrFail($id);
        
        // Increment view count
        if (Auth::check()) {
            $boardingHouse->incrementViews();
        }

        return Inertia::render('BoardingHouses/Detail', [
            'boardingHouse' => [
                'id' => $boardingHouse->id,
                'name' => $boardingHouse->name,
                'price_per_month' => $boardingHouse->price_per_month,
                'rooms_available' => $boardingHouse->rooms_available,
                'gender_preference' => $boardingHouse->gender_preference,
                'amenities' => $boardingHouse->amenities,
                'latitude' => $boardingHouse->latitude,
                'longitude' => $boardingHouse->longitude,
                'walking_distance_m' => $boardingHouse->walking_distance_m,
                'description' => $boardingHouse->description,
                'created_at' => $boardingHouse->created_at->format('Y-m-d'),
                
                // New fields
                'images' => $boardingHouse->images->map(fn($img) => [
                    'id' => $img->id,
                    'image_url' => $img->image_url,
                    'caption' => $img->caption,
                    'is_cover' => $img->is_cover,
                ]),
                'rooms' => $boardingHouse->rooms->map(fn($room) => [
                    'id' => $room->id,
                    'room_type' => $room->room_type,
                    'price_per_month' => $room->price_per_month,
                    'beds_available' => $room->beds_available,
                    'total_beds' => $room->total_beds,
                    'amenities' => $room->amenities,
                    'description' => $room->description,
                    'images' => $room->images->map(fn($img) => [
                        'id' => $img->id,
                        'image_url' => $img->image_url,
                        'caption' => $img->caption,
                    ]),
                ]),
                'reviews' => $boardingHouse->reviews->map(fn($review) => [
                    'id' => $review->id,
                    'user_name' => $review->user->name,
                    'rating' => $review->rating,
                    'comment' => $review->comment,
                    'cleanliness_rating' => $review->cleanliness_rating,
                    'location_rating' => $review->location_rating,
                    'value_rating' => $review->value_rating,
                    'communication_rating' => $review->communication_rating,
                    'created_at' => $review->created_at->format('M d, Y'),
                ]),
                'average_rating' => $boardingHouse->average_rating,
                'review_count' => $boardingHouse->review_count,
                'ratings_breakdown' => $boardingHouse->ratings_breakdown,
                'contact_phone' => $boardingHouse->contact_phone,
                'contact_whatsapp' => $boardingHouse->contact_whatsapp,
                'lease_terms' => $boardingHouse->lease_terms,
                'minimum_stay_months' => $boardingHouse->minimum_stay_months,
                'deposit_amount' => $boardingHouse->deposit_amount,
                'utilities_included' => $boardingHouse->utilities_included,
                'house_rules' => $boardingHouse->house_rules,
                'safety_features' => $boardingHouse->safety_features,
                'is_verified' => $boardingHouse->is_verified,
                'is_favorited' => Auth::check() ? $boardingHouse->isFavoritedBy(Auth::user()) : false,
                
                'owner' => [
                    'id' => $boardingHouse->owner->id,
                    'name' => $boardingHouse->owner->name,
                    'email' => $boardingHouse->owner->email,
                ],
                'university' => [
                    'id' => $boardingHouse->university->id,
                    'name' => $boardingHouse->university->name,
                    'latitude' => $boardingHouse->university->latitude,
                    'longitude' => $boardingHouse->university->longitude,
                ],
            ],
        ]);
    }

    public function create()
    {
        if (!Auth::check()) {
            return redirect()->route('login')->with('error', 'Please login to add boarding house');
        }

        $universities = University::all();

        return Inertia::render('Agent/BoardingHouseCreate', [
            'universities' => $universities->map(function ($uni) {
                return [
                    'id' => $uni->id,
                    'name' => $uni->name,
                    'latitude' => $uni->latitude,
                    'longitude' => $uni->longitude,
                ];
            }),
        ]);
    }

    public function store(Request $request)
    {
        if (!Auth::check()) {
            return redirect()->route('login')->with('error', 'Please login to add boarding house');
        }

        $validated = $request->validate([
            'name' => 'required|string|max:200',
            'university_id' => 'required|exists:universities,id',
            'price_per_month' => 'required|numeric|min:0',
            'rooms_available' => 'required|integer|min:1',
            'gender_preference' => 'required|in:male,female,any',
            'amenities' => 'nullable|array',
            'amenities.*' => 'string',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
            'description' => 'nullable|string|max:2000',
            'address' => 'nullable|string|max:500',
            'phone' => 'nullable|string|max:20',
            'whatsapp' => 'nullable|string|max:20',
            'lease_type' => 'nullable|in:monthly,semester,yearly,flexible',
            'deposit_amount' => 'nullable|numeric|min:0',
            'deposit_refundable' => 'nullable|boolean',
            'electricity_included' => 'nullable|boolean',
            'water_included' => 'nullable|boolean',
            'electricity_cap' => 'nullable|numeric|min:0',
            'house_rules' => 'nullable|array',
            'house_rules.*' => 'string',
            'curfew_time' => 'nullable|date_format:H:i',
            'visitors_allowed' => 'nullable|boolean',
            'pets_allowed' => 'nullable|boolean',
            'smoking_allowed' => 'nullable|boolean',
            'safety_features' => 'nullable|array',
            'safety_features.*' => 'string',
            'available_from' => 'nullable|date',
            'minimum_stay_months' => 'nullable|integer|min:1',
            'virtual_tour_url' => 'nullable|url|max:500',
            'video_url' => 'nullable|url|max:500',
            'images' => 'nullable|array|max:10',
            'images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        // Calculate walking distance from university
        $university = University::find($validated['university_id']);
        $walkingDistance = $this->calculateDistance(
            $university->latitude,
            $university->longitude,
            $validated['latitude'],
            $validated['longitude']
        );

        $boardingHouse = BoardingHouse::create([
            'owner_id' => Auth::id(),
            'university_id' => $validated['university_id'],
            'name' => $validated['name'],
            'price_per_month' => $validated['price_per_month'],
            'rooms_available' => $validated['rooms_available'],
            'gender_preference' => $validated['gender_preference'],
            'amenities' => $validated['amenities'] ?? [],
            'latitude' => $validated['latitude'],
            'longitude' => $validated['longitude'],
            'walking_distance_m' => $walkingDistance,
            'description' => $validated['description'] ?? '',
            'address' => $validated['address'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'whatsapp' => $validated['whatsapp'] ?? null,
            'lease_type' => $validated['lease_type'] ?? 'monthly',
            'deposit_amount' => $validated['deposit_amount'] ?? null,
            'deposit_refundable' => $validated['deposit_refundable'] ?? true,
            'electricity_included' => $validated['electricity_included'] ?? false,
            'water_included' => $validated['water_included'] ?? false,
            'electricity_cap' => $validated['electricity_cap'] ?? null,
            'house_rules' => $validated['house_rules'] ?? [],
            'curfew_time' => $validated['curfew_time'] ?? null,
            'visitors_allowed' => $validated['visitors_allowed'] ?? true,
            'pets_allowed' => $validated['pets_allowed'] ?? false,
            'smoking_allowed' => $validated['smoking_allowed'] ?? false,
            'safety_features' => $validated['safety_features'] ?? [],
            'available_from' => $validated['available_from'] ?? now(),
            'minimum_stay_months' => $validated['minimum_stay_months'] ?? 1,
            'virtual_tour_url' => $validated['virtual_tour_url'] ?? null,
            'video_url' => $validated['video_url'] ?? null,
            'status' => 'active',
        ]);

        // Handle image uploads
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $index => $image) {
                $path = $image->store('boarding_houses', 'public');
                
                $boardingHouse->images()->create([
                    'image_url' => $path,
                    'is_cover' => $index === 0, // First image is cover
                    'sort_order' => $index,
                ]);
            }
        }

        return redirect()->route('agent.dashboard')->with('success', 'Boarding house added successfully!');
    }

    public function edit($id)
    {
        $boardingHouse = BoardingHouse::with('university')->findOrFail($id);

        if ($boardingHouse->owner_id !== Auth::id() && !Auth::user()->isAdmin()) {
            abort(403, 'Unauthorized');
        }

        $universities = University::all();

        return Inertia::render('Agent/BoardingHouseEdit', [
            'boardingHouse' => [
                'id' => $boardingHouse->id,
                'name' => $boardingHouse->name,
                'university_id' => $boardingHouse->university_id,
                'price_per_month' => $boardingHouse->price_per_month,
                'rooms_available' => $boardingHouse->rooms_available,
                'gender_preference' => $boardingHouse->gender_preference,
                'amenities' => $boardingHouse->amenities,
                'latitude' => $boardingHouse->latitude,
                'longitude' => $boardingHouse->longitude,
                'description' => $boardingHouse->description,
            ],
            'universities' => $universities->map(function ($uni) {
                return [
                    'id' => $uni->id,
                    'name' => $uni->name,
                    'latitude' => $uni->latitude,
                    'longitude' => $uni->longitude,
                ];
            }),
        ]);
    }

    public function update(Request $request, $id)
    {
        $boardingHouse = BoardingHouse::findOrFail($id);

        if ($boardingHouse->owner_id !== Auth::id() && !Auth::user()->isAdmin()) {
            abort(403, 'Unauthorized');
        }

        $validated = $request->validate([
            'name' => 'sometimes|string|max:200',
            'university_id' => 'sometimes|exists:universities,id',
            'price_per_month' => 'sometimes|numeric|min:0',
            'rooms_available' => 'sometimes|integer|min:0',
            'gender_preference' => 'sometimes|in:male,female,any',
            'amenities' => 'nullable|array',
            'amenities.*' => 'string',
            'latitude' => 'sometimes|numeric',
            'longitude' => 'sometimes|numeric',
            'description' => 'nullable|string|max:2000',
            'address' => 'nullable|string|max:500',
            'phone' => 'nullable|string|max:20',
            'whatsapp' => 'nullable|string|max:20',
            'lease_type' => 'nullable|in:monthly,semester,yearly,flexible',
            'deposit_amount' => 'nullable|numeric|min:0',
            'deposit_refundable' => 'nullable|boolean',
            'electricity_included' => 'nullable|boolean',
            'water_included' => 'nullable|boolean',
            'electricity_cap' => 'nullable|numeric|min:0',
            'house_rules' => 'nullable|array',
            'house_rules.*' => 'string',
            'curfew_time' => 'nullable|date_format:H:i',
            'visitors_allowed' => 'nullable|boolean',
            'pets_allowed' => 'nullable|boolean',
            'smoking_allowed' => 'nullable|boolean',
            'safety_features' => 'nullable|array',
            'safety_features.*' => 'string',
            'available_from' => 'nullable|date',
            'minimum_stay_months' => 'nullable|integer|min:1',
            'virtual_tour_url' => 'nullable|url|max:500',
            'video_url' => 'nullable|url|max:500',
            'status' => 'sometimes|in:active,inactive,pending,suspended',
        ]);

        // Recalculate distance if coordinates or university changed
        if (isset($validated['latitude']) || isset($validated['longitude']) || isset($validated['university_id'])) {
            $universityId = $validated['university_id'] ?? $boardingHouse->university_id;
            $latitude = $validated['latitude'] ?? $boardingHouse->latitude;
            $longitude = $validated['longitude'] ?? $boardingHouse->longitude;

            $university = University::find($universityId);
            $validated['walking_distance_m'] = $this->calculateDistance(
                $university->latitude,
                $university->longitude,
                $latitude,
                $longitude
            );
        }

        $boardingHouse->update($validated);

        return back()->with('success', 'Boarding house updated successfully!');
    }

    public function destroy($id)
    {
        $boardingHouse = BoardingHouse::with('images')->findOrFail($id);

        if ($boardingHouse->owner_id !== Auth::id() && !Auth::user()->isAdmin()) {
            abort(403, 'Unauthorized');
        }

        // Delete all images from storage
        foreach ($boardingHouse->images as $image) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($image->image_url);
            $image->delete();
        }

        $boardingHouse->delete();

        return redirect()->route('agent.dashboard')->with('success', 'Boarding house deleted successfully!');
    }

    /**
     * Calculate distance between two coordinates using Haversine formula
     * Returns distance in meters
     */
    private function calculateDistance($lat1, $lon1, $lat2, $lon2)
    {
        $earthRadius = 6371000; // meters

        $dLat = deg2rad($lat2 - $lat1);
        $dLon = deg2rad($lon2 - $lon1);

        $a = sin($dLat / 2) * sin($dLat / 2) +
            cos(deg2rad($lat1)) * cos(deg2rad($lat2)) *
            sin($dLon / 2) * sin($dLon / 2);

        $c = 2 * atan2(sqrt($a), sqrt(1 - $a));

        return round($earthRadius * $c);
    }
}
