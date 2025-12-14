import { Head, Link, router } from '@inertiajs/react';
import { Edit, Trash2, Eye, MapPin, Home, DollarSign, Plus, Search } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import { motion } from 'framer-motion';

interface Property {
    pid: number;
    title: string;
    type: string;
    bedroom: number;
    bathroom: number;
    kitchen: number;
    price: string;
    location: string;
    status: string;
    image: string | null;
    totalfloor: number;
    created_at: string;
    user: {
        u_fname: string;
        u_lname: string;
    };
}

interface PropertiesListProps {
    admin: {
        a_fname: string;
        a_lname: string;
        a_email: string;
    };
    properties: Property[];
}

export default function PropertiesList({ admin, properties }: PropertiesListProps) {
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
                className="mb-8 flex justify-between items-center"
            >
                <div>
                    <h3 className="text-3xl font-bold text-white">All Properties</h3>
                    <p className="text-gray-400 mt-1">Manage your property listings</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search properties..."
                            className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ef0d50]"
                        />
                    </div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Link
                            href="/admin/properties/add"
                            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white rounded-lg hover:shadow-lg hover:shadow-[#ef0d50]/50 transition-all duration-200 font-semibold"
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
                className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-[#ef0d50]/30"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#ef0d50] to-[#eb3a70]">
                            <tr>
                                <th className="px-6 py-4 text-left text-white font-semibold">S.no</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Image</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Title</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Type</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Location</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Price</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Status</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Owner</th>
                                <th className="px-6 py-4 text-center text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {properties.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="px-6 py-12 text-center text-gray-400">
                                        No properties found
                                    </td>
                                </tr>
                            ) : (
                                properties.map((property, index) => (
                                    <motion.tr
                                        key={property.pid}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="hover:bg-white/5 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-gray-300">{index + 1}</td>
                                        <td className="px-6 py-4">
                                            <img
                                                src={
                                                    property.image
                                                        ? `/storage/properties/${property.image}`
                                                        : '/images/default-property.jpg'
                                                }
                                                alt={property.title}
                                                className="w-16 h-16 object-cover rounded-lg shadow-lg ring-2 ring-white/10"
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-semibold text-white">{property.title}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-xs font-semibold">
                                                {property.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1">
                                                <MapPin size={14} className="text-gray-400" />
                                                <span className="text-sm text-gray-300">{property.location}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1">
                                                <DollarSign size={14} className="text-green-400" />
                                                <span className="font-semibold text-green-400">
                                                    {property.price}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                                                    property.status === 'available'
                                                        ? 'bg-green-500/20 text-green-300 border-green-500/30'
                                                        : property.status === 'sold'
                                                        ? 'bg-red-500/20 text-red-300 border-red-500/30'
                                                        : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
                                                }`}
                                            >
                                                {property.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-300">
                                            {property.user.u_fname} {property.user.u_lname}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                                    <Link
                                                        href={`/properties/${property.pid}`}
                                                        className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors shadow-lg hover:shadow-blue-500/50"
                                                        title="View Details"
                                                    >
                                                        <Eye size={16} />
                                                    </Link>
                                                </motion.div>
                                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                                    <button
                                                        onClick={() => handleDelete(property.pid)}
                                                        className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors shadow-lg hover:shadow-red-500/50"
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
                className="mt-6 bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/30 p-4 rounded-xl backdrop-blur-sm"
            >
                <p className="text-sm text-gray-300">
                    <strong className="text-white">Total Properties:</strong> {properties.length}
                </p>
            </motion.div>
        </AdminLayout>
    );
}
