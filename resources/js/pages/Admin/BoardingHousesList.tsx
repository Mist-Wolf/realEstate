import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { CheckCircle, Edit, Eye, Home, Plus, Star, Trash2 } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';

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
        if (
            confirm(
                `Are you sure you want to delete "${name}"? This action cannot be undone.`,
            )
        ) {
            router.delete(`/admin/boarding-houses/${id}`, {
                onSuccess: () => {
                    alert('Boarding house deleted successfully');
                },
            });
        }
    };

    const toggleVerification = (id: number, currentStatus: boolean) => {
        router.post(
            `/admin/boarding-houses/${id}/toggle-verification`,
            {},
            {
                onSuccess: () => {
                    router.reload({ only: ['boardingHouses'] });
                },
            },
        );
    };

    const toggleFeatured = (id: number) => {
        router.post(
            `/admin/boarding-houses/${id}/toggle-featured`,
            {},
            {
                onSuccess: () => {
                    router.reload({ only: ['boardingHouses'] });
                },
            },
        );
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
    const activeHouses = boardingHouses.filter(
        (h) => h.status === 'active',
    ).length;
    const verifiedHouses = boardingHouses.filter((h) => h.is_verified).length;
    const featuredHouses = boardingHouses.filter((h) => h.is_featured).length;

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
                            <h1 className="mb-2 text-4xl font-bold text-gray-800">
                                Boarding Houses
                            </h1>
                            <p className="text-gray-600">
                                Manage all boarding houses in the system
                            </p>
                        </div>
                        <button
                            onClick={() =>
                                router.visit('/admin/boarding-houses/create')
                            }
                            className="flex items-center gap-2 rounded-lg bg-[#202064] px-6 py-3 text-white transition hover:bg-[#14143f]"
                        >
                            <Plus size={20} />
                            Add New
                        </button>
                    </div>
                </motion.div>

                {/* Statistics */}
                <div className="mb-8 grid gap-6 md:grid-cols-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="rounded-xl bg-white p-6 shadow-lg"
                    >
                        <div className="mb-2 flex items-center justify-between">
                            <span className="font-medium text-gray-600">
                                Total
                            </span>
                            <Home className="text-blue-500" size={24} />
                        </div>
                        <div className="text-3xl font-bold text-gray-800">
                            {totalBoardingHouses}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="rounded-xl bg-white p-6 shadow-lg"
                    >
                        <div className="mb-2 flex items-center justify-between">
                            <span className="font-medium text-gray-600">
                                Active
                            </span>
                            <CheckCircle className="text-green-500" size={24} />
                        </div>
                        <div className="text-3xl font-bold text-green-600">
                            {activeHouses}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="rounded-xl bg-white p-6 shadow-lg"
                    >
                        <div className="mb-2 flex items-center justify-between">
                            <span className="font-medium text-gray-600">
                                Verified
                            </span>
                            <CheckCircle className="text-blue-500" size={24} />
                        </div>
                        <div className="text-3xl font-bold text-blue-600">
                            {verifiedHouses}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="rounded-xl bg-white p-6 shadow-lg"
                    >
                        <div className="mb-2 flex items-center justify-between">
                            <span className="font-medium text-gray-600">
                                Featured
                            </span>
                            <Star
                                className="text-yellow-500"
                                size={24}
                                fill="currentColor"
                            />
                        </div>
                        <div className="text-3xl font-bold text-yellow-600">
                            {featuredHouses}
                        </div>
                    </motion.div>
                </div>

                {/* Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="overflow-hidden rounded-xl bg-white shadow-lg"
                >
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b border-gray-200 bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                                        Name
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                                        Owner
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                                        University
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                                        Price
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                                        Rooms
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                                        Rating
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                                        Badges
                                    </th>
                                    <th className="px-6 py-4 text-center text-xs font-semibold tracking-wider text-gray-600 uppercase">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {boardingHouses.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={9}
                                            className="px-6 py-12 text-center"
                                        >
                                            <Home
                                                size={48}
                                                className="mx-auto mb-3 text-gray-300"
                                            />
                                            <p className="text-gray-500">
                                                No boarding houses found
                                            </p>
                                        </td>
                                    </tr>
                                ) : (
                                    boardingHouses.map((house) => (
                                        <tr
                                            key={house.id}
                                            className="transition hover:bg-gray-50"
                                        >
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="font-semibold text-gray-800">
                                                        {house.name}
                                                    </p>
                                                    <p className="text-sm text-gray-500 capitalize">
                                                        {
                                                            house.gender_preference
                                                        }
                                                    </p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-800">
                                                        {house.owner.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        {house.owner.email}
                                                    </p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm text-gray-800">
                                                    {house.university.name}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-semibold text-gray-800">
                                                    K
                                                    {house.price_per_month.toLocaleString()}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    /month
                                                </p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm text-gray-800">
                                                    {house.rooms_available}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4">
                                                {house.average_rating > 0 ? (
                                                    <div className="flex items-center gap-1">
                                                        <Star
                                                            size={16}
                                                            className="text-yellow-500"
                                                            fill="currentColor"
                                                        />
                                                        <span className="font-semibold text-gray-800">
                                                            {house.average_rating.toFixed(
                                                                1,
                                                            )}
                                                        </span>
                                                        <span className="text-xs text-gray-500">
                                                            (
                                                            {house.review_count}
                                                            )
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="text-sm text-gray-400">
                                                        No reviews
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusColor(house.status)}`}
                                                >
                                                    {house.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() =>
                                                            toggleVerification(
                                                                house.id,
                                                                house.is_verified,
                                                            )
                                                        }
                                                        className={`rounded px-2 py-1 text-xs font-semibold transition ${
                                                            house.is_verified
                                                                ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                        }`}
                                                        title={
                                                            house.is_verified
                                                                ? 'Remove verification'
                                                                : 'Verify'
                                                        }
                                                    >
                                                        {house.is_verified
                                                            ? '✓ Verified'
                                                            : 'Verify'}
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            toggleFeatured(
                                                                house.id,
                                                            )
                                                        }
                                                        className={`rounded px-2 py-1 text-xs font-semibold transition ${
                                                            house.is_featured
                                                                ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                        }`}
                                                        title={
                                                            house.is_featured
                                                                ? 'Unfeature'
                                                                : 'Feature'
                                                        }
                                                    >
                                                        {house.is_featured
                                                            ? '★ Featured'
                                                            : 'Feature'}
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        onClick={() =>
                                                            router.visit(
                                                                `/boarding-houses/${house.id}`,
                                                            )
                                                        }
                                                        className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                                                        title="View"
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            router.visit(
                                                                `/admin/boarding-houses/${house.id}/edit`,
                                                            )
                                                        }
                                                        className="rounded-lg p-2 text-green-600 transition hover:bg-green-50"
                                                        title="Edit"
                                                    >
                                                        <Edit size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                house.id,
                                                                house.name,
                                                            )
                                                        }
                                                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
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
