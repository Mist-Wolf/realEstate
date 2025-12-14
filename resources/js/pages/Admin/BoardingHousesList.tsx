import { Head, router } from '@inertiajs/react';
import AdminLayout from '../../layouts/AdminLayout';
import { motion } from 'framer-motion';
import { Home, MapPin, DollarSign, Users, Eye, Edit, Trash2, CheckCircle, XCircle, Star, Plus } from 'lucide-react';

interface BoardingHouse {
    id: number;
    name: string;
    price_per_month: number;
    rooms_available: number;
    gender_preference: 'male' | 'female' | 'any';
    latitude: number;
    longitude: number;
    status: 'active' | 'inactive' | 'pending' | 'suspended';
    is_verified: boolean;
    is_featured: boolean;
    average_rating: number;
    review_count: number;
    views_count: number;
    created_at: string;
    owner: {
        id: number;
        name: string;
        email: string;
    };
    university: {
        id: number;
        name: string;
    };
}

interface Props {
    boardingHouses: BoardingHouse[];
}

export default function AdminBoardingHousesList({ boardingHouses }: Props) {
    const handleDelete = (id: number, name: string) => {
        if (confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
            router.delete(`/admin/boarding-houses/${id}`, {
                onSuccess: () => {
                    alert('Boarding house deleted successfully');
                }
            });
        }
    };

    const toggleVerification = (id: number, currentStatus: boolean) => {
        router.post(`/admin/boarding-houses/${id}/toggle-verification`, {}, {
            onSuccess: () => {
                router.reload({ only: ['boardingHouses'] });
            }
        });
    };

    const toggleFeatured = (id: number) => {
        router.post(`/admin/boarding-houses/${id}/toggle-featured`, {}, {
            onSuccess: () => {
                router.reload({ only: ['boardingHouses'] });
            }
        });
    };

    const getStatusColor = (status: string) => {
        const colors = {
            active: 'bg-green-100 text-green-800',
            inactive: 'bg-gray-100 text-gray-800',
            pending: 'bg-yellow-100 text-yellow-800',
            suspended: 'bg-red-100 text-red-800',
        };
        return colors[status as keyof typeof colors] || colors.active;
    };

    const totalBoardingHouses = boardingHouses.length;
    const activeHouses = boardingHouses.filter(h => h.status === 'active').length;
    const verifiedHouses = boardingHouses.filter(h => h.is_verified).length;
    const featuredHouses = boardingHouses.filter(h => h.is_featured).length;

    return (
        <AdminLayout>
            <Head title="Boarding Houses Management" />

            <div className="p-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-2">Boarding Houses</h1>
                            <p className="text-gray-600">Manage all boarding houses in the system</p>
                        </div>
                        <button
                            onClick={() => router.visit('/admin/boarding-houses/create')}
                            className="flex items-center gap-2 px-6 py-3 bg-[#202064] text-white rounded-lg hover:bg-[#14143f] transition"
                        >
                            <Plus size={20} />
                            Add New
                        </button>
                    </div>
                </motion.div>

                {/* Statistics */}
                <div className="grid md:grid-cols-4 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-xl shadow-lg p-6"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-600 font-medium">Total</span>
                            <Home className="text-blue-500" size={24} />
                        </div>
                        <div className="text-3xl font-bold text-gray-800">{totalBoardingHouses}</div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="bg-white rounded-xl shadow-lg p-6"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-600 font-medium">Active</span>
                            <CheckCircle className="text-green-500" size={24} />
                        </div>
                        <div className="text-3xl font-bold text-green-600">{activeHouses}</div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-xl shadow-lg p-6"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-600 font-medium">Verified</span>
                            <CheckCircle className="text-blue-500" size={24} />
                        </div>
                        <div className="text-3xl font-bold text-blue-600">{verifiedHouses}</div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="bg-white rounded-xl shadow-lg p-6"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-600 font-medium">Featured</span>
                            <Star className="text-yellow-500" size={24} fill="currentColor" />
                        </div>
                        <div className="text-3xl font-bold text-yellow-600">{featuredHouses}</div>
                    </motion.div>
                </div>

                {/* Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Name
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Owner
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        University
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Price
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Rooms
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Rating
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Badges
                                    </th>
                                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {boardingHouses.length === 0 ? (
                                    <tr>
                                        <td colSpan={9} className="px-6 py-12 text-center">
                                            <Home size={48} className="mx-auto text-gray-300 mb-3" />
                                            <p className="text-gray-500">No boarding houses found</p>
                                        </td>
                                    </tr>
                                ) : (
                                    boardingHouses.map((house) => (
                                        <tr key={house.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="font-semibold text-gray-800">{house.name}</p>
                                                    <p className="text-sm text-gray-500 capitalize">{house.gender_preference}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-800">{house.owner.name}</p>
                                                    <p className="text-xs text-gray-500">{house.owner.email}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm text-gray-800">{house.university.name}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-semibold text-gray-800">
                                                    K{house.price_per_month.toLocaleString()}
                                                </p>
                                                <p className="text-xs text-gray-500">/month</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm text-gray-800">{house.rooms_available}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                {house.average_rating > 0 ? (
                                                    <div className="flex items-center gap-1">
                                                        <Star size={16} className="text-yellow-500" fill="currentColor" />
                                                        <span className="font-semibold text-gray-800">
                                                            {house.average_rating.toFixed(1)}
                                                        </span>
                                                        <span className="text-xs text-gray-500">
                                                            ({house.review_count})
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="text-sm text-gray-400">No reviews</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(house.status)}`}>
                                                    {house.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => toggleVerification(house.id, house.is_verified)}
                                                        className={`px-2 py-1 rounded text-xs font-semibold transition ${
                                                            house.is_verified
                                                                ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                        }`}
                                                        title={house.is_verified ? 'Remove verification' : 'Verify'}
                                                    >
                                                        {house.is_verified ? '✓ Verified' : 'Verify'}
                                                    </button>
                                                    <button
                                                        onClick={() => toggleFeatured(house.id)}
                                                        className={`px-2 py-1 rounded text-xs font-semibold transition ${
                                                            house.is_featured
                                                                ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                        }`}
                                                        title={house.is_featured ? 'Unfeature' : 'Feature'}
                                                    >
                                                        {house.is_featured ? '★ Featured' : 'Feature'}
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        onClick={() => router.visit(`/boarding-houses/${house.id}`)}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                                        title="View"
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => router.visit(`/admin/boarding-houses/${house.id}/edit`)}
                                                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                                                        title="Edit"
                                                    >
                                                        <Edit size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(house.id, house.name)}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </AdminLayout>
    );
}
