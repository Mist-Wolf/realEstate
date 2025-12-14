import { Head, router } from '@inertiajs/react';
import Layout from '../../layouts/Layout';
import { motion } from 'framer-motion';
import { Calendar, Home, DollarSign, Clock, CheckCircle, XCircle, AlertCircle, Eye, MessageCircle } from 'lucide-react';

interface Booking {
    id: number;
    check_in_date: string;
    check_out_date: string;
    total_price: number;
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
    special_requests: string | null;
    created_at: string;
    boarding_house: {
        id: number;
        name: string;
        cover_image: string | null;
        university: {
            name: string;
        };
    };
    room: {
        id: number;
        room_type: string;
        price_per_month: number;
    } | null;
}

interface BookingsIndexProps {
    auth: {
        user: any;
    };
    bookings: Booking[];
}

const STATUS_CONFIG = {
    pending: {
        label: 'Pending',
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

export default function BookingsIndex({ auth, bookings }: BookingsIndexProps) {
    const handleViewDetails = (bookingId: number) => {
        router.visit(`/bookings/${bookingId}`);
    };

    const handleContactOwner = (bookingId: number) => {
        router.visit(`/messages?booking=${bookingId}`);
    };

    return (
        <Layout auth={auth}>
            <Head title="My Bookings" />

            {/* Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-48 bg-gradient-to-r from-[#001730] to-[#002347] flex items-center justify-center"
            >
                <div className="text-center">
                    <h1 className="text-4xl text-white font-light mb-2">My Bookings</h1>
                    <p className="text-gray-300">Track and manage your accommodation bookings</p>
                </div>
            </motion.div>

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-6xl mx-auto">
                    {bookings.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-xl shadow-lg p-12 text-center"
                        >
                            <Calendar size={64} className="mx-auto text-gray-300 mb-4" />
                            <h2 className="text-2xl font-bold text-gray-700 mb-2">No Bookings Yet</h2>
                            <p className="text-gray-500 mb-6">Start exploring boarding houses to make your first booking</p>
                            <button
                                onClick={() => router.visit('/boarding-houses')}
                                className="px-6 py-3 bg-[#ef0d50] text-white rounded-lg hover:bg-[#eb3a70] transition"
                            >
                                Browse Boarding Houses
                            </button>
                        </motion.div>
                    ) : (
                        <div className="space-y-6">
                            {bookings.map((booking, index) => {
                                const statusConfig = STATUS_CONFIG[booking.status];
                                const StatusIcon = statusConfig.icon;

                                return (
                                    <motion.div
                                        key={booking.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
                                    >
                                        <div className="flex flex-col md:flex-row">
                                            {/* Image */}
                                            <div className="md:w-64 h-48 md:h-auto">
                                                {booking.boarding_house.cover_image ? (
                                                    <img
                                                        src={booking.boarding_house.cover_image}
                                                        alt={booking.boarding_house.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                                        <Home size={48} className="text-gray-400" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 p-6">
                                                <div className="flex items-start justify-between mb-4">
                                                    <div>
                                                        <h3 className="text-xl font-bold text-gray-800 mb-1">
                                                            {booking.boarding_house.name}
                                                        </h3>
                                                        <p className="text-sm text-gray-600">
                                                            {booking.boarding_house.university.name}
                                                        </p>
                                                    </div>
                                                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${statusConfig.bgClass} ${statusConfig.textClass}`}>
                                                        <StatusIcon size={16} />
                                                        <span className="text-sm font-semibold">{statusConfig.label}</span>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                                    <div>
                                                        <p className="text-xs text-gray-500 mb-1">Room Type</p>
                                                        <p className="font-semibold text-gray-700">
                                                            {booking.room?.room_type || 'Standard Room'}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-gray-500 mb-1">Check-in</p>
                                                        <p className="font-semibold text-gray-700">
                                                            {new Date(booking.check_in_date).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-gray-500 mb-1">Check-out</p>
                                                        <p className="font-semibold text-gray-700">
                                                            {new Date(booking.check_out_date).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                                    <div className="flex items-center gap-2">
                                                        <DollarSign size={20} className="text-green-600" />
                                                        <span className="text-2xl font-bold text-green-600">
                                                            K{booking.total_price.toLocaleString()}
                                                        </span>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleViewDetails(booking.id)}
                                                            className="flex items-center gap-2 px-4 py-2 bg-[#ef0d50] text-white rounded-lg hover:bg-[#eb3a70] transition"
                                                        >
                                                            <Eye size={16} />
                                                            View Details
                                                        </button>
                                                        <button
                                                            onClick={() => handleContactOwner(booking.id)}
                                                            className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                                                        >
                                                            <MessageCircle size={16} />
                                                            Message
                                                        </button>
                                                    </div>
                                                </div>

                                                {booking.special_requests && (
                                                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                                        <p className="text-xs text-gray-500 mb-1">Special Requests</p>
                                                        <p className="text-sm text-gray-700">{booking.special_requests}</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
