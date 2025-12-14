<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\BoardingHouse;
use App\Models\BoardingHouseRoom;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        if (!Auth::check()) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $validated = $request->validate([
            'boarding_house_id' => 'required|exists:boarding_houses,id',
            'room_id' => 'nullable|exists:boarding_house_rooms,id',
            'check_in_date' => 'required|date|after:today',
            'check_out_date' => 'required|date|after:check_in_date',
            'special_requests' => 'nullable|string|max:1000',
        ]);

        $boardingHouse = BoardingHouse::findOrFail($validated['boarding_house_id']);
        $room = isset($validated['room_id']) ? BoardingHouseRoom::findOrFail($validated['room_id']) : null;

        // Calculate duration and amounts
        $checkIn = new \DateTime($validated['check_in_date']);
        $checkOut = new \DateTime($validated['check_out_date']);
        $interval = $checkIn->diff($checkOut);
        $durationMonths = max(1, ceil($interval->days / 30));

        $monthlyRent = $room ? $room->price_per_month : $boardingHouse->price_per_month;
        $totalAmount = $monthlyRent * $durationMonths;

        $booking = Booking::create([
            'user_id' => Auth::id(),
            'boarding_house_id' => $validated['boarding_house_id'],
            'room_id' => $validated['room_id'],
            'check_in_date' => $validated['check_in_date'],
            'check_out_date' => $validated['check_out_date'],
            'duration_type' => 'custom',
            'duration_months' => $durationMonths,
            'monthly_rent' => $monthlyRent,
            'total_amount' => $totalAmount,
            'status' => 'pending',
            'special_requests' => $validated['special_requests'],
        ]);

        // Increment inquiries count
        $boardingHouse->incrementInquiries();

        // Notify owner
        Notification::createBookingNotification(
            $boardingHouse->owner_id,
            'booking_request',
            'New Booking Request',
            Auth::user()->name . " has requested to book {$boardingHouse->name}",
            $booking->id,
            route('bookings.show', $booking->id)
        );

        return response()->json([
            'success' => true,
            'booking_id' => $booking->id,
        ]);
    }

    public function show($id)
    {
        $booking = Booking::with([
            'boardingHouse.university',
            'boardingHouse.owner',
            'boardingHouse.images',
            'room.images',
            'user'
        ])->findOrFail($id);

        // Check authorization
        if ($booking->user_id !== Auth::id() && $booking->boardingHouse->owner_id !== Auth::id()) {
            abort(403);
        }

        return Inertia::render('Bookings/Show', [
            'booking' => [
                'id' => $booking->id,
                'check_in_date' => $booking->check_in_date,
                'check_out_date' => $booking->check_out_date,
                'total_amount' => $booking->total_amount,
                'monthly_rent' => $booking->monthly_rent,
                'duration_months' => $booking->duration_months,
                'status' => $booking->status,
                'special_requests' => $booking->special_requests,
                'created_at' => $booking->created_at->toISOString(),
                'boarding_house' => [
                    'id' => $booking->boardingHouse->id,
                    'name' => $booking->boardingHouse->name,
                    'price_per_month' => $booking->boardingHouse->price_per_month,
                    'amenities' => $booking->boardingHouse->amenities ?? [],
                    'walking_distance_m' => $booking->boardingHouse->walking_distance_m,
                    'contact_phone' => $booking->boardingHouse->contact_phone,
                    'contact_whatsapp' => $booking->boardingHouse->contact_whatsapp,
                    'house_rules' => $booking->boardingHouse->house_rules,
                    'images' => $booking->boardingHouse->images->map(fn($img) => [
                        'id' => $img->id,
                        'image_url' => $img->image_url,
                        'caption' => $img->caption,
                    ])->toArray(),
                    'university' => [
                        'id' => $booking->boardingHouse->university->id,
                        'name' => $booking->boardingHouse->university->name,
                    ],
                    'owner' => [
                        'id' => $booking->boardingHouse->owner->id,
                        'name' => $booking->boardingHouse->owner->name,
                        'email' => $booking->boardingHouse->owner->email,
                    ],
                ],
                'room' => $booking->room ? [
                    'id' => $booking->room->id,
                    'room_type' => $booking->room->room_type,
                    'price_per_month' => $booking->room->price_per_month,
                    'beds_available' => $booking->room->beds_available,
                    'total_beds' => $booking->room->total_beds,
                    'amenities' => $booking->room->amenities ?? [],
                    'description' => $booking->room->description,
                ] : null,
            ],
        ]);
    }

    public function index()
    {
        $bookings = Booking::with([
            'boardingHouse.university',
            'boardingHouse.images',
            'room'
        ])
            ->where('user_id', Auth::id())
            ->latest()
            ->get()
            ->map(function($booking) {
                $coverImage = $booking->boardingHouse->images->where('is_cover', true)->first()
                    ?? $booking->boardingHouse->images->first();

                return [
                    'id' => $booking->id,
                    'check_in_date' => $booking->check_in_date,
                    'check_out_date' => $booking->check_out_date,
                    'total_amount' => $booking->total_amount,
                    'status' => $booking->status,
                    'special_requests' => $booking->special_requests,
                    'created_at' => $booking->created_at->toISOString(),
                    'boarding_house' => [
                        'id' => $booking->boardingHouse->id,
                        'name' => $booking->boardingHouse->name,
                        'cover_image' => $coverImage ? $coverImage->image_url : null,
                        'university' => [
                            'name' => $booking->boardingHouse->university->name,
                        ],
                    ],
                    'room' => $booking->room ? [
                        'id' => $booking->room->id,
                        'room_type' => $booking->room->room_type,
                        'price_per_month' => $booking->room->price_per_month,
                    ] : null,
                ];
            });

        return Inertia::render('Bookings/Index', [
            'bookings' => $bookings,
        ]);
    }

    public function cancel(Request $request, $id)
    {
        $booking = Booking::findOrFail($id);

        if ($booking->user_id !== Auth::id()) {
            abort(403);
        }

        if (!$booking->canBeCancelled()) {
            return back()->with('error', 'This booking cannot be cancelled');
        }

        $booking->cancel($request->cancellation_reason);

        // Notify owner
        Notification::createBookingNotification(
            $booking->boardingHouse->owner_id,
            'booking_cancelled',
            'Booking Cancelled',
            "Booking for {$booking->boardingHouse->name} was cancelled by the customer",
            $booking->id
        );

        return redirect()->route('bookings.index')
            ->with('success', 'Booking cancelled successfully');
    }

    // Agent/Owner booking management
    public function agentBookings()
    {
        $ownedBoardingHouses = BoardingHouse::where('owner_id', Auth::id())->pluck('id');

        $bookings = Booking::with([
            'boardingHouse.university',
            'boardingHouse.images',
            'room',
            'user'
        ])
            ->whereIn('boarding_house_id', $ownedBoardingHouses)
            ->latest()
            ->get()
            ->map(function($booking) {
                $coverImage = $booking->boardingHouse->images->where('is_cover', true)->first()
                    ?? $booking->boardingHouse->images->first();

                return [
                    'id' => $booking->id,
                    'check_in_date' => $booking->check_in_date,
                    'check_out_date' => $booking->check_out_date,
                    'total_amount' => $booking->total_amount,
                    'monthly_rent' => $booking->monthly_rent,
                    'duration_months' => $booking->duration_months,
                    'status' => $booking->status,
                    'special_requests' => $booking->special_requests,
                    'created_at' => $booking->created_at->toISOString(),
                    'boarding_house' => [
                        'id' => $booking->boardingHouse->id,
                        'name' => $booking->boardingHouse->name,
                        'cover_image' => $coverImage ? $coverImage->image_url : null,
                        'university' => [
                            'name' => $booking->boardingHouse->university->name,
                        ],
                    ],
                    'room' => $booking->room ? [
                        'id' => $booking->room->id,
                        'room_type' => $booking->room->room_type,
                        'price_per_month' => $booking->room->price_per_month,
                    ] : null,
                    'user' => [
                        'id' => $booking->user->id,
                        'name' => $booking->user->name,
                        'email' => $booking->user->email,
                    ],
                ];
            });

        return Inertia::render('Agent/Bookings/Index', [
            'bookings' => $bookings,
        ]);
    }

    // Owner actions
    public function confirm($id)
    {
        $booking = Booking::findOrFail($id);

        if ($booking->boardingHouse->owner_id !== Auth::id()) {
            abort(403);
        }

        $booking->confirm();

        // Notify user
        Notification::createBookingNotification(
            $booking->user_id,
            'booking_confirmed',
            'Booking Confirmed!',
            "Your booking for {$booking->boardingHouse->name} has been confirmed",
            $booking->id,
            route('bookings.show', $booking->id)
        );

        return back()->with('success', 'Booking confirmed');
    }

    public function reject(Request $request, $id)
    {
        $booking = Booking::findOrFail($id);

        if ($booking->boardingHouse->owner_id !== Auth::id()) {
            abort(403);
        }

        $booking->reject($request->reason);

        // Notify user
        Notification::createBookingNotification(
            $booking->user_id,
            'booking_rejected',
            'Booking Not Available',
            "Your booking request for {$booking->boardingHouse->name} could not be accommodated",
            $booking->id,
            route('bookings.show', $booking->id)
        );

        return back()->with('success', 'Booking rejected');
    }

    private function formatBooking($booking)
    {
        return [
            'id' => $booking->id,
            'check_in_date' => $booking->check_in_date->format('Y-m-d'),
            'duration_type' => $booking->duration_type,
            'duration_months' => $booking->duration_months,
            'monthly_rent' => $booking->monthly_rent,
            'deposit_amount' => $booking->deposit_amount,
            'total_amount' => $booking->total_amount,
            'status' => $booking->status,
            'special_requests' => $booking->special_requests,
            'owner_notes' => $booking->owner_notes,
            'created_at' => $booking->created_at->format('Y-m-d H:i'),
            'boarding_house' => [
                'id' => $booking->boardingHouse->id,
                'name' => $booking->boardingHouse->name,
                'address' => $booking->boardingHouse->address,
            ],
            'room' => $booking->room ? [
                'id' => $booking->room->id,
                'name' => $booking->room->name,
                'type' => $booking->room->type,
            ] : null,
            'user' => [
                'id' => $booking->user->id,
                'name' => $booking->user->name,
                'email' => $booking->user->email,
            ],
        ];
    }
}
