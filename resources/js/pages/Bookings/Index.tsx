import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Calendar,
    CheckCircle,
    Clock,
    DollarSign,
    Eye,
    Home,
    MessageCircle,
    XCircle,
} from 'lucide-react';
import Layout from '../../layouts/Layout';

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
                className="flex h-48 items-center justify-center bg-gradient-to-r from-[#001730] to-[#002347]"
            >
                <div className="text-center">
                    <h1 className="mb-2 text-4xl font-light text-white">
                        My Bookings
                    </h1>
                    <p className="text-gray-300">
                        Track and manage your accommodation bookings
                    </p>
                </div>
            </motion.div>

            <div className="container mx-auto px-4 py-12">
                <div className="mx-auto max-w-6xl">
                    {bookings.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="rounded-xl bg-white p-12 text-center shadow-lg"
                        >
                            <Calendar
                                size={64}
                                className="mx-auto mb-4 text-gray-300"
                            />
                            <h2 className="mb-2 text-2xl font-bold text-gray-700">
                                No Bookings Yet
                            </h2>
                            <p className="mb-6 text-gray-500">
                                Start exploring boarding houses to make your
                                first booking
                            </p>
                            <button
                                onClick={() => router.visit('/boarding-houses')}
                                className="rounded-lg bg-[#ef0d50] px-6 py-3 text-white transition hover:bg-[#eb3a70]"
                            >
                                Browse Boarding Houses
                            </button>
                        </motion.div>
                    ) : (
                        <div className="space-y-6">
                            {bookings.map((booking, index) => {
                                const statusConfig =
                                    STATUS_CONFIG[booking.status];
                                const StatusIcon = statusConfig.icon;

                                return (
                                    <motion.div
                                        key={booking.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="overflow-hidden rounded-xl bg-white shadow-lg transition hover:shadow-xl"
                                    >
                                        <div className="flex flex-col md:flex-row">
                                            {/* Image */}
                                            <div className="h-48 md:h-auto md:w-64">
                                                {booking.boarding_house
                                                    .cover_image ? (
                                                    <img
                                                        src={
                                                            booking
                                                                .boarding_house
                                                                .cover_image
                                                        }
                                                        alt={
                                                            booking
                                                                .boarding_house
                                                                .name
                                                        }
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center bg-gray-200">
                                                        <Home
                                                            size={48}
                                                            className="text-gray-400"
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 p-6">
                                                <div className="mb-4 flex items-start justify-between">
                                                    <div>
                                                        <h3 className="mb-1 text-xl font-bold text-gray-800">
                                                            {
                                                                booking
                                                                    .boarding_house
                                                                    .name
                                                            }
                                                        </h3>
                                                        <p className="text-sm text-gray-600">
                                                            {
                                                                booking
                                                                    .boarding_house
                                                                    .university
                                                                    .name
                                                            }
                                                        </p>
                                                    </div>
                                                    <div
                                                        className={`flex items-center gap-2 rounded-full px-3 py-1 ${statusConfig.bgClass} ${statusConfig.textClass}`}
                                                    >
                                                        <StatusIcon size={16} />
                                                        <span className="text-sm font-semibold">
                                                            {statusConfig.label}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                                                    <div>
                                                        <p className="mb-1 text-xs text-gray-500">
                                                            Room Type
                                                        </p>
                                                        <p className="font-semibold text-gray-700">
                                                            {booking.room
                                                                ?.room_type ||
                                                                'Standard Room'}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="mb-1 text-xs text-gray-500">
                                                            Check-in
                                                        </p>
                                                        <p className="font-semibold text-gray-700">
                                                            {new Date(
                                                                booking.check_in_date,
                                                            ).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="mb-1 text-xs text-gray-500">
                                                            Check-out
                                                        </p>
                                                        <p className="font-semibold text-gray-700">
                                                            {new Date(
                                                                booking.check_out_date,
                                                            ).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                                                    <div className="flex items-center gap-2">
                                                        <DollarSign
                                                            size={20}
                                                            className="text-green-600"
                                                        />
                                                        <span className="text-2xl font-bold text-green-600">
                                                            K
                                                            {booking.total_price.toLocaleString()}
                                                        </span>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() =>
                                                                handleViewDetails(
                                                                    booking.id,
                                                                )
                                                            }
                                                            className="flex items-center gap-2 rounded-lg bg-[#ef0d50] px-4 py-2 text-white transition hover:bg-[#eb3a70]"
                                                        >
                                                            <Eye size={16} />
                                                            View Details
                                                        </button>
                                                        <button
                                                            onClick={() =>
                                                                handleContactOwner(
                                                                    booking.id,
                                                                )
                                                            }
                                                            className="flex items-center gap-2 rounded-lg border-2 border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-50"
                                                        >
                                                            <MessageCircle
                                                                size={16}
                                                            />
                                                            Message
                                                        </button>
                                                    </div>
                                                </div>

                                                {booking.special_requests && (
                                                    <div className="mt-4 rounded-lg bg-gray-50 p-3">
                                                        <p className="mb-1 text-xs text-gray-500">
                                                            Special Requests
                                                        </p>
                                                        <p className="text-sm text-gray-700">
                                                            {
                                                                booking.special_requests
                                                            }
                                                        </p>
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
