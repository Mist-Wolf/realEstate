import { Head, router } from '@inertiajs/react';
import { Calendar, DollarSign, TrendingUp, Users, Filter, Search, CheckCircle, Clock, XCircle } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import { motion } from 'framer-motion';
import { useState } from 'react';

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
        if (confirm(`Are you sure you want to change this booking status to ${newStatus}?`)) {
            router.put(`/admin/bookings/${bookingId}/status`, { status: newStatus });
        }
    };

    const filteredBookings = bookings.filter((booking) => {
        const matchesSearch =
            booking.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.boarding_house.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.user_email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
            confirmed: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
            deposit_paid: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
            active: 'bg-green-500/20 text-green-300 border-green-500/30',
            completed: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
            cancelled: 'bg-red-500/20 text-red-300 border-red-500/30',
            rejected: 'bg-red-500/20 text-red-300 border-red-500/30',
        };
        return colors[status] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    };

    return (
        <AdminLayout>
            <Head title="Bookings Management" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h3 className="text-3xl font-bold text-white">Bookings Management</h3>
                <p className="text-gray-400 mt-1">Monitor and manage all platform bookings</p>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-500 rounded-xl">
                            <Calendar className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">{stats.total_bookings}</p>
                            <p className="text-gray-300 text-sm">Total Bookings</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-xl rounded-2xl p-6 border border-green-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-500 rounded-xl">
                            <CheckCircle className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">{stats.active}</p>
                            <p className="text-gray-300 text-sm">Active Bookings</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 backdrop-blur-xl rounded-2xl p-6 border border-yellow-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-yellow-500 rounded-xl">
                            <Clock className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">{stats.pending}</p>
                            <p className="text-gray-300 text-sm">Pending Approval</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-gradient-to-br from-[#0a4d68]/20 to-[#001730]/10 backdrop-blur-xl rounded-2xl p-6 border border-[#0a4d68]/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-gradient-to-r from-[#0a4d68] to-[#001730] rounded-xl">
                            <DollarSign className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">${stats.total_revenue.toFixed(0)}</p>
                            <p className="text-gray-300 text-sm">Total Revenue</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-6 flex flex-wrap gap-4 items-center"
            >
                <div className="relative flex-1 min-w-[300px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search bookings..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0a4d68]"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Filter size={18} className="text-gray-400" />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#0a4d68]"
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
                className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-[#0a4d68]/30"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#0a4d68] to-[#001730]">
                            <tr>
                                <th className="px-6 py-4 text-left text-white font-semibold">ID</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Student</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Boarding House</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Room</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Duration</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Amount</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Status</th>
                                <th className="px-6 py-4 text-center text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredBookings.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-6 py-12 text-center text-gray-400">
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
                                        className="hover:bg-white/5 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-gray-300">#{booking.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-white font-medium">{booking.user_name}</span>
                                                <span className="text-sm text-gray-400">{booking.user_email}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-white">{booking.boarding_house}</td>
                                        <td className="px-6 py-4 text-gray-300">{booking.room_number}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col text-sm">
                                                <span className="text-white">{booking.duration_months} months</span>
                                                <span className="text-gray-400">{booking.check_in_date}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-green-400 font-semibold">${booking.total_amount}</span>
                                                <span className="text-sm text-gray-400">${booking.monthly_rent}/mo</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(booking.status)}`}>
                                                {booking.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={booking.status}
                                                onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                                                className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0a4d68]"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="confirmed">Confirmed</option>
                                                <option value="deposit_paid">Deposit Paid</option>
                                                <option value="active">Active</option>
                                                <option value="completed">Completed</option>
                                                <option value="cancelled">Cancelled</option>
                                                <option value="rejected">Rejected</option>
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
                className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
            >
                <div className="bg-gradient-to-r from-yellow-500/20 to-yellow-600/10 border border-yellow-500/30 p-4 rounded-xl">
                    <p className="text-sm text-gray-300">Pending</p>
                    <p className="text-2xl font-bold text-white">{stats.pending}</p>
                </div>
                <div className="bg-gradient-to-r from-blue-500/20 to-blue-600/10 border border-blue-500/30 p-4 rounded-xl">
                    <p className="text-sm text-gray-300">Confirmed</p>
                    <p className="text-2xl font-bold text-white">{stats.confirmed}</p>
                </div>
                <div className="bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/30 p-4 rounded-xl">
                    <p className="text-sm text-gray-300">Completed</p>
                    <p className="text-2xl font-bold text-white">{stats.completed}</p>
                </div>
                <div className="bg-gradient-to-r from-red-500/20 to-red-600/10 border border-red-500/30 p-4 rounded-xl">
                    <p className="text-sm text-gray-300">Cancelled</p>
                    <p className="text-2xl font-bold text-white">{stats.cancelled}</p>
                </div>
            </motion.div>
        </AdminLayout>
    );
}
