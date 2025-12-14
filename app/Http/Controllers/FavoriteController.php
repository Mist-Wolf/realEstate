<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use App\Models\Comparison;
use App\Models\RecentView;
use App\Models\BoardingHouse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class FavoriteController extends Controller
{
    public function index()
    {
        $favorites = Favorite::where('user_id', Auth::id())
            ->with('boardingHouse')
            ->latest()
            ->get()
            ->map(function ($favorite) {
                return [
                    'id' => $favorite->id,
                    'notes' => $favorite->notes,
                    'added_at' => $favorite->created_at->format('Y-m-d'),
                    'boarding_house' => $this->formatBoardingHouse($favorite->boardingHouse),
                ];
            });

        return inertia('Favorites/Index', [
            'favorites' => $favorites,
        ]);
    }

    public function toggle(Request $request)
    {
        $validated = $request->validate([
            'boarding_house_id' => 'required|exists:boarding_houses,id',
        ]);

        $favorite = Favorite::where('user_id', Auth::id())
            ->where('boarding_house_id', $validated['boarding_house_id'])
            ->first();

        if ($favorite) {
            $favorite->delete();
            return response()->json(['favorited' => false]);
        } else {
            Favorite::create([
                'user_id' => Auth::id(),
                'boarding_house_id' => $validated['boarding_house_id'],
            ]);
            return response()->json(['favorited' => true]);
        }
    }

    public function addToComparison(Request $request)
    {
        $validated = $request->validate([
            'boarding_house_id' => 'required|exists:boarding_houses,id',
        ]);

        Comparison::addToComparison(Auth::id(), $validated['boarding_house_id']);

        return response()->json(['success' => true]);
    }

    public function removeFromComparison(Request $request)
    {
        $validated = $request->validate([
            'boarding_house_id' => 'required|exists:boarding_houses,id',
        ]);

        Comparison::removeFromComparison(Auth::id(), $validated['boarding_house_id']);

        return response()->json(['success' => true]);
    }

    public function getComparison()
    {
        $comparisons = Comparison::where('user_id', Auth::id())
            ->with('boardingHouse.images', 'boardingHouse.university', 'boardingHouse.reviews')
            ->get()
            ->map(function ($comparison) {
                return $this->formatBoardingHouse($comparison->boardingHouse);
            });

        return inertia('Comparison/Index', [
            'boardingHouses' => $comparisons,
        ]);
    }

    public function clearComparison()
    {
        Comparison::clearComparison(Auth::id());
        return redirect()->route('boarding-houses.index');
    }

    private function formatBoardingHouse($boardingHouse)
    {
        return [
            'id' => $boardingHouse->id,
            'name' => $boardingHouse->name,
            'price_per_month' => $boardingHouse->price_per_month,
            'rooms_available' => $boardingHouse->rooms_available,
            'gender_preference' => $boardingHouse->gender_preference,
            'amenities' => $boardingHouse->amenities,
            'walking_distance_m' => $boardingHouse->walking_distance_m,
            'average_rating' => round($boardingHouse->average_rating, 1),
            'review_count' => $boardingHouse->review_count,
            'cover_image' => $boardingHouse->coverImage?->image_url,
            'university' => [
                'id' => $boardingHouse->university->id,
                'name' => $boardingHouse->university->name,
            ],
        ];
    }
}
