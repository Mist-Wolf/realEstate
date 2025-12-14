import { Head, router } from '@inertiajs/react';
import { Trash2, Shield, ShieldOff, Building2, GraduationCap, Search } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import { motion } from 'framer-motion';
import { useState } from 'react';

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

export default function UniversitiesList({ universities }: UniversitiesListProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState<string>('all');
    const [filterVerified, setFilterVerified] = useState<string>('all');

    const handleToggleVerification = (universityId: number, currentStatus: boolean) => {
        const action = currentStatus ? 'unverify' : 'verify';
        if (confirm(`Are you sure you want to ${action} this institution? This will affect all associated boarding houses!`)) {
            router.post(`/admin/universities/${universityId}/toggle-verification`, {}, {
                preserveScroll: true,
            });
        }
    };

    const handleDelete = (universityId: number, name: string, boardingHousesCount: number) => {
        if (boardingHousesCount > 0) {
            alert(`Cannot delete ${name}. It has ${boardingHousesCount} associated boarding house(s).`);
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
        const matchesSearch = uni.name.toLowerCase().includes(searchQuery.toLowerCase());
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
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-3xl font-bold text-white">Universities & Colleges</h3>
                        <p className="text-gray-400 mt-1">Manage institution verification status</p>
                    </div>
                    <div className="bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-6 py-3 rounded-lg">
                        <div className="text-white text-sm">Total Institutions</div>
                        <div className="text-white text-2xl font-bold">{universities.length}</div>
                    </div>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search institutions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ef0d50]"
                        />
                    </div>
                    
                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#ef0d50]"
                    >
                        <option value="all">All Types</option>
                        <option value="university">Universities</option>
                        <option value="college">Colleges</option>
                        <option value="other">Other</option>
                    </select>

                    <select
                        value={filterVerified}
                        onChange={(e) => setFilterVerified(e.target.value)}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#ef0d50]"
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
                className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-[#ef0d50]/30"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#ef0d50] to-[#eb3a70]">
                            <tr>
                                <th className="px-6 py-4 text-left text-white font-semibold">Institution Name</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Type</th>
                                <th className="px-6 py-4 text-center text-white font-semibold">Verification</th>
                                <th className="px-6 py-4 text-center text-white font-semibold">Boarding Houses</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Location</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Added</th>
                                <th className="px-6 py-4 text-center text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredUniversities.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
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
                                        className="hover:bg-white/5 transition-colors"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                {getTypeIcon(uni.type)}
                                                <span className="text-white font-medium">{uni.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold border capitalize ${getTypeBadge(uni.type)}`}>
                                                {uni.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {uni.is_verified ? (
                                                <div className="flex items-center justify-center gap-2 text-green-400">
                                                    <Shield size={18} />
                                                    <span className="text-sm font-semibold">Verified</span>
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-center gap-2 text-red-400">
                                                    <ShieldOff size={18} />
                                                    <span className="text-sm font-semibold">Unverified</span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-semibold">
                                                {uni.boarding_houses_count}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-400 text-sm">
                                            {uni.latitude.toFixed(4)}, {uni.longitude.toFixed(4)}
                                        </td>
                                        <td className="px-6 py-4 text-gray-400 text-sm">
                                            {uni.created_at}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() => handleToggleVerification(uni.id, uni.is_verified)}
                                                    className={`p-2 rounded-lg transition-all ${
                                                        uni.is_verified
                                                            ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                                                            : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                                                    }`}
                                                    title={uni.is_verified ? 'Unverify' : 'Verify'}
                                                >
                                                    {uni.is_verified ? <ShieldOff size={18} /> : <Shield size={18} />}
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(uni.id, uni.name, uni.boarding_houses_count)}
                                                    className={`p-2 rounded-lg transition-all ${
                                                        uni.boarding_houses_count > 0
                                                            ? 'bg-gray-500/20 text-gray-500 cursor-not-allowed'
                                                            : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                                                    }`}
                                                    title={uni.boarding_houses_count > 0 ? 'Cannot delete - has boarding houses' : 'Delete'}
                                                    disabled={uni.boarding_houses_count > 0}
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
                <div className="px-6 py-4 bg-white/5 border-t border-white/10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                        <div>
                            <div className="text-gray-400 text-sm">Total</div>
                            <div className="text-white text-xl font-bold">{filteredUniversities.length}</div>
                        </div>
                        <div>
                            <div className="text-gray-400 text-sm">Verified</div>
                            <div className="text-green-400 text-xl font-bold">
                                {filteredUniversities.filter(u => u.is_verified).length}
                            </div>
                        </div>
                        <div>
                            <div className="text-gray-400 text-sm">Unverified</div>
                            <div className="text-red-400 text-xl font-bold">
                                {filteredUniversities.filter(u => !u.is_verified).length}
                            </div>
                        </div>
                        <div>
                            <div className="text-gray-400 text-sm">Total Boarding Houses</div>
                            <div className="text-blue-400 text-xl font-bold">
                                {filteredUniversities.reduce((sum, u) => sum + u.boarding_houses_count, 0)}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </AdminLayout>
    );
}
