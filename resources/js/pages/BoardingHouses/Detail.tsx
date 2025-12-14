import { Head, router } from '@inertiajs/react';
import Layout from '../../layouts/Layout';
import { motion } from 'framer-motion';
import { MapPin, DollarSign, Users, Home, Mail, Phone, ArrowLeft, MapPinned, Heart, Plus, PlayCircle, ShieldCheck, CheckCircle, XCircle, Calendar } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useState } from 'react';

// Fix for default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface BoardingHouse {
    id: number;
    name: string;
    price_per_month: number;
    rooms_available: number;
    gender_preference: 'male' | 'female' | 'any';
    amenities: string[];
    latitude: number;
    longitude: number;
    walking_distance_m: number;
    description?: string;
    address?: string;
    phone?: string;
    whatsapp?: string;
    lease_type?: 'monthly' | 'semester' | 'yearly' | 'flexible';
    deposit_amount?: number;
    deposit_refundable?: boolean;
    electricity_included?: boolean;
    water_included?: boolean;
    house_rules?: string[];
    curfew_time?: string | null;
    visitors_allowed?: boolean;
    pets_allowed?: boolean;
    smoking_allowed?: boolean;
    safety_features?: string[];
    available_from?: string | null;
    minimum_stay_months?: number;
    is_verified?: boolean;
    is_featured?: boolean;
    virtual_tour_url?: string | null;
    video_url?: string | null;
    views_count?: number;
    average_rating?: number;
    review_count?: number;
    ratings_breakdown?: {
        overall: number;
        cleanliness: number;
        safety: number;
        value: number;
        location: number;
        landlord: number;
    };
    images?: Array<{ id: number; url: string; caption?: string; type?: string; is_cover?: boolean }>;
    cover_image?: string | null;
    university: {
        id: number;
        name: string;
        latitude: number;
        longitude: number;
    };
    owner: {
        id: number;
        name: string;
        email: string;
        is_verified?: boolean;
    };
    rooms?: Array<{
        id: number;
        name?: string;
        room_number: string;
        type: 'single' | 'double' | 'shared' | 'self_contained' | 'studio';
        price_per_month: number;
        bed_capacity: number;
        current_occupancy: number;
        available_beds: number;
        size_sqm?: number;
        amenities?: string[];
        has_ensuite?: boolean;
        has_balcony?: boolean;
        has_ac?: boolean;
        status: 'available' | 'occupied' | 'reserved' | 'maintenance';
        description?: string;
    }>;
    is_favorited?: boolean;
}

interface Props {
    boardingHouse: BoardingHouse;
}

export default function BoardingHouseDetail({ boardingHouse }: Props) {
    // Parse amenities if it's a string
    const parsedBoardingHouse = {
        ...boardingHouse,
        amenities: typeof boardingHouse.amenities === 'string' 
            ? JSON.parse(boardingHouse.amenities)
            : boardingHouse.amenities || [],
        house_rules: typeof boardingHouse.house_rules === 'string'
            ? boardingHouse.house_rules.split('\n')
            : boardingHouse.house_rules || [],
        safety_features: typeof boardingHouse.safety_features === 'string'
            ? JSON.parse(boardingHouse.safety_features)
            : boardingHouse.safety_features || [],
    };

    const [showBookingModal, setShowBookingModal] = useState(false);
    const [bookingData, setBookingData] = useState({
        room_id: '',
        check_in_date: '',
        check_out_date: '',
        special_requests: '',
    });
    const [submitting, setSubmitting] = useState(false);

    const toggleFavorite = async () => {
        try {
            const res = await fetch('/favorites/toggle', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ boarding_house_id: parsedBoardingHouse.id })
            });
            const json = await res.json();
            // Optimistic UI: navigate to refresh state
            router.reload();
        } catch (e) {}
    };

    const addToComparison = async () => {
        try {
            await fetch('/comparison/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ boarding_house_id: parsedBoardingHouse.id })
            });
        } catch (e) {}
    };

    const handleBooking = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const res = await fetch('/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    boarding_house_id: parsedBoardingHouse.id,
                    ...bookingData,
                }),
            });

            if (res.ok) {
                const data = await res.json();
                router.visit(`/bookings/${data.booking_id}`);
            } else {
                alert('Failed to create booking. Please try again.');
            }
        } catch (error) {
            console.error('Booking error:', error);
            alert('An error occurred. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const calculateTotalPrice = () => {
        if (!bookingData.check_in_date || !bookingData.check_out_date) return 0;
        
        const checkIn = new Date(bookingData.check_in_date);
        const checkOut = new Date(bookingData.check_out_date);
        const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
        const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30));
        
        const selectedRoom = parsedBoardingHouse.rooms?.find(r => r.id.toString() === bookingData.room_id);
        const pricePerMonth = selectedRoom?.price_per_month || parsedBoardingHouse.price_per_month;
        
        return pricePerMonth * diffMonths;
    };

    return (
        <Layout>
            <Head title={parsedBoardingHouse.name} />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative bg-gradient-to-r from-[#001730] to-[#002347] py-12"
            >
                <div className="container mx-auto px-4">
                    <button
                        onClick={() => router.visit('/boarding-houses')}
                        className="flex items-center gap-2 text-white mb-6 hover:text-[#ef0d50] transition"
                    >
                        <ArrowLeft size={20} />
                        Back to Listings
                    </button>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <h1 className="text-4xl font-bold text-white mb-2">
                                    {parsedBoardingHouse.name}
                                </h1>
                                <div className="flex items-center gap-2 text-gray-300">
                                    <MapPin size={18} />
                                    <span>{parsedBoardingHouse.university.name}</span>
                                </div>
                                <div className="mt-2 flex items-center gap-3">
                                    {parsedBoardingHouse.average_rating !== undefined && (
                                        <div className="flex items-center gap-1 text-yellow-300">
                                            <span className="text-lg font-bold">{parsedBoardingHouse.average_rating?.toFixed(1)}</span>
                                            <span className="text-gray-300">({parsedBoardingHouse.review_count} reviews)</span>
                                        </div>
                                    )}
                                    {parsedBoardingHouse.owner.is_verified && (
                                        <span className="flex items-center gap-1 text-green-400">
                                            <ShieldCheck size={18} /> Verified Landlord
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-3xl font-bold text-white">
                                    K{parsedBoardingHouse.price_per_month.toLocaleString()}
                                </div>
                                <div className="text-gray-300">per month</div>
                                <div className="mt-3 flex items-center gap-2 justify-end">
                                    <button
                                        onClick={toggleFavorite}
                                        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${parsedBoardingHouse.is_favorited ? 'bg-pink-600 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
                                        title="Add to Favorites"
                                    >
                                        <Heart size={18} /> {parsedBoardingHouse.is_favorited ? 'Favorited' : 'Favorite'}
                                    </button>
                                    <button
                                        onClick={addToComparison}
                                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition"
                                        title="Add to Comparison"
                                    >
                                        <Plus size={18} /> Compare
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Main Content */}
            <section className="py-12 bg-[#e1f2f7]">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column - Details */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Image Gallery */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-xl shadow-lg p-6"
                            >
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Photos</h2>
                                {parsedBoardingHouse.images && parsedBoardingHouse.images.length > 0 ? (
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {parsedBoardingHouse.images.map((img) => (
                                            <div key={img.id} className="relative group">
                                                <img src={img.image_url} alt={img.caption || ''} className="h-40 w-full object-cover rounded-lg" />
                                                {img.caption && (
                                                    <div className="absolute bottom-0 left-0 right-0 text-xs bg-black/50 text-white p-2 opacity-0 group-hover:opacity-100 transition">
                                                        {img.caption}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="bg-gray-100 rounded-lg p-12 text-center">
                                        <Home size={64} className="mx-auto text-gray-400 mb-4" />
                                        <p className="text-gray-500">No photos available yet</p>
                                    </div>
                                )}
                            </motion.div>

                            {/* Quick Stats */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-xl shadow-lg p-6"
                            >
                                <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Info</h2>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                                        <Users size={32} className="mx-auto mb-2 text-blue-600" />
                                        <div className="text-2xl font-bold text-gray-800">
                                            {parsedBoardingHouse.rooms_available}
                                        </div>
                                        <div className="text-sm text-gray-600">Rooms Available</div>
                                    </div>

                                    <div className="text-center p-4 bg-green-50 rounded-lg">
                                        <Home size={32} className="mx-auto mb-2 text-green-600" />
                                        <div className="text-2xl font-bold text-gray-800">
                                            {(parsedBoardingHouse.walking_distance_m / 1000).toFixed(2)}km
                                        </div>
                                        <div className="text-sm text-gray-600">From Campus</div>
                                    </div>

                                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                                        <Users size={32} className="mx-auto mb-2 text-purple-600" />
                                        <div className="text-lg font-bold text-gray-800 capitalize">
                                            {parsedBoardingHouse.gender_preference === 'any' ? 'Mixed' : parsedBoardingHouse.gender_preference}
                                        </div>
                                        <div className="text-sm text-gray-600">Gender</div>
                                    </div>

                                    <div className="text-center p-4 bg-pink-50 rounded-lg">
                                        <DollarSign size={32} className="mx-auto mb-2 text-pink-600" />
                                        <div className="text-xl font-bold text-gray-800">
                                            K{parsedBoardingHouse.price_per_month.toLocaleString()}
                                        </div>
                                        <div className="text-sm text-gray-600">Per Month</div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Description */}
                            {parsedBoardingHouse.description && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white rounded-xl shadow-lg p-6"
                                >
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4">About</h2>
                                    <p className="text-gray-700 leading-7">{parsedBoardingHouse.description}</p>
                                </motion.div>
                            )}

                            {/* Amenities */}
                            {parsedBoardingHouse.amenities && parsedBoardingHouse.amenities.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="bg-white rounded-xl shadow-lg p-6"
                                >
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Amenities</h2>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {parsedBoardingHouse.amenities.map((amenity, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-2 p-3 bg-[#e1f2f7] rounded-lg"
                                            >
                                                <div className="w-2 h-2 bg-[#ef0d50] rounded-full"></div>
                                                <span className="text-gray-700">{amenity}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* Rooms */}
                            {parsedBoardingHouse.rooms && parsedBoardingHouse.rooms.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white rounded-xl shadow-lg p-6"
                                >
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Available Rooms</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {parsedBoardingHouse.rooms.map((room) => (
                                            <div key={room.id} className="border rounded-lg p-4 bg-gray-50">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="text-lg font-bold text-gray-800">
                                                        {room.name || `Room ${room.room_number}`}
                                                    </h3>
                                                    <span className="text-sm px-2 py-1 rounded bg-white border">
                                                        {room.type.replace('_', ' ')}
                                                    </span>
                                                </div>
                                                <div className="mt-2 text-gray-700 flex items-center gap-2">
                                                    <Users size={16} className="text-[#ef0d50]" />
                                                    {room.available_beds} bed(s) available
                                                </div>
                                                <div className="mt-2 flex items-center gap-2">
                                                    <DollarSign size={16} className="text-green-600" />
                                                    <span className="text-xl font-bold text-green-700">
                                                        K{room.price_per_month.toLocaleString()}
                                                    </span>
                                                    <span className="text-sm text-gray-500">/month</span>
                                                </div>
                                                {room.has_ensuite || room.has_balcony || room.has_ac ? (
                                                    <div className="mt-3 flex flex-wrap gap-2">
                                                        {room.has_ensuite && (
                                                            <span className="flex items-center gap-1 text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                                                                <CheckCircle size={14} /> Ensuite
                                                            </span>
                                                        )}
                                                        {room.has_balcony && (
                                                            <span className="flex items-center gap-1 text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                                                                <CheckCircle size={14} /> Balcony
                                                            </span>
                                                        )}
                                                        {room.has_ac && (
                                                            <span className="flex items-center gap-1 text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded">
                                                                <CheckCircle size={14} /> AC
                                                            </span>
                                                        )}
                                                    </div>
                                                ) : null}
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* Map */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-white rounded-xl shadow-lg p-6"
                            >
                                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <MapPinned size={24} className="text-[#ef0d50]" />
                                    Location
                                </h2>
                                <div className="h-96 rounded-lg overflow-hidden">
                                    <MapContainer
                                        center={[parsedBoardingHouse.latitude, parsedBoardingHouse.longitude]}
                                        zoom={15}
                                        className="h-full w-full"
                                    >
                                        <TileLayer
                                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                        />
                                        <Marker position={[parsedBoardingHouse.latitude, parsedBoardingHouse.longitude]}>
                                            <Popup>
                                                <strong>{parsedBoardingHouse.name}</strong>
                                            </Popup>
                                        </Marker>
                                        <Marker position={[parsedBoardingHouse.university.latitude, parsedBoardingHouse.university.longitude]}>
                                            <Popup>
                                                <strong>{parsedBoardingHouse.university.name}</strong>
                                            </Popup>
                                        </Marker>
                                        <Circle
                                            center={[parsedBoardingHouse.university.latitude, parsedBoardingHouse.university.longitude]}
                                            radius={parsedBoardingHouse.walking_distance_m}
                                            pathOptions={{ color: '#ef0d50', fillColor: '#ef0d50', fillOpacity: 0.1 }}
                                        />
                                    </MapContainer>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Column - Contact */}
                        <div className="lg:col-span-1">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-white rounded-xl shadow-lg p-6 sticky top-24"
                            >
                                <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Owner</h2>
                                
                                <div className="space-y-4 mb-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Owner Name
                                        </label>
                                        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                            <Users size={18} className="text-gray-600" />
                                            <span className="font-semibold text-gray-800">
                                                {parsedBoardingHouse.owner.name}
                                            </span>
                                            {parsedBoardingHouse.owner.is_verified && (
                                                <span className="ml-auto flex items-center gap-1 text-green-600 text-sm">
                                                    <ShieldCheck size={16} /> Verified
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Email
                                        </label>
                                        <a
                                            href={`mailto:${parsedBoardingHouse.owner.email}`}
                                            className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                                        >
                                            <Mail size={18} className="text-blue-600" />
                                            <span className="text-blue-600">{parsedBoardingHouse.owner.email}</span>
                                        </a>
                                    </div>

                                    {parsedBoardingHouse.phone && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Phone
                                            </label>
                                            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                                <Phone size={18} className="text-gray-600" />
                                                <span className="text-gray-800">{parsedBoardingHouse.phone}</span>
                                            </div>
                                        </div>
                                    )}

                                    {parsedBoardingHouse.whatsapp && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                WhatsApp
                                            </label>
                                            <a
                                                href={`https://wa.me/${parsedBoardingHouse.whatsapp}`}
                                                target="_blank"
                                                className="flex items-center gap-2 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition"
                                            >
                                                <Phone size={18} className="text-green-600" />
                                                <span className="text-green-700">{parsedBoardingHouse.whatsapp}</span>
                                            </a>
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={() => setShowBookingModal(true)}
                                    className="w-full px-6 py-3 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white rounded-lg font-semibold hover:shadow-lg transition mb-4"
                                >
                                    Book Now
                                </button>

                                <button
                                    onClick={() => window.location.href = `mailto:${parsedBoardingHouse.owner.email}?subject=Inquiry about ${parsedBoardingHouse.name}`}
                                    className="w-full px-6 py-3 bg-white border-2 border-[#ef0d50] text-[#ef0d50] rounded-lg font-semibold hover:bg-[#e1f2f7] transition"
                                >
                                    Send Inquiry
                                </button>

                                <div className="mt-6 pt-6 border-t">
                                    <div className="text-sm text-gray-600 space-y-2">
                                        <p>💡 <strong>Tip:</strong> Contact the owner directly for viewing arrangements</p>
                                        <p>📅 Book early to secure your preferred room</p>
                                    </div>
                                </div>

                                {/* Booking Summary */}
                                {parsedBoardingHouse.deposit_amount !== undefined && (
                                    <div className="mt-6 pt-6 border-t">
                                        <h3 className="text-lg font-bold text-gray-800 mb-3">Lease & Payment</h3>
                                        <div className="space-y-2 text-sm text-gray-700">
                                            <div className="flex justify-between"><span>Lease type</span><span className="font-semibold capitalize">{parsedBoardingHouse.lease_type}</span></div>
                                            <div className="flex justify-between"><span>Deposit</span><span className="font-semibold">K{(parsedBoardingHouse.deposit_amount || 0).toLocaleString()}</span></div>
                                            <div className="flex justify-between"><span>Refundable</span><span className="font-semibold">{parsedBoardingHouse.deposit_refundable ? 'Yes' : 'No'}</span></div>
                                            <div className="flex justify-between"><span>Electricity</span><span className="font-semibold">{parsedBoardingHouse.electricity_included ? 'Included' : 'Not included'}</span></div>
                                            <div className="flex justify-between"><span>Water</span><span className="font-semibold">{parsedBoardingHouse.water_included ? 'Included' : 'Not included'}</span></div>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Booking Modal */}
            {showBookingModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-800">Book Your Stay</h2>
                                <button
                                    onClick={() => setShowBookingModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <XCircle size={28} />
                                </button>
                            </div>
                            <p className="text-gray-600 mt-1">{parsedBoardingHouse.name}</p>
                        </div>

                        <form onSubmit={handleBooking} className="p-6 space-y-6">
                            {/* Room Selection */}
                            {parsedBoardingHouse.rooms && parsedBoardingHouse.rooms.length > 0 && (
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Select Room Type *
                                    </label>
                                    <select
                                        value={bookingData.room_id}
                                        onChange={e => setBookingData({ ...bookingData, room_id: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                        required
                                    >
                                        <option value="">Choose a room type</option>
                                        {parsedBoardingHouse.rooms.map(room => (
                                            <option key={room.id} value={room.id}>
                                                {room.name || room.type} - K{room.price_per_month.toLocaleString()}/month
                                                ({room.available_beds} beds available)
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            {/* Check-in Date */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Check-in Date *
                                </label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="date"
                                        value={bookingData.check_in_date}
                                        onChange={e => setBookingData({ ...bookingData, check_in_date: e.target.value })}
                                        min={new Date().toISOString().split('T')[0]}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Check-out Date */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Check-out Date *
                                </label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="date"
                                        value={bookingData.check_out_date}
                                        onChange={e => setBookingData({ ...bookingData, check_out_date: e.target.value })}
                                        min={bookingData.check_in_date || new Date().toISOString().split('T')[0]}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Special Requests */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Special Requests (Optional)
                                </label>
                                <textarea
                                    value={bookingData.special_requests}
                                    onChange={e => setBookingData({ ...bookingData, special_requests: e.target.value })}
                                    rows={4}
                                    placeholder="Any special requests or preferences..."
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                />
                            </div>

                            {/* Price Summary */}
                            {bookingData.check_in_date && bookingData.check_out_date && (
                                <div className="bg-[#e1f2f7] rounded-lg p-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-700 font-semibold">Estimated Total</span>
                                        <span className="text-2xl font-bold text-[#ef0d50]">
                                            K{calculateTotalPrice().toLocaleString()}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Final price will be confirmed by the owner
                                    </p>
                                </div>
                            )}

                            {/* Submit Buttons */}
                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setShowBookingModal(false)}
                                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-semibold"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
                                >
                                    {submitting ? 'Submitting...' : 'Confirm Booking'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </Layout>
    );
}
