import { Head, Link, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { DollarSign, Eye, MapPin, Plus, Search, Trash2 } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';

interface Property {
    id: number;
    title: string;
    type: string;
    bedrooms: number;
    bathrooms: number;
    price: number;
    address: string;
    location: string;
    furnished: boolean;
    status: string;
    created_at: string;
    owner: string;
    owner_email: string;
    images: Array<{
        id: number;
        image_url: string;
    }>;
}

interface PropertiesListProps {
    properties: Property[];
}

export default function PropertiesList({ properties }: PropertiesListProps) {
    const handleDelete = (propertyId: number) => {
        if (confirm('Are you sure you want to delete this property?')) {
            router.delete(`/admin/properties/${propertyId}`);
        }
    };

    return (
        <AdminLayout>
            <Head title="Properties List" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 flex items-center justify-between"
            >
                <div>
                    <h3 className="text-3xl font-bold text-white">
                        All Properties
                    </h3>
                    <p className="mt-1 text-gray-400">
                        Manage your property listings
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search
                            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                            size={18}
                        />
                        <input
                            type="text"
                            placeholder="Search properties..."
                            className="rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-white placeholder-gray-400 focus:ring-2 focus:ring-[#ef0d50] focus:outline-none"
                        />
                    </div>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Link
                            href="/admin/properties/add"
                            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-6 py-2 font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-[#ef0d50]/50"
                        >
                            <Plus size={20} />
                            Add Property
                        </Link>
                    </motion.div>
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
                                    S.no
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Image
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Title
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Type
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Location
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Price
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Owner
                                </th>
                                <th className="px-6 py-4 text-center font-semibold text-white">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {properties.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={9}
                                        className="px-6 py-12 text-center text-gray-400"
                                    >
                                        No properties found
                                    </td>
                                </tr>
                            ) : (
                                properties.map((property, index) => (
                                    <motion.tr
                                        key={property.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="transition-colors hover:bg-white/5"
                                    >
                                        <td className="px-6 py-4 text-gray-300">
                                            {index + 1}
                                        </td>
                                        <td className="px-6 py-4">
                                            <img
                                                src={
                                                    property.images &&
                                                    property.images.length > 0
                                                        ? property.images[0]
                                                              .image_url
                                                        : '/images/default-property.jpg'
                                                }
                                                alt={property.title}
                                                className="h-16 w-16 rounded-lg object-cover shadow-lg ring-2 ring-white/10"
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-semibold text-white">
                                                {property.title}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="rounded-full border border-blue-500/30 bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300">
                                                {property.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1">
                                                <MapPin
                                                    size={14}
                                                    className="text-gray-400"
                                                />
                                                <span className="text-sm text-gray-300">
                                                    {property.location ||
                                                        property.address}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1">
                                                <DollarSign
                                                    size={14}
                                                    className="text-green-400"
                                                />
                                                <span className="font-semibold text-green-400">
                                                    {property.price.toLocaleString()}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                                                    property.status ===
                                                    'available'
                                                        ? 'border-green-500/30 bg-green-500/20 text-green-300'
                                                        : property.status ===
                                                            'sold'
                                                          ? 'border-red-500/30 bg-red-500/20 text-red-300'
                                                          : 'border-yellow-500/30 bg-yellow-500/20 text-yellow-300'
                                                }`}
                                            >
                                                {property.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-300">
                                            {property.owner}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <Link
                                                        href={`/properties/${property.id}`}
                                                        className="rounded-lg bg-blue-600 p-2 text-white shadow-lg transition-colors hover:bg-blue-500 hover:shadow-blue-500/50"
                                                        title="View Details"
                                                    >
                                                        <Eye size={16} />
                                                    </Link>
                                                </motion.div>
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                property.id,
                                                            )
                                                        }
                                                        className="rounded-lg bg-red-600 p-2 text-white shadow-lg transition-colors hover:bg-red-500 hover:shadow-red-500/50"
                                                        title="Delete Property"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </motion.div>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 rounded-xl border border-green-500/30 bg-gradient-to-r from-green-500/20 to-green-600/10 p-4 backdrop-blur-sm"
            >
                <p className="text-sm text-gray-300">
                    <strong className="text-white">Total Properties:</strong>{' '}
                    {properties.length}
                </p>
            </motion.div>
        </AdminLayout>
    );
}
