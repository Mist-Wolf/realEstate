import { Head, router, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    AlertCircle,
    ArrowLeft,
    Calendar,
    CheckCircle,
    Clock,
    DollarSign,
    FileText,
    Home,
    Mail,
    MessageCircle,
    Phone,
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
        address: string | null;
    };
    room: {
        id: number;
        name: string;
        room_number: string;
        type: string;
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
    cancellation_reason: string | null;
    owner_notes: string | null;
    created_at: string;
    updated_at: string;
}

interface Props {
    auth: {
        user: any;
    };
    booking: Booking;
}

export default function AgentBookingDetail({ auth, booking }: Props) {
    const [showRejectModal, setShowRejectModal] = useState(false);

    const {
        data: rejectData,
        setData: setRejectData,
        post: postReject,
        processing: rejectProcessing,
    } = useForm({
        reason: '',
    });

    const getStatusColor = (status: string) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
            confirmed: 'bg-blue-100 text-blue-800 border-blue-300',
            deposit_paid: 'bg-purple-100 text-purple-800 border-purple-300',
            active: 'bg-green-100 text-green-800 border-green-300',
            completed: 'bg-gray-100 text-gray-800 border-gray-300',
            cancelled: 'bg-red-100 text-red-800 border-red-300',
            rejected: 'bg-red-100 text-red-800 border-red-300',
        };
        return (
            colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
        );
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending':
                return <AlertCircle size={24} />;
            case 'confirmed':
            case 'deposit_paid':
            case 'active':
            case 'completed':
                return <CheckCircle size={24} />;
            case 'cancelled':
            case 'rejected':
                return <XCircle size={24} />;
            default:
                return <Clock size={24} />;
        }
    };

    const confirmBooking = () => {
        if (confirm('Confirm this booking? The guest will be notified.')) {
            router.post(
                `/bookings/${booking.id}/confirm`,
                {},
                {
                    onSuccess: () => {
                        alert('Booking confirmed successfully!');
                    },
                },
            );
        }
    };

    const handleReject = (e: React.FormEvent) => {
        e.preventDefault();
        postReject(`/bookings/${booking.id}/reject`, {
            onSuccess: () => {
                setShowRejectModal(false);
                alert('Booking rejected. The guest has been notified.');
            },
        });
    };

    const startConversation = () => {
        router.visit(
            `/conversations?boarding_house_id=${booking.boarding_house.id}&user_id=${booking.user.id}`,
        );
    };

    return (
        <Layout user={auth.user}>
            <Head title={`Booking #${booking.id}`} />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-8">
                <div className="mx-auto max-w-5xl">
                    {/* Back Button */}
                    <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => router.visit('/agent/bookings')}
                        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-800"
                    >
                        <ArrowLeft size={20} />
                        Back to Bookings
                    </motion.button>

                    {/* Header with Status */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 rounded-xl bg-white p-6 shadow-lg"
                    >
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <h1 className="mb-2 text-3xl font-bold text-gray-800">
                                    Booking #{booking.id}
                                </h1>
                                <p className="text-gray-600">
                                    Submitted on{' '}
                                    {new Date(
                                        booking.created_at,
                                    ).toLocaleDateString()}{' '}
                                    at{' '}
                                    {new Date(
                                        booking.created_at,
                                    ).toLocaleTimeString()}
                                </p>
                            </div>
                            <div
                                className={`flex items-center gap-3 rounded-xl border-2 px-6 py-3 ${getStatusColor(booking.status)}`}
                            >
                                {getStatusIcon(booking.status)}
                                <span className="text-lg font-bold capitalize">
                                    {booking.status.replace('_', ' ')}
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid gap-6 lg:grid-cols-3">
                        {/* Main Content */}
                        <div className="space-y-6 lg:col-span-2">
                            {/* Guest Information */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="rounded-xl bg-white p-6 shadow-lg"
                            >
                                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-800">
                                    <User className="text-[#ef0d50]" />
                                    Guest Information
                                </h2>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                                        <User
                                            size={20}
                                            className="text-gray-500"
                                        />
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Full Name
                                            </p>
                                            <p className="font-semibold text-gray-800">
                                                {booking.user.name}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                                        <Mail
                                            size={20}
                                            className="text-gray-500"
                                        />
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Email
                                            </p>
                                            <p className="font-semibold text-gray-800">
                                                {booking.user.email}
                                            </p>
                                        </div>
                                    </div>
                                    {booking.user.phone && (
                                        <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                                            <Phone
                                                size={20}
                                                className="text-gray-500"
                                            />
                                            <div>
                                                <p className="text-sm text-gray-500">
                                                    Phone
                                                </p>
                                                <p className="font-semibold text-gray-800">
                                                    {booking.user.phone}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                    <button
                                        onClick={startConversation}
                                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-3 text-white transition hover:bg-blue-600"
                                    >
                                        <MessageCircle size={20} />
                                        Send Message
                                    </button>
                                </div>
                            </motion.div>

                            {/* Booking Details */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="rounded-xl bg-white p-6 shadow-lg"
                            >
                                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-800">
                                    <Home className="text-[#ef0d50]" />
                                    Booking Details
                                </h2>
                                <div className="space-y-4">
                                    <div>
                                        <p className="mb-1 text-sm text-gray-500">
                                            Boarding House
                                        </p>
                                        <p className="text-lg font-semibold text-gray-800">
                                            {booking.boarding_house.name}
                                        </p>
                                        {booking.boarding_house.address && (
                                            <p className="text-sm text-gray-600">
                                                {booking.boarding_house.address}
                                            </p>
                                        )}
                                    </div>

                                    {booking.room && (
                                        <div className="rounded-lg bg-blue-50 p-4">
                                            <p className="mb-1 text-sm text-gray-600">
                                                Room Details
                                            </p>
                                            <p className="font-semibold text-gray-800">
                                                {booking.room.name ||
                                                    `Room ${booking.room.room_number}`}
                                            </p>
                                            <p className="text-sm text-gray-600 capitalize">
                                                Type: {booking.room.type}
                                            </p>
                                        </div>
                                    )}

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="rounded-lg bg-gray-50 p-4">
                                            <div className="mb-2 flex items-center gap-2">
                                                <Calendar
                                                    size={18}
                                                    className="text-gray-500"
                                                />
                                                <p className="text-sm text-gray-600">
                                                    Check-in Date
                                                </p>
                                            </div>
                                            <p className="font-semibold text-gray-800">
                                                {new Date(
                                                    booking.check_in_date,
                                                ).toLocaleDateString('en-US', {
                                                    weekday: 'long',
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric',
                                                })}
                                            </p>
                                        </div>
                                        <div className="rounded-lg bg-gray-50 p-4">
                                            <div className="mb-2 flex items-center gap-2">
                                                <Clock
                                                    size={18}
                                                    className="text-gray-500"
                                                />
                                                <p className="text-sm text-gray-600">
                                                    Duration
                                                </p>
                                            </div>
                                            <p className="font-semibold text-gray-800">
                                                {booking.duration_months} months
                                                ({booking.duration_type})
                                            </p>
                                        </div>
                                    </div>

                                    {booking.special_requests && (
                                        <div className="rounded border-l-4 border-yellow-400 bg-yellow-50 p-4">
                                            <div className="mb-2 flex items-start gap-2">
                                                <FileText
                                                    size={18}
                                                    className="mt-0.5 text-yellow-600"
                                                />
                                                <p className="font-semibold text-gray-800">
                                                    Special Requests
                                                </p>
                                            </div>
                                            <p className="text-gray-700">
                                                {booking.special_requests}
                                            </p>
                                        </div>
                                    )}

                                    {booking.owner_notes && (
                                        <div className="rounded border-l-4 border-purple-400 bg-purple-50 p-4">
                                            <div className="mb-2 flex items-start gap-2">
                                                <FileText
                                                    size={18}
                                                    className="mt-0.5 text-purple-600"
                                                />
                                                <p className="font-semibold text-gray-800">
                                                    Your Notes
                                                </p>
                                            </div>
                                            <p className="text-gray-700">
                                                {booking.owner_notes}
                                            </p>
                                        </div>
                                    )}

                                    {booking.cancellation_reason && (
                                        <div className="rounded border-l-4 border-red-400 bg-red-50 p-4">
                                            <div className="mb-2 flex items-start gap-2">
                                                <XCircle
                                                    size={18}
                                                    className="mt-0.5 text-red-600"
                                                />
                                                <p className="font-semibold text-gray-800">
                                                    Cancellation Reason
                                                </p>
                                            </div>
                                            <p className="text-gray-700">
                                                {booking.cancellation_reason}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Financial Summary */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                className="sticky top-6 rounded-xl bg-white p-6 shadow-lg"
                            >
                                <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-800">
                                    <DollarSign className="text-green-600" />
                                    Financial Summary
                                </h2>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between border-b pb-2">
                                        <span className="text-gray-600">
                                            Monthly Rent
                                        </span>
                                        <span className="font-semibold text-gray-800">
                                            K
                                            {booking.monthly_rent.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between border-b pb-2">
                                        <span className="text-gray-600">
                                            Duration
                                        </span>
                                        <span className="font-semibold text-gray-800">
                                            {booking.duration_months} months
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between border-b pb-2">
                                        <span className="text-gray-600">
                                            Subtotal
                                        </span>
                                        <span className="font-semibold text-gray-800">
                                            K
                                            {(
                                                booking.monthly_rent *
                                                booking.duration_months
                                            ).toLocaleString()}
                                        </span>
                                    </div>
                                    {booking.deposit_amount > 0 && (
                                        <div className="flex items-center justify-between border-b pb-2">
                                            <span className="text-gray-600">
                                                Deposit
                                            </span>
                                            <span className="font-semibold text-gray-800">
                                                K
                                                {booking.deposit_amount.toLocaleString()}
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex items-center justify-between pt-2">
                                        <span className="text-lg font-bold text-gray-800">
                                            Total Amount
                                        </span>
                                        <span className="text-2xl font-bold text-green-600">
                                            K
                                            {booking.total_amount.toLocaleString()}
                                        </span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                {booking.status === 'pending' && (
                                    <div className="mt-6 space-y-3">
                                        <button
                                            onClick={confirmBooking}
                                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-500 px-6 py-3 font-semibold text-white transition hover:bg-green-600"
                                        >
                                            <CheckCircle size={20} />
                                            Confirm Booking
                                        </button>
                                        <button
                                            onClick={() =>
                                                setShowRejectModal(true)
                                            }
                                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-500 px-6 py-3 font-semibold text-white transition hover:bg-red-600"
                                        >
                                            <XCircle size={20} />
                                            Reject Booking
                                        </button>
                                    </div>
                                )}

                                {booking.status === 'confirmed' && (
                                    <div className="mt-6 rounded-lg bg-blue-50 p-4">
                                        <p className="text-sm text-blue-800">
                                            ✓ Booking confirmed. Waiting for
                                            deposit payment.
                                        </p>
                                    </div>
                                )}

                                {booking.status === 'active' && (
                                    <div className="mt-6 rounded-lg bg-green-50 p-4">
                                        <p className="text-sm text-green-800">
                                            ✓ Active booking. Guest is currently
                                            occupying the room.
                                        </p>
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reject Modal */}
            {showRejectModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
                    >
                        <h3 className="mb-4 text-2xl font-bold text-gray-800">
                            Reject Booking
                        </h3>
                        <p className="mb-4 text-gray-600">
                            Please provide a reason for rejecting this booking.
                            The guest will be notified.
                        </p>
                        <form onSubmit={handleReject}>
                            <textarea
                                value={rejectData.reason}
                                onChange={(e) =>
                                    setRejectData('reason', e.target.value)
                                }
                                placeholder="Enter reason for rejection..."
                                rows={4}
                                required
                                className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                            />
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowRejectModal(false)}
                                    className="flex-1 rounded-lg bg-gray-200 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-300"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={rejectProcessing}
                                    className="flex-1 rounded-lg bg-red-500 px-6 py-3 font-semibold text-white transition hover:bg-red-600 disabled:opacity-50"
                                >
                                    {rejectProcessing
                                        ? 'Rejecting...'
                                        : 'Reject Booking'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </Layout>
    );
}
