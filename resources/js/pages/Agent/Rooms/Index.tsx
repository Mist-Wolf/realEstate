import { Head, router } from '@inertiajs/react';
import Layout from '../../../layouts/Layout';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Edit, Trash2, Bed, Users, DollarSign, CheckCircle, XCircle, AlertCircle, Wind } from 'lucide-react';

interface Room {
    id: number;
    room_number: string;
    name: string | null;
    type: 'single' | 'double' | 'shared' | 'self_contained' | 'studio';
    price_per_month: number;
    bed_capacity: number;
    current_occupancy: number;
    available_beds: number;
    floor: number | null;
    size_sqm: number | null;
    amenities: string[];
    has_ensuite: boolean;
    has_balcony: boolean;
    has_ac: boolean;
    status: 'available' | 'occupied' | 'reserved' | 'maintenance';
    description: string | null;
}

interface BoardingHouse {
    id: number;
    name: string;
    address: string | null;
}

interface Props {
    auth: {
        user: any;
    };
    boardingHouse: BoardingHouse;
    rooms: Room[];
}

export default function RoomsList({ auth, boardingHouse, rooms }: Props) {
    const getStatusColor = (status: string) => {
        const colors = {
            available: 'bg-green-100 text-green-800 border-green-200',
            occupied: 'bg-red-100 text-red-800 border-red-200',
            reserved: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            maintenance: 'bg-gray-100 text-gray-800 border-gray-200',
        };
        return colors[status as keyof typeof colors] || colors.available;
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'available':
                return <CheckCircle size={16} />;
            case 'occupied':
                return <XCircle size={16} />;
            case 'reserved':
                return <AlertCircle size={16} />;
            case 'maintenance':
                return <AlertCircle size={16} />;
            default:
                return <CheckCircle size={16} />;
        }
    };

    const getRoomTypeName = (type: string) => {
        const types: Record<string, string> = {
            single: 'Single Room',
            double: 'Double Room',
            shared: 'Shared Room',
            self_contained: 'Self-Contained',
            studio: 'Studio',
        };
        return types[type] || type;
    };

    const handleDelete = (roomId: number) => {
        if (confirm('Are you sure you want to delete this room? This action cannot be undone.')) {
            router.delete(`/agent/boarding-houses/${boardingHouse.id}/rooms/${roomId}`, {
                onSuccess: () => {
                    router.reload({ only: ['rooms'] });
                }
            });
        }
    };

    const totalRooms = rooms.length;
    const availableRooms = rooms.filter(r => r.status === 'available').length;
    const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;
    const totalBeds = rooms.reduce((sum, r) => sum + r.bed_capacity, 0);
    const occupiedBeds = rooms.reduce((sum, r) => sum + r.current_occupancy, 0);
    const occupancyRate = totalBeds > 0 ? ((occupiedBeds / totalBeds) * 100).toFixed(1) : 0;

    return (
        <Layout user={auth.user}>
            <Head title={`Rooms - ${boardingHouse.name}`} />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Back Button */}
                    <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => router.visit('/agent/dashboard')}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
                    >
                        <ArrowLeft size={20} />
                        Back to Dashboard
                    </motion.button>

                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                                    Room Management
                                </h1>
                                <p className="text-gray-600">{boardingHouse.name}</p>
                                {boardingHouse.address && (
                                    <p className="text-sm text-gray-500">{boardingHouse.address}</p>
                                )}
                            </div>
                            <button
                                onClick={() => router.visit(`/agent/boarding-houses/${boardingHouse.id}/rooms/create`)}
                                className="flex items-center gap-2 px-6 py-3 bg-[#ef0d50] text-white rounded-lg hover:bg-[#d00b45] transition font-semibold"
                            >
                                <Plus size={20} />
                                Add New Room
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
                                <span className="text-gray-600 font-medium">Total Rooms</span>
                                <Bed className="text-blue-500" size={24} />
                            </div>
                            <div className="text-3xl font-bold text-gray-800">{totalRooms}</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                            className="bg-white rounded-xl shadow-lg p-6"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-gray-600 font-medium">Available</span>
                                <CheckCircle className="text-green-500" size={24} />
                            </div>
                            <div className="text-3xl font-bold text-green-600">{availableRooms}</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-xl shadow-lg p-6"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-gray-600 font-medium">Occupied</span>
                                <Users className="text-red-500" size={24} />
                            </div>
                            <div className="text-3xl font-bold text-red-600">{occupiedRooms}</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="bg-white rounded-xl shadow-lg p-6"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-gray-600 font-medium">Occupancy Rate</span>
                                <Users className="text-purple-500" size={24} />
                            </div>
                            <div className="text-3xl font-bold text-purple-600">{occupancyRate}%</div>
                            <div className="text-xs text-gray-500 mt-1">{occupiedBeds}/{totalBeds} beds</div>
                        </motion.div>
                    </div>

                    {/* Rooms List */}
                    {rooms.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-xl shadow-lg p-12 text-center"
                        >
                            <Bed size={64} className="mx-auto text-gray-300 mb-4" />
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Rooms Yet</h2>
                            <p className="text-gray-600 mb-6">
                                Start by adding rooms to your boarding house. You can specify room types, pricing, and amenities.
                            </p>
                            <button
                                onClick={() => router.visit(`/agent/boarding-houses/${boardingHouse.id}/rooms/create`)}
                                className="px-8 py-3 bg-[#ef0d50] text-white rounded-lg hover:bg-[#d00b45] transition font-semibold inline-flex items-center gap-2"
                            >
                                <Plus size={20} />
                                Add Your First Room
                            </button>
                        </motion.div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {rooms.map((room, index) => (
                                <motion.div
                                    key={room.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
                                >
                                    {/* Header */}
                                    <div className="p-6 pb-4 border-b border-gray-200">
                                        <div className="flex items-start justify-between mb-2">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-800">
                                                    {room.name || `Room ${room.room_number}`}
                                                </h3>
                                                <p className="text-sm text-gray-600">#{room.room_number}</p>
                                            </div>
                                            <div className={`flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-semibold ${getStatusColor(room.status)}`}>
                                                {getStatusIcon(room.status)}
                                                <span className="capitalize">{room.status}</span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 capitalize">
                                            {getRoomTypeName(room.type)}
                                        </p>
                                    </div>

                                    {/* Details */}
                                    <div className="p-6 space-y-3">
                                        {/* Price */}
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-600">Monthly Rent</span>
                                            <span className="text-xl font-bold text-[#ef0d50]">
                                                K{room.price_per_month.toLocaleString()}
                                            </span>
                                        </div>

                                        {/* Capacity */}
                                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex items-center gap-2">
                                                <Users size={18} className="text-gray-500" />
                                                <span className="text-sm text-gray-600">Capacity</span>
                                            </div>
                                            <div className="text-sm">
                                                <span className="font-bold text-gray-800">{room.current_occupancy}/{room.bed_capacity}</span>
                                                <span className="text-gray-500 ml-1">beds</span>
                                            </div>
                                        </div>

                                        {/* Features */}
                                        <div className="flex flex-wrap gap-2">
                                            {room.has_ensuite && (
                                                <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                                                    Ensuite
                                                </span>
                                            )}
                                            {room.has_balcony && (
                                                <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                                                    Balcony
                                                </span>
                                            )}
                                            {room.has_ac && (
                                                <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded">
                                                    AC
                                                </span>
                                            )}
                                            {room.floor && (
                                                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                                                    Floor {room.floor}
                                                </span>
                                            )}
                                            {room.size_sqm && (
                                                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                                                    {room.size_sqm} m²
                                                </span>
                                            )}
                                        </div>

                                        {/* Amenities */}
                                        {room.amenities && room.amenities.length > 0 && (
                                            <div>
                                                <p className="text-xs text-gray-500 mb-1">Amenities:</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {room.amenities.slice(0, 3).map((amenity, i) => (
                                                        <span key={i} className="text-xs px-2 py-1 bg-yellow-50 text-yellow-700 rounded">
                                                            {amenity}
                                                        </span>
                                                    ))}
                                                    {room.amenities.length > 3 && (
                                                        <span className="text-xs px-2 py-1 bg-gray-50 text-gray-600 rounded">
                                                            +{room.amenities.length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {room.description && (
                                            <p className="text-sm text-gray-600 line-clamp-2 pt-2 border-t">
                                                {room.description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Actions */}
                                    <div className="p-6 pt-0 flex gap-2">
                                        <button
                                            onClick={() => router.visit(`/agent/boarding-houses/${boardingHouse.id}/rooms/${room.id}/edit`)}
                                            className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold flex items-center justify-center gap-2"
                                        >
                                            <Edit size={16} />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(room.id)}
                                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
