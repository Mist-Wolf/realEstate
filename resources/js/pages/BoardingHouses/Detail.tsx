import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
    ArrowLeft,
    Calendar,
    CheckCircle,
    DollarSign,
    Heart,
    Home,
    Mail,
    MapPin,
    MapPinned,
    Phone,
    Plus,
    ShieldCheck,
    Users,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { Circle, MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import Layout from '../../layouts/Layout';

// Fix for default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface BoardingHouse {
    id: number;
    name: string;
    price_per_month: number;
    rooms_available: number;
    gender_preference: 'male' | 'female' | 'any';
    amenities: string[] | string;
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
    house_rules?: string[] | string;
    curfew_time?: string | null;
    visitors_allowed?: boolean;
    pets_allowed?: boolean;
    smoking_allowed?: boolean;
    safety_features?: string[] | string;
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
    images?: Array<{
        id: number;
        url?: string;
        image_url?: string;
        caption?: string;
        type?: string;
        is_cover?: boolean;
    }>;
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
        amenities:
            typeof boardingHouse.amenities === 'string'
                ? JSON.parse(boardingHouse.amenities)
                : boardingHouse.amenities || [],
        house_rules:
            typeof boardingHouse.house_rules === 'string'
                ? boardingHouse.house_rules.split('\n')
                : boardingHouse.house_rules || [],
        safety_features:
            typeof boardingHouse.safety_features === 'string'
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
                body: JSON.stringify({
                    boarding_house_id: parsedBoardingHouse.id,
                }),
            });
            const json = await res.json();
            // Optimistic UI: navigate to refresh state
            router.reload();
        } catch (error) {
            console.error('Unable to update favorites:', error);
        }
    };

    const addToComparison = async () => {
        try {
            await fetch('/comparison/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    boarding_house_id: parsedBoardingHouse.id,
                }),
            });
        } catch (error) {
            console.error('Unable to update comparison:', error);
        }
    };

    const handleBooking = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const res = await fetch('/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN':
                        document
                            .querySelector('meta[name="csrf-token"]')
                            ?.getAttribute('content') || '',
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

        const selectedRoom = parsedBoardingHouse.rooms?.find(
            (r) => r.id.toString() === bookingData.room_id,
        );
        const pricePerMonth =
            selectedRoom?.price_per_month ||
            parsedBoardingHouse.price_per_month;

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
                        className="mb-6 flex items-center gap-2 text-white transition hover:text-[#ef0d50]"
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
                                <h1 className="mb-2 text-4xl font-bold text-white">
                                    {parsedBoardingHouse.name}
                                </h1>
                                <div className="flex items-center gap-2 text-gray-300">
                                    <MapPin size={18} />
                                    <span>
                                        {parsedBoardingHouse.university.name}
                                    </span>
                                </div>
                                <div className="mt-2 flex items-center gap-3">
                                    {parsedBoardingHouse.average_rating !==
                                        undefined && (
                                        <div className="flex items-center gap-1 text-yellow-300">
                                            <span className="text-lg font-bold">
                                                {parsedBoardingHouse.average_rating?.toFixed(
                                                    1,
                                                )}
                                            </span>
                                            <span className="text-gray-300">
                                                (
                                                {
                                                    parsedBoardingHouse.review_count
                                                }{' '}
                                                reviews)
                                            </span>
                                        </div>
                                    )}
                                    {parsedBoardingHouse.owner.is_verified && (
                                        <span className="flex items-center gap-1 text-green-400">
                                            <ShieldCheck size={18} /> Verified
                                            Landlord
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-3xl font-bold text-white">
                                    K
                                    {parsedBoardingHouse.price_per_month.toLocaleString()}
                                </div>
                                <div className="text-gray-300">per month</div>
                                <div className="mt-3 flex items-center justify-end gap-2">
                                    <button
                                        onClick={toggleFavorite}
                                        className={`flex items-center gap-2 rounded-lg px-3 py-2 transition ${parsedBoardingHouse.is_favorited ? 'bg-pink-600 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
                                        title="Add to Favorites"
                                    >
                                        <Heart size={18} />{' '}
                                        {parsedBoardingHouse.is_favorited
                                            ? 'Favorited'
                                            : 'Favorite'}
                                    </button>
                                    <button
                                        onClick={addToComparison}
                                        className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-white transition hover:bg-white/20"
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
            <section className="bg-[#e1f2f7] py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Left Column - Details */}
                        <div className="space-y-6 lg:col-span-2">
                            {/* Image Gallery */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="rounded-xl bg-white p-6 shadow-lg"
                            >
                                <h2 className="mb-4 text-2xl font-bold text-gray-800">
                                    Photos
                                </h2>
                                {parsedBoardingHouse.images &&
                                parsedBoardingHouse.images.length > 0 ? (
                                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                                        {parsedBoardingHouse.images.map(
                                            (img) => (
                                                <div
                                                    key={img.id}
                                                    className="group relative"
                                                >
                                                    <img
                                                        src={
                                                            img.image_url ??
                                                            img.url ??
                                                            ''
                                                        }
                                                        alt={img.caption || ''}
                                                        className="h-40 w-full rounded-lg object-cover"
                                                    />
                                                    {img.caption && (
                                                        <div className="absolute right-0 bottom-0 left-0 bg-black/50 p-2 text-xs text-white opacity-0 transition group-hover:opacity-100">
                                                            {img.caption}
                                                        </div>
                                                    )}
                                                </div>
                                            ),
                                        )}
                                    </div>
                                ) : (
                                    <div className="rounded-lg bg-gray-100 p-12 text-center">
                                        <Home
                                            size={64}
                                            className="mx-auto mb-4 text-gray-400"
                                        />
                                        <p className="text-gray-500">
                                            No photos available yet
                                        </p>
                                    </div>
                                )}
                            </motion.div>

                            {/* Quick Stats */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="rounded-xl bg-white p-6 shadow-lg"
                            >
                                <h2 className="mb-6 text-2xl font-bold text-gray-800">
                                    Quick Info
                                </h2>
                                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                                    <div className="rounded-lg bg-blue-50 p-4 text-center">
                                        <Users
                                            size={32}
                                            className="mx-auto mb-2 text-blue-600"
                                        />
                                        <div className="text-2xl font-bold text-gray-800">
                                            {
                                                parsedBoardingHouse.rooms_available
                                            }
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            Rooms Available
                                        </div>
                                    </div>

                                    <div className="rounded-lg bg-green-50 p-4 text-center">
                                        <Home
                                            size={32}
                                            className="mx-auto mb-2 text-green-600"
                                        />
                                        <div className="text-2xl font-bold text-gray-800">
                                            {(
                                                parsedBoardingHouse.walking_distance_m /
                                                1000
                                            ).toFixed(2)}
                                            km
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            From Campus
                                        </div>
                                    </div>

                                    <div className="rounded-lg bg-purple-50 p-4 text-center">
                                        <Users
                                            size={32}
                                            className="mx-auto mb-2 text-purple-600"
                                        />
                                        <div className="text-lg font-bold text-gray-800 capitalize">
                                            {parsedBoardingHouse.gender_preference ===
                                            'any'
                                                ? 'Mixed'
                                                : parsedBoardingHouse.gender_preference}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            Gender
                                        </div>
                                    </div>

                                    <div className="rounded-lg bg-pink-50 p-4 text-center">
                                        <DollarSign
                                            size={32}
                                            className="mx-auto mb-2 text-pink-600"
                                        />
                                        <div className="text-xl font-bold text-gray-800">
                                            K
                                            {parsedBoardingHouse.price_per_month.toLocaleString()}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            Per Month
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Description */}
                            {parsedBoardingHouse.description && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="rounded-xl bg-white p-6 shadow-lg"
                                >
                                    <h2 className="mb-4 text-2xl font-bold text-gray-800">
                                        About
                                    </h2>
                                    <p className="leading-7 text-gray-700">
                                        {parsedBoardingHouse.description}
                                    </p>
                                </motion.div>
                            )}

                            {/* Amenities */}
                            {parsedBoardingHouse.amenities &&
                                parsedBoardingHouse.amenities.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="rounded-xl bg-white p-6 shadow-lg"
                                    >
                                        <h2 className="mb-4 text-2xl font-bold text-gray-800">
                                            Amenities
                                        </h2>
                                        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                                            {(
                                                parsedBoardingHouse.amenities as string[]
                                            ).map(
                                                (
                                                    amenity: string,
                                                    index: number,
                                                ) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center gap-2 rounded-lg bg-[#e1f2f7] p-3"
                                                    >
                                                        <div className="h-2 w-2 rounded-full bg-[#ef0d50]"></div>
                                                        <span className="text-gray-700">
                                                            {amenity}
                                                        </span>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    </motion.div>
                                )}

                            {/* Rooms */}
                            {parsedBoardingHouse.rooms &&
                                parsedBoardingHouse.rooms.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="rounded-xl bg-white p-6 shadow-lg"
                                    >
                                        <h2 className="mb-4 text-2xl font-bold text-gray-800">
                                            Available Rooms
                                        </h2>
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            {parsedBoardingHouse.rooms.map(
                                                (room) => (
                                                    <div
                                                        key={room.id}
                                                        className="rounded-lg border bg-gray-50 p-4"
                                                    >
                                                        <div className="flex items-center justify-between">
                                                            <h3 className="text-lg font-bold text-gray-800">
                                                                {room.name ||
                                                                    `Room ${room.room_number}`}
                                                            </h3>
                                                            <span className="rounded border bg-white px-2 py-1 text-sm">
                                                                {room.type.replace(
                                                                    '_',
                                                                    ' ',
                                                                )}
                                                            </span>
                                                        </div>
                                                        <div className="mt-2 flex items-center gap-2 text-gray-700">
                                                            <Users
                                                                size={16}
                                                                className="text-[#ef0d50]"
                                                            />
                                                            {
                                                                room.available_beds
                                                            }{' '}
                                                            bed(s) available
                                                        </div>
                                                        <div className="mt-2 flex items-center gap-2">
                                                            <DollarSign
                                                                size={16}
                                                                className="text-green-600"
                                                            />
                                                            <span className="text-xl font-bold text-green-700">
                                                                K
                                                                {room.price_per_month.toLocaleString()}
                                                            </span>
                                                            <span className="text-sm text-gray-500">
                                                                /month
                                                            </span>
                                                        </div>
                                                        {room.has_ensuite ||
                                                        room.has_balcony ||
                                                        room.has_ac ? (
                                                            <div className="mt-3 flex flex-wrap gap-2">
                                                                {room.has_ensuite && (
                                                                    <span className="flex items-center gap-1 rounded bg-green-100 px-2 py-1 text-xs text-green-700">
                                                                        <CheckCircle
                                                                            size={
                                                                                14
                                                                            }
                                                                        />{' '}
                                                                        Ensuite
                                                                    </span>
                                                                )}
                                                                {room.has_balcony && (
                                                                    <span className="flex items-center gap-1 rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">
                                                                        <CheckCircle
                                                                            size={
                                                                                14
                                                                            }
                                                                        />{' '}
                                                                        Balcony
                                                                    </span>
                                                                )}
                                                                {room.has_ac && (
                                                                    <span className="flex items-center gap-1 rounded bg-yellow-100 px-2 py-1 text-xs text-yellow-700">
                                                                        <CheckCircle
                                                                            size={
                                                                                14
                                                                            }
                                                                        />{' '}
                                                                        AC
                                                                    </span>
                                                                )}
                                                            </div>
                                                        ) : null}
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    </motion.div>
                                )}

                            {/* Map */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="rounded-xl bg-white p-6 shadow-lg"
                            >
                                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-800">
                                    <MapPinned
                                        size={24}
                                        className="text-[#ef0d50]"
                                    />
                                    Location
                                </h2>
                                <div className="h-96 overflow-hidden rounded-lg">
                                    <MapContainer
                                        center={[
                                            parsedBoardingHouse.latitude,
                                            parsedBoardingHouse.longitude,
                                        ]}
                                        zoom={15}
                                        className="h-full w-full"
                                    >
                                        <TileLayer
                                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                        />
                                        <Marker
                                            position={[
                                                parsedBoardingHouse.latitude,
                                                parsedBoardingHouse.longitude,
                                            ]}
                                        >
                                            <Popup>
                                                <strong>
                                                    {parsedBoardingHouse.name}
                                                </strong>
                                            </Popup>
                                        </Marker>
                                        <Marker
                                            position={[
                                                parsedBoardingHouse.university
                                                    .latitude,
                                                parsedBoardingHouse.university
                                                    .longitude,
                                            ]}
                                        >
                                            <Popup>
                                                <strong>
                                                    {
                                                        parsedBoardingHouse
                                                            .university.name
                                                    }
                                                </strong>
                                            </Popup>
                                        </Marker>
                                        <Circle
                                            center={[
                                                parsedBoardingHouse.university
                                                    .latitude,
                                                parsedBoardingHouse.university
                                                    .longitude,
                                            ]}
                                            radius={
                                                parsedBoardingHouse.walking_distance_m
                                            }
                                            pathOptions={{
                                                color: '#ef0d50',
                                                fillColor: '#ef0d50',
                                                fillOpacity: 0.1,
                                            }}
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
                                className="sticky top-24 rounded-xl bg-white p-6 shadow-lg"
                            >
                                <h2 className="mb-6 text-2xl font-bold text-gray-800">
                                    Contact Owner
                                </h2>

                                <div className="mb-6 space-y-4">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Owner Name
                                        </label>
                                        <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                                            <Users
                                                size={18}
                                                className="text-gray-600"
                                            />
                                            <span className="font-semibold text-gray-800">
                                                {parsedBoardingHouse.owner.name}
                                            </span>
                                            {parsedBoardingHouse.owner
                                                .is_verified && (
                                                <span className="ml-auto flex items-center gap-1 text-sm text-green-600">
                                                    <ShieldCheck size={16} />{' '}
                                                    Verified
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Email
                                        </label>
                                        <a
                                            href={`mailto:${parsedBoardingHouse.owner.email}`}
                                            className="flex items-center gap-2 rounded-lg bg-blue-50 p-3 transition hover:bg-blue-100"
                                        >
                                            <Mail
                                                size={18}
                                                className="text-blue-600"
                                            />
                                            <span className="text-blue-600">
                                                {
                                                    parsedBoardingHouse.owner
                                                        .email
                                                }
                                            </span>
                                        </a>
                                    </div>

                                    {parsedBoardingHouse.phone && (
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                Phone
                                            </label>
                                            <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                                                <Phone
                                                    size={18}
                                                    className="text-gray-600"
                                                />
                                                <span className="text-gray-800">
                                                    {parsedBoardingHouse.phone}
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    {parsedBoardingHouse.whatsapp && (
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                WhatsApp
                                            </label>
                                            <a
                                                href={`https://wa.me/${parsedBoardingHouse.whatsapp}`}
                                                target="_blank"
                                                className="flex items-center gap-2 rounded-lg bg-green-50 p-3 transition hover:bg-green-100"
                                            >
                                                <Phone
                                                    size={18}
                                                    className="text-green-600"
                                                />
                                                <span className="text-green-700">
                                                    {
                                                        parsedBoardingHouse.whatsapp
                                                    }
                                                </span>
                                            </a>
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={() => setShowBookingModal(true)}
                                    className="mb-4 w-full rounded-lg bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-6 py-3 font-semibold text-white transition hover:shadow-lg"
                                >
                                    Book Now
                                </button>

                                <button
                                    onClick={() =>
                                        (window.location.href = `mailto:${parsedBoardingHouse.owner.email}?subject=Inquiry about ${parsedBoardingHouse.name}`)
                                    }
                                    className="w-full rounded-lg border-2 border-[#ef0d50] bg-white px-6 py-3 font-semibold text-[#ef0d50] transition hover:bg-[#e1f2f7]"
                                >
                                    Send Inquiry
                                </button>

                                <div className="mt-6 border-t pt-6">
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <p>
                                            💡 <strong>Tip:</strong> Contact the
                                            owner directly for viewing
                                            arrangements
                                        </p>
                                        <p>
                                            📅 Book early to secure your
                                            preferred room
                                        </p>
                                    </div>
                                </div>

                                {/* Booking Summary */}
                                {parsedBoardingHouse.deposit_amount !==
                                    undefined && (
                                    <div className="mt-6 border-t pt-6">
                                        <h3 className="mb-3 text-lg font-bold text-gray-800">
                                            Lease & Payment
                                        </h3>
                                        <div className="space-y-2 text-sm text-gray-700">
                                            <div className="flex justify-between">
                                                <span>Lease type</span>
                                                <span className="font-semibold capitalize">
                                                    {
                                                        parsedBoardingHouse.lease_type
                                                    }
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Deposit</span>
                                                <span className="font-semibold">
                                                    K
                                                    {(
                                                        parsedBoardingHouse.deposit_amount ||
                                                        0
                                                    ).toLocaleString()}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Refundable</span>
                                                <span className="font-semibold">
                                                    {parsedBoardingHouse.deposit_refundable
                                                        ? 'Yes'
                                                        : 'No'}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Electricity</span>
                                                <span className="font-semibold">
                                                    {parsedBoardingHouse.electricity_included
                                                        ? 'Included'
                                                        : 'Not included'}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Water</span>
                                                <span className="font-semibold">
                                                    {parsedBoardingHouse.water_included
                                                        ? 'Included'
                                                        : 'Not included'}
                                                </span>
                                            </div>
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
                <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl"
                    >
                        <div className="border-b border-gray-200 p-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-800">
                                    Book Your Stay
                                </h2>
                                <button
                                    onClick={() => setShowBookingModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <XCircle size={28} />
                                </button>
                            </div>
                            <p className="mt-1 text-gray-600">
                                {parsedBoardingHouse.name}
                            </p>
                        </div>

                        <form
                            onSubmit={handleBooking}
                            className="space-y-6 p-6"
                        >
                            {/* Room Selection */}
                            {parsedBoardingHouse.rooms &&
                                parsedBoardingHouse.rooms.length > 0 && (
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Select Room Type *
                                        </label>
                                        <select
                                            value={bookingData.room_id}
                                            onChange={(e) =>
                                                setBookingData({
                                                    ...bookingData,
                                                    room_id: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-[#ef0d50]"
                                            required
                                        >
                                            <option value="">
                                                Choose a room type
                                            </option>
                                            {parsedBoardingHouse.rooms.map(
                                                (room) => (
                                                    <option
                                                        key={room.id}
                                                        value={room.id}
                                                    >
                                                        {room.name || room.type}{' '}
                                                        - K
                                                        {room.price_per_month.toLocaleString()}
                                                        /month (
                                                        {room.available_beds}{' '}
                                                        beds available)
                                                    </option>
                                                ),
                                            )}
                                        </select>
                                    </div>
                                )}

                            {/* Check-in Date */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Check-in Date *
                                </label>
                                <div className="relative">
                                    <Calendar
                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                        size={20}
                                    />
                                    <input
                                        type="date"
                                        value={bookingData.check_in_date}
                                        onChange={(e) =>
                                            setBookingData({
                                                ...bookingData,
                                                check_in_date: e.target.value,
                                            })
                                        }
                                        min={
                                            new Date()
                                                .toISOString()
                                                .split('T')[0]
                                        }
                                        className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 focus:ring-2 focus:ring-[#ef0d50]"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Check-out Date */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Check-out Date *
                                </label>
                                <div className="relative">
                                    <Calendar
                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                        size={20}
                                    />
                                    <input
                                        type="date"
                                        value={bookingData.check_out_date}
                                        onChange={(e) =>
                                            setBookingData({
                                                ...bookingData,
                                                check_out_date: e.target.value,
                                            })
                                        }
                                        min={
                                            bookingData.check_in_date ||
                                            new Date()
                                                .toISOString()
                                                .split('T')[0]
                                        }
                                        className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 focus:ring-2 focus:ring-[#ef0d50]"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Special Requests */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Special Requests (Optional)
                                </label>
                                <textarea
                                    value={bookingData.special_requests}
                                    onChange={(e) =>
                                        setBookingData({
                                            ...bookingData,
                                            special_requests: e.target.value,
                                        })
                                    }
                                    rows={4}
                                    placeholder="Any special requests or preferences..."
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-[#ef0d50]"
                                />
                            </div>

                            {/* Price Summary */}
                            {bookingData.check_in_date &&
                                bookingData.check_out_date && (
                                    <div className="rounded-lg bg-[#e1f2f7] p-4">
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold text-gray-700">
                                                Estimated Total
                                            </span>
                                            <span className="text-2xl font-bold text-[#ef0d50]">
                                                K
                                                {calculateTotalPrice().toLocaleString()}
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm text-gray-600">
                                            Final price will be confirmed by the
                                            owner
                                        </p>
                                    </div>
                                )}

                            {/* Submit Buttons */}
                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setShowBookingModal(false)}
                                    className="flex-1 rounded-lg border-2 border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 rounded-lg bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-6 py-3 font-semibold text-white transition hover:shadow-lg disabled:opacity-50"
                                >
                                    {submitting
                                        ? 'Submitting...'
                                        : 'Confirm Booking'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </Layout>
    );
}
