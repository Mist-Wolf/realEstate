<?php

namespace App\Http\Controllers;

use App\Models\Property;
use App\Models\BoardingHouse;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        // Get featured properties (limit to 4)
        $featuredProperties = Property::with(['user', 'images'])
            ->where('status', 'available')
            ->orderBy('created_at', 'desc')
            ->limit(4)
            ->get()
            ->map(function ($property) {
                return [
                    'id' => $property->id,
                    'title' => $property->title,
                    'bedrooms' => $property->bedrooms,
                    'bathrooms' => $property->bathrooms,
                    'price' => $property->price,
                    'address' => $property->address,
                    'type' => $property->type,
                    'furnished' => $property->furnished,
                    'status' => $property->status,
                    'created_at' => $property->created_at->format('Y-m-d'),
                    'user' => [
                        'name' => $property->user->name,
                    ],
                    'images' => $property->images->map(function ($image) {
                        return [
                            'id' => $image->id,
                            'image_url' => asset('storage/' . $image->image_url),
                        ];
                    }),
                ];
            });

        // Get featured boarding houses (limit to 3)
        $featuredBoardingHouses = BoardingHouse::with(['owner', 'university'])
            ->orderBy('created_at', 'desc')
            ->limit(3)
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
                    'owner' => [
                        'name' => $house->owner->name,
                    ],
                    'university' => [
                        'id' => $house->university->id,
                        'name' => $house->university->name,
                    ],
                ];
            });

        $stats = [
            'total_properties' => Property::count(),
            'available_properties' => Property::where('status', 'available')->count(),
            'total_agents' => User::where('role', 'agent')->count(),
            'total_users' => User::count(),
            'total_boarding_houses' => BoardingHouse::count(),
        ];

        return Inertia::render('Home', [
            'featuredProperties' => $featuredProperties,
            'featuredBoardingHouses' => $featuredBoardingHouses,
            'stats' => $stats,
        ]);
    }

    public function about()
    {
        return Inertia::render('About');
    }

    public function contact()
    {
        return Inertia::render('Contact');
    }

    public function contactStore(Request $request)
    {
        $validated = $request->validate([
            'c_name' => 'required|string|max:100',
            'c_email' => 'required|email|max:100',
            'c_phone' => 'required|string|max:20',
            'c_subject' => 'required|string|max:100',
            'c_message' => 'required|string|max:250',
        ]);

        \App\Models\Contact::create($validated);

        return back()->with('success', 'Message sent successfully!');
    }
}
