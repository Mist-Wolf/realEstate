<?php

namespace App\Http\Controllers;

use App\Models\Property;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PropertyController extends Controller
{
    public function index(Request $request)
    {
        $query = Property::with(['user', 'images']);

        // Search filter
        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('address', 'like', '%' . $request->search . '%');
            });
        }

        // Type filter
        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        // Price filters
        if ($request->filled('min_price')) {
            $query->where('price', '>=', $request->min_price);
        }
        if ($request->filled('max_price')) {
            $query->where('price', '<=', $request->max_price);
        }

        // Bedrooms filter
        if ($request->filled('bedrooms')) {
            $query->where('bedrooms', '>=', $request->bedrooms);
        }

        // Furnished filter
        if ($request->filled('furnished')) {
            $query->where('furnished', $request->furnished == '1');
        }

        $properties = $query->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($property) {
                return [
                    'id' => $property->id,
                    'title' => $property->title,
                    'description' => $property->description,
                    'type' => $property->type,
                    'bedrooms' => $property->bedrooms,
                    'bathrooms' => $property->bathrooms,
                    'price' => $property->price,
                    'address' => $property->address,
                    'furnished' => $property->furnished,
                    'status' => $property->status,
                    'created_at' => $property->created_at->format('Y-m-d H:i:s'),
                    'user' => [
                        'name' => $property->user->name,
                    ],
                    'images' => $property->images->map(function ($image) {
                        return [
                            'id' => $image->id,
                            'property_id' => $image->property_id,
                            'image_url' => asset('storage/' . $image->image_url),
                        ];
                    }),
                ];
            });

        return Inertia::render('Properties/Index', [
            'properties' => $properties,
            'filters' => $request->only(['search', 'type', 'min_price', 'max_price', 'bedrooms', 'furnished']),
        ]);
    }

    public function mapSearch(Request $request)
    {
        $query = Property::with(['user', 'images']);

        // Search filter
        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('address', 'like', '%' . $request->search . '%');
            });
        }

        // Type filter
        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        // Price filters
        if ($request->filled('min_price')) {
            $query->where('price', '>=', $request->min_price);
        }
        if ($request->filled('max_price')) {
            $query->where('price', '<=', $request->max_price);
        }

        // Bedrooms filter
        if ($request->filled('bedrooms')) {
            $query->where('bedrooms', '>=', $request->bedrooms);
        }

        // Furnished filter
        if ($request->filled('furnished')) {
            $query->where('furnished', $request->furnished == '1');
        }

        $properties = $query->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($property) {
                return [
                    'id' => $property->id,
                    'title' => $property->title,
                    'description' => $property->description,
                    'type' => $property->type,
                    'bedrooms' => $property->bedrooms,
                    'bathrooms' => $property->bathrooms,
                    'price' => $property->price,
                    'address' => $property->address,
                    'furnished' => $property->furnished,
                    'latitude' => $property->latitude,
                    'longitude' => $property->longitude,
                    'status' => $property->status,
                    'created_at' => $property->created_at->format('Y-m-d H:i:s'),
                    'user' => [
                        'name' => $property->user->name,
                    ],
                    'images' => $property->images->map(function ($image) {
                        return [
                            'id' => $image->id,
                            'property_id' => $image->property_id,
                            'image_url' => asset('storage/' . $image->image_url),
                        ];
                    }),
                ];
            });

        return Inertia::render('Properties/MapSearch', [
            'properties' => $properties,
            'filters' => $request->only(['search', 'type', 'min_price', 'max_price', 'bedrooms', 'furnished']),
        ]);
    }

    public function show($id)
    {
        $property = Property::with(['user', 'images'])->findOrFail($id);

        // Get recent properties for sidebar (same type, different property)
        $recentProperties = Property::with('images')
            ->where('type', $property->type)
            ->where('id', '!=', $property->id)
            ->where('status', 'available')
            ->orderBy('created_at', 'desc')
            ->limit(3)
            ->get()
            ->map(function ($p) {
                return [
                    'id' => $p->id,
                    'title' => $p->title,
                    'price' => $p->price,
                    'type' => $p->type,
                    'images' => $p->images->map(function ($img) {
                        return [
                            'id' => $img->id,
                            'image_url' => asset('storage/' . $img->image_url),
                        ];
                    }),
                ];
            });

        return Inertia::render('Properties/Detail', [
            'property' => [
                'id' => $property->id,
                'user_id' => $property->user_id,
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
                'created_at' => $property->created_at->format('Y-m-d H:i:s'),
                'updated_at' => $property->updated_at->format('Y-m-d H:i:s'),
                'user' => [
                    'id' => $property->user->id,
                    'name' => $property->user->name,
                    'email' => $property->user->email,
                    'role' => $property->user->role,
                ],
                'images' => $property->images->map(function ($image) {
                    return [
                        'id' => $image->id,
                        'property_id' => $image->property_id,
                        'image_url' => asset('storage/' . $image->image_url),
                    ];
                }),
            ],
            'recentProperties' => $recentProperties,
        ]);
    }

    public function create()
    {
        if (!Auth::check()) {
            return redirect()->route('login')->with('error', 'Please login to submit property');
        }

        return Inertia::render('Properties/Submit');
    }

    public function store(Request $request)
    {
        if (!Auth::check()) {
            return redirect()->route('login')->with('error', 'Please login to submit property');
        }

        $validated = $request->validate([
            'title' => 'required|string|max:200',
            'description' => 'required|string',
            'type' => 'required|in:rent,sale',
            'bedrooms' => 'required|integer|min:0|max:10',
            'bathrooms' => 'required|integer|min:0|max:10',
            'price' => 'required|numeric|min:0',
            'address' => 'required|string|max:500',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'furnished' => 'required|boolean',
            'status' => 'required|in:available,sold,rented',
            'location' => 'nullable|string|max:200',
            'images' => 'required|array|min:1|max:5',
            'images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        // Create property
        $property = Property::create([
            'user_id' => Auth::id(),
            'title' => $validated['title'],
            'description' => $validated['description'],
            'type' => $validated['type'],
            'bedrooms' => $validated['bedrooms'],
            'bathrooms' => $validated['bathrooms'],
            'price' => $validated['price'],
            'address' => $validated['address'],
            'location' => $validated['location'] ?? null,
            'latitude' => $validated['latitude'] ?? null,
            'longitude' => $validated['longitude'] ?? null,
            'furnished' => $validated['furnished'],
            'status' => $validated['status'],
        ]);

        // Handle image uploads
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $imageName = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
                $path = $image->storeAs('property_images', $imageName, 'public');
                
                $property->images()->create([
                    'image_url' => $path,
                ]);
            }
        }

        return redirect()->route('properties.index')->with('success', 'Property submitted successfully!');
    }

    public function userProperties()
    {
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        $properties = Property::with('images')
            ->where('user_id', Auth::id())
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($property) {
                return [
                    'id' => $property->id,
                    'title' => $property->title,
                    'description' => $property->description,
                    'type' => $property->type,
                    'price' => $property->price,
                    'bedrooms' => $property->bedrooms,
                    'bathrooms' => $property->bathrooms,
                    'furnished' => $property->furnished,
                    'address' => $property->address,
                    'location' => $property->location,
                    'status' => $property->status,
                    'created_at' => $property->created_at->format('Y-m-d'),
                    'images' => $property->images->map(function ($image) {
                        return [
                            'id' => $image->id,
                            'image_url' => asset('storage/' . $image->image_url),
                        ];
                    }),
                ];
            });

        return Inertia::render('Properties/MyProperties', [
            'properties' => $properties
        ]);
    }

    public function update(Request $request, $id)
    {
        $property = Property::findOrFail($id);

        if ($property->user_id !== Auth::id() && !Auth::user()->isAdmin()) {
            abort(403, 'Unauthorized');
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:200',
            'description' => 'sometimes|string',
            'type' => 'sometimes|in:rent,sale',
            'bedrooms' => 'sometimes|integer|min:0|max:10',
            'bathrooms' => 'sometimes|integer|min:0|max:10',
            'price' => 'sometimes|numeric|min:0',
            'furnished' => 'sometimes|boolean',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'address' => 'sometimes|string|max:255',
            'location' => 'sometimes|string|max:200',
            'status' => 'sometimes|in:available,sold,rented',
        ]);

        $property->update($validated);

        return back()->with('success', 'Property updated successfully!');
    }

    public function destroy($id)
    {
        $property = Property::with('images')->findOrFail($id);

        if ($property->user_id !== Auth::id() && !Auth::user()->isAdmin()) {
            abort(403, 'Unauthorized');
        }

        // Delete images from storage
        foreach ($property->images as $image) {
            Storage::disk('public')->delete($image->image_url);
            $image->delete();
        }

        $property->delete();

        return redirect()->route('properties.index')->with('success', 'Property deleted successfully!');
    }
}
