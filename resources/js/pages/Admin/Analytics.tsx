import { Head } from '@inertiajs/react';
import { DollarSign, TrendingUp, Users, Calendar, Star, Building, BarChart3 } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import { motion } from 'framer-motion';

interface Stats {
    total_revenue: number;
    monthly_revenue: number;
    total_bookings: number;
    monthly_bookings: number;
    total_users: number;
    monthly_users: number;
    total_properties: number;
    total_boarding_houses: number;
    total_reviews: number;
    average_rating: number;
}

interface TrendData {
    month: string;
    count: number;
    revenue?: number;
}

interface BoardingHouse {
    name: string;
    bookings_count: number;
    average_rating: number;
}

interface AnalyticsProps {
    stats: Stats;
    bookingTrends: TrendData[];
    userTrends: TrendData[];
    topBoardingHouses: BoardingHouse[];
}

export default function Analytics({ stats, bookingTrends, userTrends, topBoardingHouses }: AnalyticsProps) {
    return (
        <AdminLayout>
            <Head title="Analytics Dashboard" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h3 className="text-3xl font-bold text-white">Analytics Dashboard</h3>
                <p className="text-gray-400 mt-1">Track platform performance and trends</p>
            </motion.div>

            {/* Revenue Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-xl rounded-2xl p-6 border border-green-500/30"
                >
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-green-500 rounded-xl">
                            <DollarSign className="text-white" size={24} />
                        </div>
                        <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded-full text-xs font-semibold">Total</span>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">${stats.total_revenue.toFixed(2)}</p>
                    <p className="text-gray-300 text-sm">Total Revenue</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30"
                >
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-blue-500 rounded-xl">
                            <TrendingUp className="text-white" size={24} />
                        </div>
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold">This Month</span>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">${stats.monthly_revenue.toFixed(2)}</p>
                    <p className="text-gray-300 text-sm">Monthly Revenue</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30"
                >
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-purple-500 rounded-xl">
                            <Calendar className="text-white" size={24} />
                        </div>
                        <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-semibold">
                            +{((stats.monthly_bookings / stats.total_bookings) * 100).toFixed(0)}%
                        </span>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">{stats.total_bookings}</p>
                    <p className="text-gray-300 text-sm">Total Bookings</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 backdrop-blur-xl rounded-2xl p-6 border border-yellow-500/30"
                >
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-yellow-500 rounded-xl">
                            <Star className="text-white" size={24} />
                        </div>
                        <span className="px-2 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-xs font-semibold">
                            {stats.total_reviews} reviews
                        </span>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">{stats.average_rating.toFixed(1)}</p>
                    <p className="text-gray-300 text-sm">Average Rating</p>
                </motion.div>
            </div>

            {/* Platform Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl p-6 border border-[#0a4d68]/30"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-gradient-to-r from-[#0a4d68] to-[#001730] rounded-xl">
                            <Users className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{stats.total_users}</p>
                            <p className="text-gray-300 text-sm">Total Users</p>
                        </div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <p className="text-sm text-gray-400">This Month</p>
                        <p className="text-xl font-bold text-white">{stats.monthly_users}</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl p-6 border border-[#0a4d68]/30"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-gradient-to-r from-[#0a4d68] to-[#001730] rounded-xl">
                            <Building className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{stats.total_properties}</p>
                            <p className="text-gray-300 text-sm">Properties</p>
                        </div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <p className="text-sm text-gray-400">Boarding Houses</p>
                        <p className="text-xl font-bold text-white">{stats.total_boarding_houses}</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl p-6 border border-[#0a4d68]/30"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-gradient-to-r from-[#0a4d68] to-[#001730] rounded-xl">
                            <Calendar className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{stats.monthly_bookings}</p>
                            <p className="text-gray-300 text-sm">Monthly Bookings</p>
                        </div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <p className="text-sm text-gray-400">Growth Rate</p>
                        <p className="text-xl font-bold text-green-400">
                            +{((stats.monthly_bookings / stats.total_bookings) * 100).toFixed(1)}%
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Trends Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl p-6 border border-[#0a4d68]/30"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <BarChart3 className="text-[#0a4d68]" size={24} />
                        <h4 className="text-xl font-bold text-white">Booking Trends</h4>
                    </div>
                    <div className="space-y-4">
                        {bookingTrends.map((trend, index) => {
                            const maxCount = Math.max(...bookingTrends.map((t) => t.count));
                            const percentage = (trend.count / maxCount) * 100;
                            return (
                                <div key={index} className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-400">{trend.month}</span>
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm font-semibold text-white">{trend.count} bookings</span>
                                            <span className="text-sm font-semibold text-green-400">
                                                ${trend.revenue?.toFixed(0) || 0}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${percentage}%` }}
                                            transition={{ delay: index * 0.1 + 0.8 }}
                                            className="h-full bg-gradient-to-r from-[#0a4d68] to-[#4ad7d1] rounded-full"
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl p-6 border border-[#0a4d68]/30"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <Users className="text-[#0a4d68]" size={24} />
                        <h4 className="text-xl font-bold text-white">User Registration Trends</h4>
                    </div>
                    <div className="space-y-4">
                        {userTrends.map((trend, index) => {
                            const maxCount = Math.max(...userTrends.map((t) => t.count));
                            const percentage = (trend.count / maxCount) * 100;
                            return (
                                <div key={index} className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-400">{trend.month}</span>
                                        <span className="text-sm font-semibold text-white">{trend.count} users</span>
                                    </div>
                                    <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${percentage}%` }}
                                            transition={{ delay: index * 0.1 + 0.9 }}
                                            className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>

            {/* Top Performing Boarding Houses */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl p-6 border border-[#0a4d68]/30"
            >
                <div className="flex items-center gap-2 mb-6">
                    <Star className="text-[#0a4d68]" size={24} />
                    <h4 className="text-xl font-bold text-white">Top Performing Boarding Houses</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {topBoardingHouses.map((bh, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 + 1.1 }}
                            className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-2xl font-bold text-[#0a4d68]">#{index + 1}</span>
                                <div className="flex items-center gap-1">
                                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                                    <span className="text-sm font-semibold text-white">{bh.average_rating.toFixed(1)}</span>
                                </div>
                            </div>
                            <p className="text-white font-semibold mb-2 text-sm">{bh.name}</p>
                            <p className="text-gray-400 text-xs">{bh.bookings_count} bookings</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </AdminLayout>
    );
}
