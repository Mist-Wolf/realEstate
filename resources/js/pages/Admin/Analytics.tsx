import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    BarChart3,
    Building,
    Calendar,
    DollarSign,
    Star,
    TrendingUp,
    Users,
} from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';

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

export default function Analytics({
    stats,
    bookingTrends,
    userTrends,
    topBoardingHouses,
}: AnalyticsProps) {
    return (
        <AdminLayout>
            <Head title="Analytics Dashboard" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h3 className="text-3xl font-bold text-white">
                    Analytics Dashboard
                </h3>
                <p className="mt-1 text-gray-400">
                    Track platform performance and trends
                </p>
            </motion.div>

            {/* Revenue Stats */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-green-500/30 bg-gradient-to-br from-green-500/20 to-green-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="mb-4 flex items-start justify-between">
                        <div className="rounded-xl bg-green-500 p-3">
                            <DollarSign className="text-white" size={24} />
                        </div>
                        <span className="rounded-full bg-green-500/20 px-2 py-1 text-xs font-semibold text-green-300">
                            Total
                        </span>
                    </div>
                    <p className="mb-1 text-3xl font-bold text-white">
                        ${stats.total_revenue.toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-300">Total Revenue</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/20 to-blue-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="mb-4 flex items-start justify-between">
                        <div className="rounded-xl bg-blue-500 p-3">
                            <TrendingUp className="text-white" size={24} />
                        </div>
                        <span className="rounded-full bg-blue-500/20 px-2 py-1 text-xs font-semibold text-blue-300">
                            This Month
                        </span>
                    </div>
                    <p className="mb-1 text-3xl font-bold text-white">
                        ${stats.monthly_revenue.toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-300">Monthly Revenue</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-500/20 to-purple-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="mb-4 flex items-start justify-between">
                        <div className="rounded-xl bg-purple-500 p-3">
                            <Calendar className="text-white" size={24} />
                        </div>
                        <span className="rounded-full bg-purple-500/20 px-2 py-1 text-xs font-semibold text-purple-300">
                            +
                            {(
                                (stats.monthly_bookings /
                                    stats.total_bookings) *
                                100
                            ).toFixed(0)}
                            %
                        </span>
                    </div>
                    <p className="mb-1 text-3xl font-bold text-white">
                        {stats.total_bookings}
                    </p>
                    <p className="text-sm text-gray-300">Total Bookings</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="rounded-2xl border border-yellow-500/30 bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="mb-4 flex items-start justify-between">
                        <div className="rounded-xl bg-yellow-500 p-3">
                            <Star className="text-white" size={24} />
                        </div>
                        <span className="rounded-full bg-yellow-500/20 px-2 py-1 text-xs font-semibold text-yellow-300">
                            {stats.total_reviews} reviews
                        </span>
                    </div>
                    <p className="mb-1 text-3xl font-bold text-white">
                        {stats.average_rating.toFixed(1)}
                    </p>
                    <p className="text-sm text-gray-300">Average Rating</p>
                </motion.div>
            </div>

            {/* Platform Overview */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 p-6 backdrop-blur-xl"
                >
                    <div className="mb-4 flex items-center gap-4">
                        <div className="rounded-xl bg-gradient-to-r from-[#0a4d68] to-[#001730] p-3">
                            <Users className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">
                                {stats.total_users}
                            </p>
                            <p className="text-sm text-gray-300">Total Users</p>
                        </div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                        <p className="text-sm text-gray-400">This Month</p>
                        <p className="text-xl font-bold text-white">
                            {stats.monthly_users}
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 p-6 backdrop-blur-xl"
                >
                    <div className="mb-4 flex items-center gap-4">
                        <div className="rounded-xl bg-gradient-to-r from-[#0a4d68] to-[#001730] p-3">
                            <Building className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">
                                {stats.total_properties}
                            </p>
                            <p className="text-sm text-gray-300">Properties</p>
                        </div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                        <p className="text-sm text-gray-400">Boarding Houses</p>
                        <p className="text-xl font-bold text-white">
                            {stats.total_boarding_houses}
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 p-6 backdrop-blur-xl"
                >
                    <div className="mb-4 flex items-center gap-4">
                        <div className="rounded-xl bg-gradient-to-r from-[#0a4d68] to-[#001730] p-3">
                            <Calendar className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">
                                {stats.monthly_bookings}
                            </p>
                            <p className="text-sm text-gray-300">
                                Monthly Bookings
                            </p>
                        </div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                        <p className="text-sm text-gray-400">Growth Rate</p>
                        <p className="text-xl font-bold text-green-400">
                            +
                            {(
                                (stats.monthly_bookings /
                                    stats.total_bookings) *
                                100
                            ).toFixed(1)}
                            %
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Trends Charts */}
            <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 p-6 backdrop-blur-xl"
                >
                    <div className="mb-6 flex items-center gap-2">
                        <BarChart3 className="text-[#0a4d68]" size={24} />
                        <h4 className="text-xl font-bold text-white">
                            Booking Trends
                        </h4>
                    </div>
                    <div className="space-y-4">
                        {bookingTrends.map((trend, index) => {
                            const maxCount = Math.max(
                                ...bookingTrends.map((t) => t.count),
                            );
                            const percentage = (trend.count / maxCount) * 100;
                            return (
                                <div key={index} className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-400">
                                            {trend.month}
                                        </span>
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm font-semibold text-white">
                                                {trend.count} bookings
                                            </span>
                                            <span className="text-sm font-semibold text-green-400">
                                                $
                                                {trend.revenue?.toFixed(0) || 0}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{
                                                width: `${percentage}%`,
                                            }}
                                            transition={{
                                                delay: index * 0.1 + 0.8,
                                            }}
                                            className="h-full rounded-full bg-gradient-to-r from-[#0a4d68] to-[#4ad7d1]"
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
                    className="rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 p-6 backdrop-blur-xl"
                >
                    <div className="mb-6 flex items-center gap-2">
                        <Users className="text-[#0a4d68]" size={24} />
                        <h4 className="text-xl font-bold text-white">
                            User Registration Trends
                        </h4>
                    </div>
                    <div className="space-y-4">
                        {userTrends.map((trend, index) => {
                            const maxCount = Math.max(
                                ...userTrends.map((t) => t.count),
                            );
                            const percentage = (trend.count / maxCount) * 100;
                            return (
                                <div key={index} className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-400">
                                            {trend.month}
                                        </span>
                                        <span className="text-sm font-semibold text-white">
                                            {trend.count} users
                                        </span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{
                                                width: `${percentage}%`,
                                            }}
                                            transition={{
                                                delay: index * 0.1 + 0.9,
                                            }}
                                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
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
                className="rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 p-6 backdrop-blur-xl"
            >
                <div className="mb-6 flex items-center gap-2">
                    <Star className="text-[#0a4d68]" size={24} />
                    <h4 className="text-xl font-bold text-white">
                        Top Performing Boarding Houses
                    </h4>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
                    {topBoardingHouses.map((bh, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 + 1.1 }}
                            className="rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:bg-white/10"
                        >
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-2xl font-bold text-[#0a4d68]">
                                    #{index + 1}
                                </span>
                                <div className="flex items-center gap-1">
                                    <Star
                                        size={16}
                                        className="fill-yellow-400 text-yellow-400"
                                    />
                                    <span className="text-sm font-semibold text-white">
                                        {bh.average_rating.toFixed(1)}
                                    </span>
                                </div>
                            </div>
                            <p className="mb-2 text-sm font-semibold text-white">
                                {bh.name}
                            </p>
                            <p className="text-xs text-gray-400">
                                {bh.bookings_count} bookings
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </AdminLayout>
    );
}
