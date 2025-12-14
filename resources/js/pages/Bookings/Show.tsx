import { Head, router } from '@inertiajs/react';
import Layout from '../../layouts/Layout';
import { motion } from 'framer-motion';
import {
    Calendar, Home, DollarSign, Clock, CheckCircle, XCircle, User, Phone, Mail,
    MapPin, Bed, AlertCircle, MessageCircle, Star, ArrowLeft
} from 'lucide-react';
import { useState } from 'react';

interface BookingShowProps {
    auth: {
        user: any;
    };
    booking: {
        id: number;
        check_in_date: string;
        check_out_date: string;
        total_amount: number;
        monthly_rent: number;
        duration_months: number;
        status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
        special_requests: string | null;
        created_at: string;
        boarding_house: {
            id: number;
            name: string;
            price_per_month: number;
            amenities: string[];
            walking_distance_m: number;
            contact_phone: string;
            contact_whatsapp: string;
            house_rules: string;
            images: Array<{
                id: number;
                image_url: string;
                caption: string | null;
            }>;
            university: {
                id: number;
                name: string;
            };
            owner: {
                id: number;
                name: string;
                email: string;
            };
        };
        room: {
            id: number;
            room_type: string;
            price_per_month: number;
            beds_available: number;
            total_beds: number;
            amenities: string[];
            description: string;
        } | null;
    };
}

const STATUS_CONFIG = {
    pending: {
        label: 'Pending Confirmation',
        color: 'yellow',
        icon: Clock,
        bgClass: 'bg-yellow-100',
        textClass: 'text-yellow-800',
        borderClass: 'border-yellow-500',
    },
    confirmed: {
        label: 'Confirmed',
        color: 'green',
        icon: CheckCircle,
        bgClass: 'bg-green-100',
        textClass: 'text-green-800',
        borderClass: 'border-green-500',
    },
    cancelled: {
        label: 'Cancelled',
        color: 'red',
        icon: XCircle,
        bgClass: 'bg-red-100',
        textClass: 'text-red-800',
        borderClass: 'border-red-500',
    },
    completed: {
        label: 'Completed',
        color: 'blue',
        icon: CheckCircle,
        bgClass: 'bg-blue-100',
        textClass: 'text-blue-800',
        borderClass: 'border-blue-500',
    },
};

export default function BookingShow({ auth, booking }: BookingShowProps) {
    const [cancelling, setCancelling] = useState(false);
    const statusConfig = STATUS_CONFIG[booking.status];
    const StatusIcon = statusConfig.icon;

    const handleCancelBooking = () => {
        if (confirm('Are you sure you want to cancel this booking?')) {
            setCancelling(true);
            router.post(`/bookings/${booking.id}/cancel`, {}, {
                onFinish: () => setCancelling(false),
            });
        }
    };

    const handleContactOwner = () => {
        router.visit(`/messages?booking=${booking.id}`);
    };

    const calculateDuration = () => {
        const checkIn = new Date(booking.check_in_date);
        const checkOut = new Date(booking.check_out_date);
        const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
        const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30));
        return diffMonths;
    };

    return (
        <Layout auth={auth}>
            <Head title={`Booking #${booking.id}`} />

            {/* Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-48 bg-gradient-to-r from-[#001730] to-[#002347] flex items-center justify-center"
            >
                <div className="text-center">
                    <h1 className="text-4xl text-white font-light mb-2">Booking Details</h1>
                    <p className="text-gray-300">Booking #{booking.id}</p>
                </div>
            </motion.div>

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-5xl mx-auto">
                    {/* Back Button */}
                    <button
                        onClick={() => router.visit('/bookings')}
                        className="flex items-center gap-2 text-gray-600 hover:text-[#ef0d50] mb-6 transition"
                    >
                        <ArrowLeft size={20} />
                        Back to Bookings
                    </button>

                    {/* Status Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-6 rounded-xl mb-6 border-2 ${statusConfig.bgClass} ${statusConfig.borderClass}`}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <StatusIcon size={32} className={statusConfig.textClass} />
                                <div>
                                    <h2 className={`text-2xl font-bold ${statusConfig.textClass}`}>
                                        {statusConfig.label}
                                    </h2>
                                    <p className="text-sm text-gray-600">
                                        Booked on {new Date(booking.created_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                            {booking.status === 'pending' && (
                                <button
                                    onClick={handleCancelBooking}
                                    disabled={cancelling}
                                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition disabled:opacity-50"
                                >
                                    {cancelling ? 'Cancelling...' : 'Cancel Booking'}
                                </button>
                            )}
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Property Info */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-white rounded-xl shadow-lg p-6"
                            >
                                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <Home size={24} className="text-[#ef0d50]" />
                                    Property Details
                                </h3>

                                {booking.boarding_house.images.length > 0 && (
                                    <img
                                        src={booking.boarding_house.images[0].image_url}
                                        alt={booking.boarding_house.name}
                                        className="w-full h-64 object-cover rounded-lg mb-4"
                                    />
                                )}

                                <h4 className="text-2xl font-bold text-gray-800 mb-2">
                                    {booking.boarding_house.name}
                                </h4>

                                <div className="flex items-center gap-2 text-gray-600 mb-4">
                                    <MapPin size={18} className="text-[#ef0d50]" />
                                    <span>{booking.boarding_house.university.name}</span>
                                    <span className="text-sm text-gray-500">
                                        ({(booking.boarding_house.walking_distance_m / 1000).toFixed(2)}km away)
                                    </span>
                                </div>

                                {booking.room && (
                                    <div className="p-4 bg-[#e1f2f7] rounded-lg mb-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Bed size={20} className="text-[#ef0d50]" />
                                            <h5 className="font-bold text-gray-800">{booking.room.room_type}</h5>
                                        </div>
                                        <p className="text-sm text-gray-700 mb-2">{booking.room.description}</p>
                                        <div className="flex items-center gap-4 text-sm text-gray-600">
                                            <span>{booking.room.total_beds} beds</span>
                                            <span>•</span>
                                            <span>K{booking.room.price_per_month.toLocaleString()}/month</span>
                                        </div>
                                    </div>
                                )}

                                {booking.boarding_house.amenities.length > 0 && (
                                    <div>
                                        <h5 className="font-semibold text-gray-700 mb-2">Amenities</h5>
                                        <div className="flex flex-wrap gap-2">
                                            {booking.boarding_house.amenities.map((amenity, index) => (
                                                <span
                                                    key={index}
                                                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                                                >
                                                    {amenity}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>

                            {/* Booking Timeline */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-white rounded-xl shadow-lg p-6"
                            >
                                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <Calendar size={24} className="text-[#ef0d50]" />
                                    Stay Duration
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="p-4 bg-[#e1f2f7] rounded-lg">
                                        <p className="text-sm text-gray-600 mb-1">Check-in Date</p>
                                        <p className="text-lg font-bold text-gray-800">
                                            {new Date(booking.check_in_date).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}
                                        </p>
                                    </div>
                                    <div className="p-4 bg-[#e1f2f7] rounded-lg">
                                        <p className="text-sm text-gray-600 mb-1">Check-out Date</p>
                                        <p className="text-lg font-bold text-gray-800">
                                            {new Date(booking.check_out_date).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}
                                        </p>
                                    </div>
                                    <div className="p-4 bg-[#e1f2f7] rounded-lg">
                                        <p className="text-sm text-gray-600 mb-1">Duration</p>
                                        <p className="text-lg font-bold text-gray-800">
                                            {calculateDuration()} month{calculateDuration() > 1 ? 's' : ''}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Special Requests */}
                            {booking.special_requests && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="bg-white rounded-xl shadow-lg p-6"
                                >
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                        <AlertCircle size={24} className="text-[#ef0d50]" />
                                        Special Requests
                                    </h3>
                                    <p className="text-gray-700">{booking.special_requests}</p>
                                </motion.div>
                            )}

                            {/* House Rules */}
                            {booking.boarding_house.house_rules && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-white rounded-xl shadow-lg p-6"
                                >
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">House Rules</h3>
                                    <p className="text-gray-700 whitespace-pre-line">{booking.boarding_house.house_rules}</p>
                                </motion.div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Price Summary */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-white rounded-xl shadow-lg p-6"
                            >
                                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <DollarSign size={24} className="text-green-600" />
                                    Price Summary
                                </h3>

                                <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
                                    <div className="flex justify-between text-gray-700">
                                        <span>Monthly Rate</span>
                                        <span>K{(booking.room?.price_per_month || booking.boarding_house.price_per_month).toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-700">
                                        <span>Duration</span>
                                        <span>{calculateDuration()} month{calculateDuration() > 1 ? 's' : ''}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold text-gray-800">Total Amount</span>
                                    <span className="text-2xl font-bold text-green-600">
                                        K{booking.total_amount.toLocaleString()}
                                    </span>
                                </div>
                                
                                <div className="mt-4 pt-4 border-t space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Monthly Rent</span>
                                        <span className="font-semibold">K{booking.monthly_rent.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Duration</span>
                                        <span className="font-semibold">{booking.duration_months} month(s)</span>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Owner Contact */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-white rounded-xl shadow-lg p-6"
                            >
                                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <User size={24} className="text-[#ef0d50]" />
                                    Owner Contact
                                </h3>

                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Name</p>
                                        <p className="font-semibold text-gray-800">{booking.boarding_house.owner.name}</p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Email</p>
                                        <a
                                            href={`mailto:${booking.boarding_house.owner.email}`}
                                            className="flex items-center gap-2 text-[#ef0d50] hover:underline"
                                        >
                                            <Mail size={16} />
                                            {booking.boarding_house.owner.email}
                                        </a>
                                    </div>

                                    {booking.boarding_house.contact_phone && (
                                        <div>
                                            <p className="text-sm text-gray-600 mb-1">Phone</p>
                                            <a
                                                href={`tel:${booking.boarding_house.contact_phone}`}
                                                className="flex items-center gap-2 text-[#ef0d50] hover:underline"
                                            >
                                                <Phone size={16} />
                                                {booking.boarding_house.contact_phone}
                                            </a>
                                        </div>
                                    )}

                                    <button
                                        onClick={handleContactOwner}
                                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#ef0d50] text-white rounded-lg hover:bg-[#eb3a70] transition mt-4"
                                    >
                                        <MessageCircle size={20} />
                                        Send Message
                                    </button>
                                </div>
                            </motion.div>

                            {/* Actions */}
                            {booking.status === 'completed' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-white rounded-xl shadow-lg p-6"
                                >
                                    <button
                                        onClick={() => router.visit(`/boarding-houses/${booking.boarding_house.id}/review`)}
                                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
                                    >
                                        <Star size={20} />
                                        Leave a Review
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
