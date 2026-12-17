import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Calendar,
    CheckCircle,
    Clock,
    DollarSign,
    Filter,
    Search,
} from 'lucide-react';
import { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

interface Booking {
    id: number;
    user_name: string;
    user_email: string;
    boarding_house: string;
    room_number: string;
    check_in_date: string;
    check_out_date: string;
    duration_months: number;
    monthly_rent: string;
    total_amount: string;
    status: string;
    created_at: string;
}

interface Stats {
    total_bookings: number;
    pending: number;
    confirmed: number;
    active: number;
    completed: number;
    cancelled: number;
    total_revenue: number;
}

interface BookingsListProps {
    bookings: Booking[];
    stats: Stats;
}

export default function BookingsList({ bookings, stats }: BookingsListProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const handleStatusChange = (bookingId: number, newStatus: string) => {
        if (
            confirm(
                `Are you sure you want to change this booking status to ${newStatus}?`,
            )
        ) {
            router.put(`/admin/bookings/${bookingId}/status`, {
                status: newStatus,
            });
        }
    };

    const filteredBookings = bookings.filter((booking) => {
        const matchesSearch =
            booking.user_name
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            booking.boarding_house
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            booking.user_email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus =
            statusFilter === 'all' || booking.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
            confirmed: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
            deposit_paid:
                'bg-purple-500/20 text-purple-300 border-purple-500/30',
            active: 'bg-green-500/20 text-green-300 border-green-500/30',
            completed: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
            cancelled: 'bg-red-500/20 text-red-300 border-red-500/30',
            rejected: 'bg-red-500/20 text-red-300 border-red-500/30',
        };
        return (
            colors[status] || 'bg-gray-500/20 text-gray-300 border-gray-500/30'
        );
    };

    return (
        <AdminLayout>
            <Head title="Bookings Management" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h3 className="text-3xl font-bold text-white">
                    Bookings Management
                </h3>
                <p className="mt-1 text-gray-400">
                    Monitor and manage all platform bookings
                </p>
            </motion.div>

            {/* Stats Cards */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/20 to-blue-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-blue-500 p-3">
                            <Calendar className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {stats.total_bookings}
                            </p>
                            <p className="text-sm text-gray-300">
                                Total Bookings
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-green-500/30 bg-gradient-to-br from-green-500/20 to-green-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-green-500 p-3">
                            <CheckCircle className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {stats.active}
                            </p>
                            <p className="text-sm text-gray-300">
                                Active Bookings
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-yellow-500/30 bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-yellow-500 p-3">
                            <Clock className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {stats.pending}
                            </p>
                            <p className="text-sm text-gray-300">
                                Pending Approval
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#0a4d68]/20 to-[#001730]/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-gradient-to-r from-[#0a4d68] to-[#001730] p-3">
                            <DollarSign className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                ${stats.total_revenue.toFixed(0)}
                            </p>
                            <p className="text-sm text-gray-300">
                                Total Revenue
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-6 flex flex-wrap items-center gap-4"
            >
                <div className="relative min-w-[300px] flex-1">
                    <Search
                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                        size={18}
                    />
                    <input
                        type="text"
                        placeholder="Search bookings..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-white placeholder-gray-400 focus:ring-2 focus:ring-[#0a4d68] focus:outline-none"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Filter size={18} className="text-gray-400" />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white focus:ring-2 focus:ring-[#0a4d68] focus:outline-none"
                    >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="deposit_paid">Deposit Paid</option>
                        <option value="active">Active</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
            </motion.div>

            {/* Bookings Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="overflow-hidden rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 shadow-2xl backdrop-blur-xl"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#0a4d68] to-[#001730]">
                            <tr>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    ID
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Student
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Boarding House
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Room
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Duration
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Amount
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-center font-semibold text-white">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredBookings.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={8}
                                        className="px-6 py-12 text-center text-gray-400"
                                    >
                                        No bookings found
                                    </td>
                                </tr>
                            ) : (
                                filteredBookings.map((booking, index) => (
                                    <motion.tr
                                        key={booking.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="transition-colors hover:bg-white/5"
                                    >
                                        <td className="px-6 py-4 text-gray-300">
                                            #{booking.id}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-medium text-white">
                                                    {booking.user_name}
                                                </span>
                                                <span className="text-sm text-gray-400">
                                                    {booking.user_email}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-white">
                                            {booking.boarding_house}
                                        </td>
                                        <td className="px-6 py-4 text-gray-300">
                                            {booking.room_number}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col text-sm">
                                                <span className="text-white">
                                                    {booking.duration_months}{' '}
                                                    months
                                                </span>
                                                <span className="text-gray-400">
                                                    {booking.check_in_date}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-green-400">
                                                    ${booking.total_amount}
                                                </span>
                                                <span className="text-sm text-gray-400">
                                                    ${booking.monthly_rent}/mo
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusColor(booking.status)}`}
                                            >
                                                {booking.status.replace(
                                                    '_',
                                                    ' ',
                                                )}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={booking.status}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        booking.id,
                                                        e.target.value,
                                                    )
                                                }
                                                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-white focus:ring-2 focus:ring-[#0a4d68] focus:outline-none"
                                            >
                                                <option value="pending">
                                                    Pending
                                                </option>
                                                <option value="confirmed">
                                                    Confirmed
                                                </option>
                                                <option value="deposit_paid">
                                                    Deposit Paid
                                                </option>
                                                <option value="active">
                                                    Active
                                                </option>
                                                <option value="completed">
                                                    Completed
                                                </option>
                                                <option value="cancelled">
                                                    Cancelled
                                                </option>
                                                <option value="rejected">
                                                    Rejected
                                                </option>
                                            </select>
                                        </td>
                                    </motion.tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {/* Summary Stats */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4"
            >
                <div className="rounded-xl border border-yellow-500/30 bg-gradient-to-r from-yellow-500/20 to-yellow-600/10 p-4">
                    <p className="text-sm text-gray-300">Pending</p>
                    <p className="text-2xl font-bold text-white">
                        {stats.pending}
                    </p>
                </div>
                <div className="rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-500/20 to-blue-600/10 p-4">
                    <p className="text-sm text-gray-300">Confirmed</p>
                    <p className="text-2xl font-bold text-white">
                        {stats.confirmed}
                    </p>
                </div>
                <div className="rounded-xl border border-green-500/30 bg-gradient-to-r from-green-500/20 to-green-600/10 p-4">
                    <p className="text-sm text-gray-300">Completed</p>
                    <p className="text-2xl font-bold text-white">
                        {stats.completed}
                    </p>
                </div>
                <div className="rounded-xl border border-red-500/30 bg-gradient-to-r from-red-500/20 to-red-600/10 p-4">
                    <p className="text-sm text-gray-300">Cancelled</p>
                    <p className="text-2xl font-bold text-white">
                        {stats.cancelled}
                    </p>
                </div>
            </motion.div>
        </AdminLayout>
    );
}
