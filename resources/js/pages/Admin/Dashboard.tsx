import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Activity,
    ArrowUpRight,
    Building,
    Home,
    School,
    Shield,
    ShieldOff,
    TrendingUp,
    Users,
} from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';

interface DashboardProps {
    stats: {
        total_users: number;
        total_properties: number;
        total_boarding_houses: number;
        total_agents: number;
        total_students: number;
        available_properties: number;
        rented_properties: number;
        sold_properties: number;
        total_universities: number;
        verified_universities: number;
        unverified_universities: number;
    };
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
            role: 'admin' | 'agent' | 'student';
        };
    };
}

export default function AdminDashboard({ stats, auth }: DashboardProps) {
    const statCards = [
        {
            title: 'Total Users',
            value: stats.total_users,
            icon: Users,
            gradient: 'from-blue-500 to-blue-600',
            bgGradient: 'from-blue-500/20 to-blue-600/10',
            iconColor: 'text-blue-400',
            change: '+12%',
        },
        {
            title: 'Total Properties',
            value: stats.total_properties,
            icon: Building,
            gradient: 'from-emerald-500 to-emerald-600',
            bgGradient: 'from-emerald-500/20 to-emerald-600/10',
            iconColor: 'text-emerald-400',
            change: '+8%',
        },
        {
            title: 'Active Agents',
            value: stats.total_agents,
            icon: TrendingUp,
            gradient: 'from-purple-500 to-purple-600',
            bgGradient: 'from-purple-500/20 to-purple-600/10',
            iconColor: 'text-purple-400',
            change: '+5%',
        },
        {
            title: 'Boarding Houses',
            value: stats.total_boarding_houses,
            icon: School,
            gradient: 'from-[#4ad7d1] to-[#2bb8ac]',
            bgGradient: 'from-[#4ad7d1]/20 to-[#2bb8ac]/10',
            iconColor: 'text-[#4ad7d1]',
            change: '+10%',
        },
        {
            title: 'Available',
            value: stats.available_properties,
            icon: Home,
            gradient: 'from-[#ef0d50] to-[#eb3a70]',
            bgGradient: 'from-[#ef0d50]/20 to-[#eb3a70]/10',
            iconColor: 'text-[#ef0d50]',
            change: '+15%',
        },
        {
            title: 'Students',
            value: stats.total_students,
            icon: Users,
            gradient: 'from-orange-500 to-orange-600',
            bgGradient: 'from-orange-500/20 to-orange-600/10',
            iconColor: 'text-orange-400',
            change: '+18%',
        },
        {
            title: 'Verified Universities',
            value: stats.verified_universities,
            icon: Shield,
            gradient: 'from-green-500 to-green-600',
            bgGradient: 'from-green-500/20 to-green-600/10',
            iconColor: 'text-green-400',
            change: `${stats.total_universities} total`,
        },
        {
            title: 'Unverified',
            value: stats.unverified_universities,
            icon: ShieldOff,
            gradient: 'from-red-500 to-red-600',
            bgGradient: 'from-red-500/20 to-red-600/10',
            iconColor: 'text-red-400',
            change: 'Needs review',
        },
    ];

    const firstName = auth.user.name.split(' ')[0];

    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />

            {/* Unverified Universities Alert */}
            {stats.unverified_universities > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 flex items-center justify-between rounded-lg border border-red-500/30 bg-red-500/10 p-4"
                >
                    <div className="flex items-center gap-3">
                        <ShieldOff size={24} className="text-red-400" />
                        <div>
                            <h4 className="font-semibold text-white">
                                {stats.unverified_universities} Unverified{' '}
                                {stats.unverified_universities === 1
                                    ? 'Institution'
                                    : 'Institutions'}
                            </h4>
                            <p className="text-sm text-red-300">
                                Review and verify institutions to prevent scams
                            </p>
                        </div>
                    </div>
                    <a
                        href="/admin/universities"
                        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-600"
                    >
                        Review Now
                    </a>
                </motion.div>
            )}

            {/* Welcome Section */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <div className="relative overflow-hidden rounded-2xl border border-[#ef0d50]/30 bg-gradient-to-r from-[#001730] to-[#002347] p-8 shadow-2xl">
                    <div className="relative z-10">
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mb-2 text-4xl font-bold text-white"
                        >
                            Welcome back, {firstName}! 👋
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-lg text-gray-300"
                        >
                            Here's what's happening with your real estate
                            platform today.
                        </motion.p>
                    </div>
                    <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-[#ef0d50]/20 blur-3xl"></div>
                    <div className="absolute bottom-0 left-1/2 h-64 w-64 rounded-full bg-[#eb3a70]/20 blur-3xl"></div>
                </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {statCards.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="group relative"
                        >
                            <div
                                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${stat.bgGradient} border border-white/10 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:shadow-2xl`}
                            >
                                <div className="mb-4 flex items-start justify-between">
                                    <div
                                        className={`rounded-xl bg-gradient-to-br p-3 ${stat.gradient} shadow-lg`}
                                    >
                                        <Icon className="h-6 w-6 text-white" />
                                    </div>
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            delay: index * 0.1 + 0.3,
                                        }}
                                        className="flex items-center gap-1 rounded-full bg-green-500/20 px-2 py-1"
                                    >
                                        <ArrowUpRight
                                            size={12}
                                            className="text-green-400"
                                        />
                                        <span className="text-xs font-semibold text-green-400">
                                            {stat.change}
                                        </span>
                                    </motion.div>
                                </div>
                                <h3 className="mb-2 text-4xl font-bold text-white">
                                    {stat.value}
                                </h3>
                                <p className="text-sm font-medium text-gray-300">
                                    {stat.title}
                                </p>
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Quick Actions & Activity */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Quick Actions */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="lg:col-span-1"
                >
                    <div className="rounded-2xl border border-[#ef0d50]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 p-6 shadow-xl backdrop-blur-xl">
                        <div className="mb-6 flex items-center gap-2">
                            <Activity className="text-[#ef0d50]" size={24} />
                            <h4 className="text-xl font-bold text-white">
                                Quick Actions
                            </h4>
                        </div>
                        <div className="space-y-3">
                            <motion.a
                                whileHover={{ x: 4, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="/admin/users"
                                className="block rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-3 text-center font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/50"
                            >
                                Manage Users
                            </motion.a>
                            <motion.a
                                whileHover={{ x: 4, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="/admin/properties"
                                className="block rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-4 py-3 text-center font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/50"
                            >
                                Manage Properties
                            </motion.a>
                            <motion.a
                                whileHover={{ x: 4, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="/admin/bookings"
                                className="block rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 px-4 py-3 text-center font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/50"
                            >
                                Manage Bookings
                            </motion.a>
                            <motion.a
                                whileHover={{ x: 4, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="/admin/contacts"
                                className="block rounded-xl bg-gradient-to-r from-[#0a4d68] to-[#001730] px-4 py-3 text-center font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-[#0a4d68]/50"
                            >
                                Contact Submissions
                            </motion.a>
                            <motion.a
                                whileHover={{ x: 4, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="/admin/reviews"
                                className="block rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-500 px-4 py-3 text-center font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-yellow-500/50"
                            >
                                Moderate Reviews
                            </motion.a>
                            <motion.a
                                whileHover={{ x: 4, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="/admin/conversations"
                                className="block rounded-xl bg-gradient-to-r from-pink-600 to-pink-500 px-4 py-3 text-center font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-pink-500/50"
                            >
                                View Conversations
                            </motion.a>
                            <motion.a
                                whileHover={{ x: 4, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="/admin/analytics"
                                className="block rounded-xl bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-4 py-3 text-center font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-[#ef0d50]/50"
                            >
                                Analytics Dashboard
                            </motion.a>
                            <motion.a
                                whileHover={{ x: 4, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="/admin/agents"
                                className="block rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-4 py-3 text-center font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/50"
                            >
                                View Agents
                            </motion.a>
                        </div>
                    </div>
                </motion.div>

                {/* Recent Activity / Stats Overview */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="lg:col-span-2"
                >
                    <div className="rounded-2xl border border-[#ef0d50]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 p-6 shadow-xl backdrop-blur-xl">
                        <h4 className="mb-6 text-xl font-bold text-white">
                            Platform Overview
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                                <div className="mb-2 flex items-center gap-3">
                                    <div className="rounded-lg bg-blue-500/20 p-2">
                                        <Users
                                            className="text-blue-400"
                                            size={20}
                                        />
                                    </div>
                                    <span className="text-sm text-gray-400">
                                        User Growth
                                    </span>
                                </div>
                                <p className="text-2xl font-bold text-white">
                                    +{stats.total_users}
                                </p>
                                <p className="mt-1 text-xs text-green-400">
                                    ↗ 12% this month
                                </p>
                            </div>
                            <div className="rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                                <div className="mb-2 flex items-center gap-3">
                                    <div className="rounded-lg bg-emerald-500/20 p-2">
                                        <Building
                                            className="text-emerald-400"
                                            size={20}
                                        />
                                    </div>
                                    <span className="text-sm text-gray-400">
                                        Properties
                                    </span>
                                </div>
                                <p className="text-2xl font-bold text-white">
                                    {stats.total_properties}
                                </p>
                                <p className="mt-1 text-xs text-green-400">
                                    ↗ 8% this month
                                </p>
                            </div>
                            <div className="rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                                <div className="mb-2 flex items-center gap-3">
                                    <div className="rounded-lg bg-purple-500/20 p-2">
                                        <TrendingUp
                                            className="text-purple-400"
                                            size={20}
                                        />
                                    </div>
                                    <span className="text-sm text-gray-400">
                                        Active Agents
                                    </span>
                                </div>
                                <p className="text-2xl font-bold text-white">
                                    {stats.total_agents}
                                </p>
                                <p className="mt-1 text-xs text-green-400">
                                    ↗ 5% this month
                                </p>
                            </div>
                            <div className="rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                                <div className="mb-2 flex items-center gap-3">
                                    <div className="rounded-lg bg-[#ef0d50]/20 p-2">
                                        <Home
                                            className="text-[#ef0d50]"
                                            size={20}
                                        />
                                    </div>
                                    <span className="text-sm text-gray-400">
                                        Available
                                    </span>
                                </div>
                                <p className="text-2xl font-bold text-white">
                                    {stats.available_properties}
                                </p>
                                <p className="mt-1 text-xs text-green-400">
                                    ↗ 15% this month
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AdminLayout>
    );
}
