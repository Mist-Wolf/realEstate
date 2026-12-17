import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    AlertCircle,
    Calendar,
    CheckCircle,
    Clock,
    DollarSign,
    Eye,
    Filter,
    Home,
    User,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';
import Layout from '../../../layouts/Layout';

interface Booking {
    id: number;
    user: {
        id: number;
        name: string;
        email: string;
        phone: string | null;
    };
    boarding_house: {
        id: number;
        name: string;
    };
    room: {
        id: number;
        name: string;
        room_number: string;
    } | null;
    check_in_date: string;
    check_out_date: string;
    duration_type: 'monthly' | 'semester' | 'yearly' | 'custom';
    duration_months: number;
    monthly_rent: number;
    deposit_amount: number;
    total_amount: number;
    status:
        | 'pending'
        | 'confirmed'
        | 'deposit_paid'
        | 'active'
        | 'completed'
        | 'cancelled'
        | 'rejected';
    special_requests: string | null;
    created_at: string;
}

interface Props {
    auth: {
        user: any;
    };
    bookings: Booking[];
}

export default function AgentBookingsIndex({ auth, bookings }: Props) {
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const getStatusColor = (status: string) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
            deposit_paid: 'bg-purple-100 text-purple-800 border-purple-200',
            active: 'bg-green-100 text-green-800 border-green-200',
            completed: 'bg-gray-100 text-gray-800 border-gray-200',
            cancelled: 'bg-red-100 text-red-800 border-red-200',
            rejected: 'bg-red-100 text-red-800 border-red-200',
        };
        return (
            colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
        );
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending':
                return <AlertCircle size={18} />;
            case 'confirmed':
            case 'deposit_paid':
            case 'active':
            case 'completed':
                return <CheckCircle size={18} />;
            case 'cancelled':
            case 'rejected':
                return <XCircle size={18} />;
            default:
                return <Clock size={18} />;
        }
    };

    const filteredBookings =
        statusFilter === 'all'
            ? bookings
            : bookings.filter((b) => b.status === statusFilter);

    const statusCounts = {
        all: bookings.length,
        pending: bookings.filter((b) => b.status === 'pending').length,
        confirmed: bookings.filter((b) => b.status === 'confirmed').length,
        active: bookings.filter((b) => b.status === 'active').length,
        completed: bookings.filter((b) => b.status === 'completed').length,
        cancelled: bookings.filter((b) => b.status === 'cancelled').length,
    };

    const viewBookingDetails = (id: number) => {
        router.visit(`/agent/bookings/${id}`);
    };

    return (
        <Layout user={auth.user}>
            <Head title="Manage Bookings" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-8">
                <div className="mx-auto max-w-7xl">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="mb-2 text-4xl font-bold text-gray-800">
                            Booking Requests
                        </h1>
                        <p className="text-gray-600">
                            Manage booking requests for your boarding houses
                        </p>
                    </motion.div>

                    {/* Status Filter Tabs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 rounded-xl bg-white p-4 shadow-lg"
                    >
                        <div className="mb-4 flex items-center gap-2">
                            <Filter size={20} className="text-gray-600" />
                            <span className="font-semibold text-gray-700">
                                Filter by Status:
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {[
                                {
                                    value: 'all',
                                    label: 'All Bookings',
                                    count: statusCounts.all,
                                },
                                {
                                    value: 'pending',
                                    label: 'Pending',
                                    count: statusCounts.pending,
                                },
                                {
                                    value: 'confirmed',
                                    label: 'Confirmed',
                                    count: statusCounts.confirmed,
                                },
                                {
                                    value: 'active',
                                    label: 'Active',
                                    count: statusCounts.active,
                                },
                                {
                                    value: 'completed',
                                    label: 'Completed',
                                    count: statusCounts.completed,
                                },
                                {
                                    value: 'cancelled',
                                    label: 'Cancelled',
                                    count: statusCounts.cancelled,
                                },
                            ].map((filter) => (
                                <button
                                    key={filter.value}
                                    onClick={() =>
                                        setStatusFilter(filter.value)
                                    }
                                    className={`rounded-lg px-4 py-2 font-semibold transition ${
                                        statusFilter === filter.value
                                            ? 'bg-[#ef0d50] text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {filter.label}
                                    <span className="ml-2 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                                        {filter.count}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Bookings List */}
                    {filteredBookings.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="rounded-xl bg-white p-12 text-center shadow-lg"
                        >
                            <Calendar
                                size={64}
                                className="mx-auto mb-4 text-gray-300"
                            />
                            <h2 className="mb-2 text-2xl font-bold text-gray-800">
                                No {statusFilter !== 'all' ? statusFilter : ''}{' '}
                                bookings
                            </h2>
                            <p className="text-gray-600">
                                {statusFilter === 'pending'
                                    ? "You don't have any pending booking requests at the moment."
                                    : 'No bookings found for this filter.'}
                            </p>
                        </motion.div>
                    ) : (
                        <div className="space-y-4">
                            {filteredBookings.map((booking, index) => (
                                <motion.div
                                    key={booking.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="rounded-xl bg-white p-6 shadow-lg transition hover:shadow-xl"
                                >
                                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                                        {/* Left Section */}
                                        <div className="flex-1">
                                            <div className="mb-3 flex items-start justify-between">
                                                <div>
                                                    <h3 className="mb-1 text-xl font-bold text-gray-800">
                                                        {
                                                            booking
                                                                .boarding_house
                                                                .name
                                                        }
                                                    </h3>
                                                    {booking.room && (
                                                        <p className="flex items-center gap-2 text-sm text-gray-600">
                                                            <Home size={16} />
                                                            Room:{' '}
                                                            {booking.room
                                                                .name ||
                                                                booking.room
                                                                    .room_number}
                                                        </p>
                                                    )}
                                                </div>
                                                <div
                                                    className={`flex items-center gap-2 rounded-full border px-3 py-1 ${getStatusColor(booking.status)}`}
                                                >
                                                    {getStatusIcon(
                                                        booking.status,
                                                    )}
                                                    <span className="text-sm font-semibold capitalize">
                                                        {booking.status.replace(
                                                            '_',
                                                            ' ',
                                                        )}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Guest Info */}
                                            <div className="mb-4 grid gap-4 md:grid-cols-2">
                                                <div className="flex items-center gap-2 text-gray-700">
                                                    <User
                                                        size={18}
                                                        className="text-gray-500"
                                                    />
                                                    <div>
                                                        <p className="font-semibold">
                                                            {booking.user.name}
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            {booking.user.email}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 text-gray-700">
                                                    <Calendar
                                                        size={18}
                                                        className="text-gray-500"
                                                    />
                                                    <div>
                                                        <p className="text-sm">
                                                            <span className="font-semibold">
                                                                Check-in:
                                                            </span>{' '}
                                                            {new Date(
                                                                booking.check_in_date,
                                                            ).toLocaleDateString()}
                                                        </p>
                                                        <p className="text-sm">
                                                            <span className="font-semibold">
                                                                Duration:
                                                            </span>{' '}
                                                            {
                                                                booking.duration_months
                                                            }{' '}
                                                            months (
                                                            {
                                                                booking.duration_type
                                                            }
                                                            )
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Financial Info */}
                                            <div className="flex flex-wrap gap-4 text-sm">
                                                <div className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2">
                                                    <DollarSign
                                                        size={16}
                                                        className="text-green-600"
                                                    />
                                                    <span className="text-gray-600">
                                                        Monthly Rent:
                                                    </span>
                                                    <span className="font-bold text-green-700">
                                                        K
                                                        {booking.monthly_rent.toLocaleString()}
                                                    </span>
                                                </div>
                                                {booking.deposit_amount > 0 && (
                                                    <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2">
                                                        <span className="text-gray-600">
                                                            Deposit:
                                                        </span>
                                                        <span className="font-bold text-blue-700">
                                                            K
                                                            {booking.deposit_amount.toLocaleString()}
                                                        </span>
                                                    </div>
                                                )}
                                                <div className="flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2">
                                                    <span className="text-gray-600">
                                                        Total:
                                                    </span>
                                                    <span className="font-bold text-purple-700">
                                                        K
                                                        {booking.total_amount.toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Special Requests */}
                                            {booking.special_requests && (
                                                <div className="mt-4 rounded border-l-4 border-yellow-400 bg-yellow-50 p-3">
                                                    <p className="text-sm text-gray-700">
                                                        <span className="font-semibold">
                                                            Special Requests:
                                                        </span>{' '}
                                                        {
                                                            booking.special_requests
                                                        }
                                                    </p>
                                                </div>
                                            )}

                                            {/* Booking Date */}
                                            <p className="mt-3 text-xs text-gray-500">
                                                Requested on{' '}
                                                {new Date(
                                                    booking.created_at,
                                                ).toLocaleDateString()}{' '}
                                                at{' '}
                                                {new Date(
                                                    booking.created_at,
                                                ).toLocaleTimeString()}
                                            </p>
                                        </div>

                                        {/* Right Section - Actions */}
                                        <div className="flex gap-2 lg:flex-col">
                                            <button
                                                onClick={() =>
                                                    viewBookingDetails(
                                                        booking.id,
                                                    )
                                                }
                                                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#ef0d50] px-6 py-3 font-semibold text-white transition hover:bg-[#d00b45] lg:w-40"
                                            >
                                                <Eye size={18} />
                                                View Details
                                            </button>
                                            {booking.status === 'pending' && (
                                                <div className="flex flex-1 flex-col gap-2 lg:w-40">
                                                    <button
                                                        onClick={() => {
                                                            router.post(
                                                                `/bookings/${booking.id}/confirm`,
                                                                {},
                                                                {
                                                                    onSuccess:
                                                                        () => {
                                                                            router.reload(
                                                                                {
                                                                                    only: [
                                                                                        'bookings',
                                                                                    ],
                                                                                },
                                                                            );
                                                                        },
                                                                },
                                                            );
                                                        }}
                                                        className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-600"
                                                    >
                                                        Confirm
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            viewBookingDetails(
                                                                booking.id,
                                                            )
                                                        }
                                                        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
