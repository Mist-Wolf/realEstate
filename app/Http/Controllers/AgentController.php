<?php

namespace App\Http\Controllers;

use App\Models\Property;
use App\Models\BoardingHouse;
use App\Models\PropertyImage;
use App\Models\University;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class AgentController extends Controller
{
    public function __construct()
    {
        $this->middleware(function ($request, $next) {
            if (!Auth::check()) {
                return redirect()->route('login')->with('error', 'Please login to access agent dashboard');
            }

            if (!Auth::user()->isAgent() && !Auth::user()->isAdmin()) {
                abort(403, 'Only agents can access this area');
            }

            return $next($request);
        });
    }

    public function dashboard()
    {
        $userId = Auth::id();

        // Get agent's properties
        $properties = Property::with('images')
            ->where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($property) {
                return [
                    'id' => $property->id,
                    'title' => $property->title,
                    'type' => $property->type,
                    'price' => $property->price,
                    'bedrooms' => $property->bedrooms,
                    'bathrooms' => $property->bathrooms,
                    'furnished' => $property->furnished,
                    'status' => $property->status,
                    'address' => $property->address,
                    'created_at' => $property->created_at->format('Y-m-d'),
                    'images' => $property->images->map(function ($image) {
                        return [
                            'id' => $image->id,
                            'image_url' => asset('storage/' . $image->image_url),
                        ];
                    }),
                ];
            });

        // Get agent's boarding houses
        $boardingHouses = BoardingHouse::with('university')
            ->where('owner_id', $userId)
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
                    'created_at' => $house->created_at->format('Y-m-d'),
                    'university' => [
                        'id' => $house->university->id,
                        'name' => $house->university->name,
                    ],
                ];
            });

        // Calculate stats
        $stats = [
            'total_properties' => $properties->count(),
            'total_boarding_houses' => $boardingHouses->count(),
            'total_views' => 0, // TODO: Implement view tracking
            'total_revenue' => $properties->sum('price') + $boardingHouses->sum('price_per_month'),
        ];

        // Get universities for boarding house creation
        $universities = University::all()->map(function ($uni) {
            return [
                'id' => $uni->id,
                'name' => $uni->name,
                'latitude' => $uni->latitude,
                'longitude' => $uni->longitude,
            ];
        });

        return Inertia::render('Agent/Dashboard', [
            'properties' => $properties,
            'boardingHouses' => $boardingHouses,
            'stats' => $stats,
            'universities' => $universities,
        ]);
    }

    public function propertyCreate()
    {
        return Inertia::render('Agent/PropertyCreate');
    }

    public function propertyStore(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:200',
            'description' => 'required|string',
            'type' => 'required|in:rent,sale',
            'price' => 'required|numeric|min:0',
            'bedrooms' => 'required|integer|min:0',
            'bathrooms' => 'required|integer|min:0',
            'furnished' => 'boolean',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'address' => 'required|string|max:255',
            'location' => 'required|string|max:200',
            'images' => 'nullable|array|max:5',
            'images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120', // 5MB max per image
        ]);

        // Create the property
        $property = Property::create([
            'user_id' => Auth::id(),
            'title' => $validated['title'],
            'description' => $validated['description'],
            'type' => $validated['type'],
            'price' => $validated['price'],
            'bedrooms' => $validated['bedrooms'],
            'bathrooms' => $validated['bathrooms'],
            'furnished' => $validated['furnished'] ?? false,
            'latitude' => $validated['latitude'],
            'longitude' => $validated['longitude'],
            'address' => $validated['address'],
            'location' => $validated['location'],
            'status' => 'available',
        ]);

        // Handle image uploads
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $path = $image->store('properties', 'public');
                
                PropertyImage::create([
                    'property_id' => $property->id,
                    'image_url' => $path,
                ]);
            }
        }

        return redirect()->route('agent.dashboard')->with('success', 'Property added successfully!');
    }

    public function propertyEdit($id)
    {
        $property = Property::with('images')->findOrFail($id);

        if ($property->user_id !== Auth::id() && !Auth::user()->isAdmin()) {
            abort(403, 'Unauthorized');
        }

        return Inertia::render('Agent/PropertyEdit', [
            'property' => [
                'id' => $property->id,
                'title' => $property->title,
                'description' => $property->description,
                'type' => $property->type,
                'price' => $property->price,
                'bedrooms' => $property->bedrooms,
                'bathrooms' => $property->bathrooms,
                'furnished' => $property->furnished,
                'latitude' => $property->latitude,
                'longitude' => $property->longitude,
                'address' => $property->address,
                'status' => $property->status,
                'images' => $property->images->map(function ($image) {
                    return [
                        'id' => $image->id,
                        'image_url' => asset('storage/' . $image->image_url),
                    ];
                }),
            ],
        ]);
    }

    public function propertyUpdate(Request $request, $id)
    {
        $property = Property::findOrFail($id);

        if ($property->user_id !== Auth::id() && !Auth::user()->isAdmin()) {
            abort(403, 'Unauthorized');
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:200',
            'description' => 'sometimes|string',
            'type' => 'sometimes|in:rent,sale',
            'price' => 'sometimes|numeric|min:0',
            'bedrooms' => 'sometimes|integer|min:0',
            'bathrooms' => 'sometimes|integer|min:0',
            'furnished' => 'sometimes|boolean',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'address' => 'sometimes|string|max:255',
            'status' => 'sometimes|in:available,sold,rented',
        ]);

        $property->update($validated);

        return back()->with('success', 'Property updated successfully!');
    }

    public function propertyDestroy($id)
    {
        $property = Property::with('images')->findOrFail($id);

        if ($property->user_id !== Auth::id() && !Auth::user()->isAdmin()) {
            abort(403, 'Unauthorized');
        }

        // Delete all property images from storage
        foreach ($property->images as $image) {
            Storage::disk('public')->delete($image->image_url);
            $image->delete();
        }

        $property->delete();

        return redirect()->route('agent.dashboard')->with('success', 'Property deleted successfully!');
    }
}
