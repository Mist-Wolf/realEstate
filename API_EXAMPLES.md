# API Examples for Boarding House Module

## Creating a Booking

### From Frontend (React/Inertia)
```typescript
import { useForm } from '@inertiajs/react';

const { data, setData, post, processing } = useForm({
    boarding_house_id: 123,
    room_id: 45, // optional
    check_in_date: '2025-01-15',
    duration_type: 'semester',
    duration_months: 4,
    special_requests: 'Prefer ground floor room'
});

const handleSubmit = (e) => {
    e.preventDefault();
    post('/bookings', {
        onSuccess: () => {
            // Redirect to booking details
        }
    });
};
```

### Expected Response
Redirects to booking details page with booking ID

## Submitting a Review

```typescript
const { data, setData, post } = useForm({
    boarding_house_id: 123,
    overall_rating: 5,
    cleanliness_rating: 5,
    safety_rating: 4,
    value_rating: 5,
    location_rating: 5,
    landlord_rating: 5,
    title: 'Excellent accommodation!',
    content: 'Very clean and well-maintained. Landlord is responsive and helpful.',
    pros: ['Clean', 'Safe', 'Good location', 'Responsive landlord'],
    cons: ['WiFi could be faster'],
    is_anonymous: false
});

post('/reviews');
```

## Sending a Message

```typescript
// Start a new conversation
const { post } = useForm({
    boarding_house_id: 123,
    message: 'Hi, I would like to know if you have rooms available for January?'
});

post('/conversations');

// Send message in existing conversation
const { post } = useForm({
    message: 'Thank you for the information!'
});

post('/conversations/456/messages');
```

## Toggle Favorite

```typescript
import axios from 'axios';

const toggleFavorite = async (boardingHouseId: number) => {
    try {
        const response = await axios.post('/favorites/toggle', {
            boarding_house_id: boardingHouseId
        });
        
        // response.data.favorited will be true or false
        if (response.data.favorited) {
            console.log('Added to favorites');
        } else {
            console.log('Removed from favorites');
        }
    } catch (error) {
        console.error('Error toggling favorite:', error);
    }
};
```

## Add to Comparison

```typescript
import axios from 'axios';

const addToComparison = async (boardingHouseId: number) => {
    try {
        await axios.post('/comparison/add', {
            boarding_house_id: boardingHouseId
        });
        console.log('Added to comparison');
    } catch (error) {
        console.error('Error adding to comparison:', error);
    }
};

// Remove from comparison
const removeFromComparison = async (boardingHouseId: number) => {
    await axios.post('/comparison/remove', {
        boarding_house_id: boardingHouseId
    });
};

// Clear all comparisons
const clearComparison = async () => {
    await axios.post('/comparison/clear');
};
```

## Advanced Filtering

```typescript
import { router } from '@inertiajs/react';

const applyFilters = () => {
    router.get('/boarding-houses', {
        university_id: selectedUniversity,
        max_distance: 5000, // in meters
        max_price: 2000,
        gender: 'any', // 'male', 'female', or 'any'
        amenities: ['wifi', 'parking', 'ac'], // array of amenity codes
        room_type: 'single', // 'single', 'double', 'shared', 'self_contained', 'studio'
        verified_only: true, // only verified landlords
        sort_by: 'rating', // 'price_asc', 'price_desc', 'rating', 'distance', 'popularity', 'newest'
        available_from: '2025-01-01'
    }, {
        preserveState: true,
        preserveScroll: true
    });
};
```

## Owner Actions - Confirm Booking

```typescript
const confirmBooking = (bookingId: number) => {
    router.post(`/bookings/${bookingId}/confirm`, {}, {
        onSuccess: () => {
            alert('Booking confirmed! The student has been notified.');
        }
    });
};

const rejectBooking = (bookingId: number, reason: string) => {
    router.post(`/bookings/${bookingId}/reject`, {
        reason: reason
    }, {
        onSuccess: () => {
            alert('Booking rejected. The student has been notified.');
        }
    });
};
```

## Respond to Review (Owner)

```typescript
const respondToReview = (reviewId: number, response: string) => {
    router.post(`/reviews/${reviewId}/response`, {
        response: response
    }, {
        onSuccess: () => {
            alert('Response submitted');
        }
    });
};
```

## Mark Review as Helpful

```typescript
const markHelpful = (reviewId: number) => {
    router.post(`/reviews/${reviewId}/helpful`, {}, {
        onSuccess: () => {
            // Update UI
        }
    });
};

const markNotHelpful = (reviewId: number) => {
    router.post(`/reviews/${reviewId}/not-helpful`);
};
```

## Track Page View (Optional)

```typescript
import axios from 'axios';

useEffect(() => {
    // Record view when user opens boarding house detail page
    if (auth.user) {
        axios.post('/boarding-houses/record-view', {
            boarding_house_id: boardingHouse.id
        });
    }
}, [boardingHouse.id]);
```

## Example Component Structure

### Booking Form Component
```typescript
import { useForm } from '@inertiajs/react';
import { useState } from 'react';

interface BookingFormProps {
    boardingHouse: {
        id: number;
        name: string;
        price_per_month: number;
        deposit_amount: number;
    };
    rooms?: Room[];
}

export default function BookingForm({ boardingHouse, rooms }: BookingFormProps) {
    const { data, setData, post, processing, errors } = useForm({
        boarding_house_id: boardingHouse.id,
        room_id: '',
        check_in_date: '',
        duration_type: 'monthly',
        duration_months: 1,
        special_requests: ''
    });

    const calculateTotal = () => {
        const roomPrice = rooms?.find(r => r.id === data.room_id)?.price_per_month 
            || boardingHouse.price_per_month;
        const rent = roomPrice * data.duration_months;
        const deposit = boardingHouse.deposit_amount || 0;
        return rent + deposit;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/bookings');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Room selection if available */}
            {rooms && rooms.length > 0 && (
                <div>
                    <label>Select Room</label>
                    <select
                        value={data.room_id}
                        onChange={e => setData('room_id', e.target.value)}
                    >
                        <option value="">Choose a room</option>
                        {rooms.map(room => (
                            <option key={room.id} value={room.id}>
                                {room.name} - K{room.price_per_month}/month
                            </option>
                        ))}
                    </select>
                </div>
            )}

            <div>
                <label>Check-in Date</label>
                <input
                    type="date"
                    value={data.check_in_date}
                    onChange={e => setData('check_in_date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                />
            </div>

            <div>
                <label>Duration Type</label>
                <select
                    value={data.duration_type}
                    onChange={e => setData('duration_type', e.target.value)}
                >
                    <option value="monthly">Monthly</option>
                    <option value="semester">Semester (4 months)</option>
                    <option value="yearly">Yearly (12 months)</option>
                    <option value="custom">Custom</option>
                </select>
            </div>

            {data.duration_type === 'custom' && (
                <div>
                    <label>Number of Months</label>
                    <input
                        type="number"
                        value={data.duration_months}
                        onChange={e => setData('duration_months', parseInt(e.target.value))}
                        min="1"
                    />
                </div>
            )}

            <div>
                <label>Special Requests (Optional)</label>
                <textarea
                    value={data.special_requests}
                    onChange={e => setData('special_requests', e.target.value)}
                    placeholder="Any specific requirements or questions?"
                />
            </div>

            {/* Total Cost Summary */}
            <div className="bg-gray-100 p-4 rounded">
                <h3>Cost Breakdown</h3>
                <div className="flex justify-between">
                    <span>Rent ({data.duration_months} months):</span>
                    <span>K{(calculateTotal() - boardingHouse.deposit_amount).toFixed(2)}</span>
                </div>
                {boardingHouse.deposit_amount > 0 && (
                    <div className="flex justify-between">
                        <span>Deposit:</span>
                        <span>K{boardingHouse.deposit_amount.toFixed(2)}</span>
                    </div>
                )}
                <div className="flex justify-between font-bold border-t pt-2 mt-2">
                    <span>Total:</span>
                    <span>K{calculateTotal().toFixed(2)}</span>
                </div>
            </div>

            <button
                type="submit"
                disabled={processing}
                className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
            >
                {processing ? 'Submitting...' : 'Request Booking'}
            </button>
        </form>
    );
}
```

### Review Form Component
```typescript
interface ReviewFormProps {
    boardingHouseId: number;
    bookingId?: number;
}

export default function ReviewForm({ boardingHouseId, bookingId }: ReviewFormProps) {
    const { data, setData, post, processing } = useForm({
        boarding_house_id: boardingHouseId,
        booking_id: bookingId,
        overall_rating: 0,
        cleanliness_rating: 0,
        safety_rating: 0,
        value_rating: 0,
        location_rating: 0,
        landlord_rating: 0,
        title: '',
        content: '',
        pros: [] as string[],
        cons: [] as string[],
        is_anonymous: false
    });

    const StarRating = ({ value, onChange, label }: any) => (
        <div className="flex items-center gap-2">
            <span className="w-24">{label}</span>
            {[1, 2, 3, 4, 5].map(star => (
                <button
                    key={star}
                    type="button"
                    onClick={() => onChange(star)}
                    className={`text-2xl ${star <= value ? 'text-yellow-400' : 'text-gray-300'}`}
                >
                    ★
                </button>
            ))}
        </div>
    );

    return (
        <form onSubmit={(e) => { e.preventDefault(); post('/reviews'); }}>
            <div className="space-y-4">
                <StarRating
                    value={data.overall_rating}
                    onChange={(v: number) => setData('overall_rating', v)}
                    label="Overall"
                />
                <StarRating
                    value={data.cleanliness_rating}
                    onChange={(v: number) => setData('cleanliness_rating', v)}
                    label="Cleanliness"
                />
                <StarRating
                    value={data.safety_rating}
                    onChange={(v: number) => setData('safety_rating', v)}
                    label="Safety"
                />
                {/* ... more ratings */}

                <div>
                    <label>Review Title</label>
                    <input
                        type="text"
                        value={data.title}
                        onChange={e => setData('title', e.target.value)}
                        placeholder="Sum up your experience"
                    />
                </div>

                <div>
                    <label>Your Review</label>
                    <textarea
                        value={data.content}
                        onChange={e => setData('content', e.target.value)}
                        required
                        rows={5}
                    />
                </div>

                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={data.is_anonymous}
                        onChange={e => setData('is_anonymous', e.target.checked)}
                    />
                    Post anonymously
                </label>

                <button type="submit" disabled={processing}>
                    Submit Review
                </button>
            </div>
        </form>
    );
}
```

## Fetching Data Examples

### Get Boarding House with All Relations
```php
// In controller
$boardingHouse = BoardingHouse::with([
    'owner',
    'university',
    'images' => fn($q) => $q->ordered(),
    'coverImage',
    'rooms' => fn($q) => $q->available(),
    'approvedReviews' => fn($q) => $q->with('user')->latest()->take(5),
    'activeBookings'
])
->withCount('approvedReviews')
->withAvg('approvedReviews', 'overall_rating')
->findOrFail($id);
```

### Get User's Bookings
```php
$bookings = Booking::with(['boardingHouse', 'room'])
    ->where('user_id', Auth::id())
    ->latest()
    ->paginate(10);
```

### Get Owner's Pending Bookings
```php
$pendingBookings = Booking::with(['user', 'boardingHouse', 'room'])
    ->whereHas('boardingHouse', fn($q) => $q->where('owner_id', Auth::id()))
    ->where('status', 'pending')
    ->latest()
    ->get();
```

### Get Conversations for User
```php
$conversations = Conversation::forUser(Auth::id())
    ->with(['boardingHouse', 'latestMessage'])
    ->active()
    ->latestFirst()
    ->get();
```

---

All examples are ready to use. Just copy and adapt to your needs!