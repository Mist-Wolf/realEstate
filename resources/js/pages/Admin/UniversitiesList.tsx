import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Building2,
    GraduationCap,
    Search,
    Shield,
    ShieldOff,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

interface University {
    id: number;
    name: string;
    type: 'university' | 'college' | 'other';
    is_verified: boolean;
    latitude: number;
    longitude: number;
    boarding_houses_count: number;
    created_at: string;
}

interface UniversitiesListProps {
    universities: University[];
}

export default function UniversitiesList({
    universities,
}: UniversitiesListProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState<string>('all');
    const [filterVerified, setFilterVerified] = useState<string>('all');

    const handleToggleVerification = (
        universityId: number,
        currentStatus: boolean,
    ) => {
        const action = currentStatus ? 'unverify' : 'verify';
        if (
            confirm(
                `Are you sure you want to ${action} this institution? This will affect all associated boarding houses!`,
            )
        ) {
            router.post(
                `/admin/universities/${universityId}/toggle-verification`,
                {},
                {
                    preserveScroll: true,
                },
            );
        }
    };

    const handleDelete = (
        universityId: number,
        name: string,
        boardingHousesCount: number,
    ) => {
        if (boardingHousesCount > 0) {
            alert(
                `Cannot delete ${name}. It has ${boardingHousesCount} associated boarding house(s).`,
            );
            return;
        }

        if (confirm(`Are you sure you want to delete ${name}?`)) {
            router.delete(`/admin/universities/${universityId}`, {
                preserveScroll: true,
            });
        }
    };

    // Filter universities
    const filteredUniversities = universities.filter((uni) => {
        const matchesSearch = uni.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        const matchesType = filterType === 'all' || uni.type === filterType;
        const matchesVerified =
            filterVerified === 'all' ||
            (filterVerified === 'verified' && uni.is_verified) ||
            (filterVerified === 'unverified' && !uni.is_verified);

        return matchesSearch && matchesType && matchesVerified;
    });

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'university':
                return <GraduationCap size={18} className="text-blue-400" />;
            case 'college':
                return <Building2 size={18} className="text-purple-400" />;
            default:
                return <Building2 size={18} className="text-gray-400" />;
        }
    };

    const getTypeBadge = (type: string) => {
        const colors = {
            university: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
            college: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
            other: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
        };
        return colors[type as keyof typeof colors] || colors.other;
    };

    return (
        <AdminLayout>
            <Head title="Universities & Colleges Management" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h3 className="text-3xl font-bold text-white">
                            Universities & Colleges
                        </h3>
                        <p className="mt-1 text-gray-400">
                            Manage institution verification status
                        </p>
                    </div>
                    <div className="rounded-lg bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-6 py-3">
                        <div className="text-sm text-white">
                            Total Institutions
                        </div>
                        <div className="text-2xl font-bold text-white">
                            {universities.length}
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="relative">
                        <Search
                            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                            size={18}
                        />
                        <input
                            type="text"
                            placeholder="Search institutions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-white placeholder-gray-400 focus:ring-2 focus:ring-[#ef0d50] focus:outline-none"
                        />
                    </div>

                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white focus:ring-2 focus:ring-[#ef0d50] focus:outline-none"
                    >
                        <option value="all">All Types</option>
                        <option value="university">Universities</option>
                        <option value="college">Colleges</option>
                        <option value="other">Other</option>
                    </select>

                    <select
                        value={filterVerified}
                        onChange={(e) => setFilterVerified(e.target.value)}
                        className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white focus:ring-2 focus:ring-[#ef0d50] focus:outline-none"
                    >
                        <option value="all">All Status</option>
                        <option value="verified">Verified Only</option>
                        <option value="unverified">Unverified Only</option>
                    </select>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="overflow-hidden rounded-2xl border border-[#ef0d50]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 shadow-2xl backdrop-blur-xl"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#ef0d50] to-[#eb3a70]">
                            <tr>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Institution Name
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Type
                                </th>
                                <th className="px-6 py-4 text-center font-semibold text-white">
                                    Verification
                                </th>
                                <th className="px-6 py-4 text-center font-semibold text-white">
                                    Boarding Houses
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Location
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Added
                                </th>
                                <th className="px-6 py-4 text-center font-semibold text-white">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredUniversities.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-6 py-12 text-center text-gray-400"
                                    >
                                        No institutions found
                                    </td>
                                </tr>
                            ) : (
                                filteredUniversities.map((uni, index) => (
                                    <motion.tr
                                        key={uni.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="transition-colors hover:bg-white/5"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                {getTypeIcon(uni.type)}
                                                <span className="font-medium text-white">
                                                    {uni.name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${getTypeBadge(uni.type)}`}
                                            >
                                                {uni.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {uni.is_verified ? (
                                                <div className="flex items-center justify-center gap-2 text-green-400">
                                                    <Shield size={18} />
                                                    <span className="text-sm font-semibold">
                                                        Verified
                                                    </span>
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-center gap-2 text-red-400">
                                                    <ShieldOff size={18} />
                                                    <span className="text-sm font-semibold">
                                                        Unverified
                                                    </span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="rounded-full bg-blue-500/20 px-3 py-1 text-sm font-semibold text-blue-300">
                                                {uni.boarding_houses_count}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-400">
                                            {uni.latitude.toFixed(4)},{' '}
                                            {uni.longitude.toFixed(4)}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-400">
                                            {uni.created_at}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        handleToggleVerification(
                                                            uni.id,
                                                            uni.is_verified,
                                                        )
                                                    }
                                                    className={`rounded-lg p-2 transition-all ${
                                                        uni.is_verified
                                                            ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                                                            : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                                                    }`}
                                                    title={
                                                        uni.is_verified
                                                            ? 'Unverify'
                                                            : 'Verify'
                                                    }
                                                >
                                                    {uni.is_verified ? (
                                                        <ShieldOff size={18} />
                                                    ) : (
                                                        <Shield size={18} />
                                                    )}
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleDelete(
                                                            uni.id,
                                                            uni.name,
                                                            uni.boarding_houses_count,
                                                        )
                                                    }
                                                    className={`rounded-lg p-2 transition-all ${
                                                        uni.boarding_houses_count >
                                                        0
                                                            ? 'cursor-not-allowed bg-gray-500/20 text-gray-500'
                                                            : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                                                    }`}
                                                    title={
                                                        uni.boarding_houses_count >
                                                        0
                                                            ? 'Cannot delete - has boarding houses'
                                                            : 'Delete'
                                                    }
                                                    disabled={
                                                        uni.boarding_houses_count >
                                                        0
                                                    }
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Stats Footer */}
                <div className="border-t border-white/10 bg-white/5 px-6 py-4">
                    <div className="grid grid-cols-1 gap-4 text-center md:grid-cols-4">
                        <div>
                            <div className="text-sm text-gray-400">Total</div>
                            <div className="text-xl font-bold text-white">
                                {filteredUniversities.length}
                            </div>
                        </div>
                        <div>
                            <div className="text-sm text-gray-400">
                                Verified
                            </div>
                            <div className="text-xl font-bold text-green-400">
                                {
                                    filteredUniversities.filter(
                                        (u) => u.is_verified,
                                    ).length
                                }
                            </div>
                        </div>
                        <div>
                            <div className="text-sm text-gray-400">
                                Unverified
                            </div>
                            <div className="text-xl font-bold text-red-400">
                                {
                                    filteredUniversities.filter(
                                        (u) => !u.is_verified,
                                    ).length
                                }
                            </div>
                        </div>
                        <div>
                            <div className="text-sm text-gray-400">
                                Total Boarding Houses
                            </div>
                            <div className="text-xl font-bold text-blue-400">
                                {filteredUniversities.reduce(
                                    (sum, u) => sum + u.boarding_houses_count,
                                    0,
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </AdminLayout>
    );
}
