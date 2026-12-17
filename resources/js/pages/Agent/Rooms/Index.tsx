import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    AlertCircle,
    ArrowLeft,
    Bed,
    CheckCircle,
    Edit,
    Plus,
    Trash2,
    Users,
    XCircle,
} from 'lucide-react';
import Layout from '../../../layouts/Layout';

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
        if (
            confirm(
                'Are you sure you want to delete this room? This action cannot be undone.',
            )
        ) {
            router.delete(
                `/agent/boarding-houses/${boardingHouse.id}/rooms/${roomId}`,
                {
                    onSuccess: () => {
                        router.reload({ only: ['rooms'] });
                    },
                },
            );
        }
    };

    const totalRooms = rooms.length;
    const availableRooms = rooms.filter((r) => r.status === 'available').length;
    const occupiedRooms = rooms.filter((r) => r.status === 'occupied').length;
    const totalBeds = rooms.reduce((sum, r) => sum + r.bed_capacity, 0);
    const occupiedBeds = rooms.reduce((sum, r) => sum + r.current_occupancy, 0);
    const occupancyRate =
        totalBeds > 0 ? ((occupiedBeds / totalBeds) * 100).toFixed(1) : 0;

    return (
        <Layout user={auth.user}>
            <Head title={`Rooms - ${boardingHouse.name}`} />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-8">
                <div className="mx-auto max-w-7xl">
                    {/* Back Button */}
                    <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => router.visit('/agent/dashboard')}
                        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-800"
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
                                <h1 className="mb-2 text-4xl font-bold text-gray-800">
                                    Room Management
                                </h1>
                                <p className="text-gray-600">
                                    {boardingHouse.name}
                                </p>
                                {boardingHouse.address && (
                                    <p className="text-sm text-gray-500">
                                        {boardingHouse.address}
                                    </p>
                                )}
                            </div>
                            <button
                                onClick={() =>
                                    router.visit(
                                        `/agent/boarding-houses/${boardingHouse.id}/rooms/create`,
                                    )
                                }
                                className="flex items-center gap-2 rounded-lg bg-[#ef0d50] px-6 py-3 font-semibold text-white transition hover:bg-[#d00b45]"
                            >
                                <Plus size={20} />
                                Add New Room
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
                                    Total Rooms
                                </span>
                                <Bed className="text-blue-500" size={24} />
                            </div>
                            <div className="text-3xl font-bold text-gray-800">
                                {totalRooms}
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
                                    Available
                                </span>
                                <CheckCircle
                                    className="text-green-500"
                                    size={24}
                                />
                            </div>
                            <div className="text-3xl font-bold text-green-600">
                                {availableRooms}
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
                                    Occupied
                                </span>
                                <Users className="text-red-500" size={24} />
                            </div>
                            <div className="text-3xl font-bold text-red-600">
                                {occupiedRooms}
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
                                    Occupancy Rate
                                </span>
                                <Users className="text-purple-500" size={24} />
                            </div>
                            <div className="text-3xl font-bold text-purple-600">
                                {occupancyRate}%
                            </div>
                            <div className="mt-1 text-xs text-gray-500">
                                {occupiedBeds}/{totalBeds} beds
                            </div>
                        </motion.div>
                    </div>

                    {/* Rooms List */}
                    {rooms.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="rounded-xl bg-white p-12 text-center shadow-lg"
                        >
                            <Bed
                                size={64}
                                className="mx-auto mb-4 text-gray-300"
                            />
                            <h2 className="mb-2 text-2xl font-bold text-gray-800">
                                No Rooms Yet
                            </h2>
                            <p className="mb-6 text-gray-600">
                                Start by adding rooms to your boarding house.
                                You can specify room types, pricing, and
                                amenities.
                            </p>
                            <button
                                onClick={() =>
                                    router.visit(
                                        `/agent/boarding-houses/${boardingHouse.id}/rooms/create`,
                                    )
                                }
                                className="inline-flex items-center gap-2 rounded-lg bg-[#ef0d50] px-8 py-3 font-semibold text-white transition hover:bg-[#d00b45]"
                            >
                                <Plus size={20} />
                                Add Your First Room
                            </button>
                        </motion.div>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {rooms.map((room, index) => (
                                <motion.div
                                    key={room.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="overflow-hidden rounded-xl bg-white shadow-lg transition hover:shadow-xl"
                                >
                                    {/* Header */}
                                    <div className="border-b border-gray-200 p-6 pb-4">
                                        <div className="mb-2 flex items-start justify-between">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-800">
                                                    {room.name ||
                                                        `Room ${room.room_number}`}
                                                </h3>
                                                <p className="text-sm text-gray-600">
                                                    #{room.room_number}
                                                </p>
                                            </div>
                                            <div
                                                className={`flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${getStatusColor(room.status)}`}
                                            >
                                                {getStatusIcon(room.status)}
                                                <span className="capitalize">
                                                    {room.status}
                                                </span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 capitalize">
                                            {getRoomTypeName(room.type)}
                                        </p>
                                    </div>

                                    {/* Details */}
                                    <div className="space-y-3 p-6">
                                        {/* Price */}
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-600">
                                                Monthly Rent
                                            </span>
                                            <span className="text-xl font-bold text-[#ef0d50]">
                                                K
                                                {room.price_per_month.toLocaleString()}
                                            </span>
                                        </div>

                                        {/* Capacity */}
                                        <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                                            <div className="flex items-center gap-2">
                                                <Users
                                                    size={18}
                                                    className="text-gray-500"
                                                />
                                                <span className="text-sm text-gray-600">
                                                    Capacity
                                                </span>
                                            </div>
                                            <div className="text-sm">
                                                <span className="font-bold text-gray-800">
                                                    {room.current_occupancy}/
                                                    {room.bed_capacity}
                                                </span>
                                                <span className="ml-1 text-gray-500">
                                                    beds
                                                </span>
                                            </div>
                                        </div>

                                        {/* Features */}
                                        <div className="flex flex-wrap gap-2">
                                            {room.has_ensuite && (
                                                <span className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">
                                                    Ensuite
                                                </span>
                                            )}
                                            {room.has_balcony && (
                                                <span className="rounded bg-green-100 px-2 py-1 text-xs text-green-700">
                                                    Balcony
                                                </span>
                                            )}
                                            {room.has_ac && (
                                                <span className="rounded bg-purple-100 px-2 py-1 text-xs text-purple-700">
                                                    AC
                                                </span>
                                            )}
                                            {room.floor && (
                                                <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">
                                                    Floor {room.floor}
                                                </span>
                                            )}
                                            {room.size_sqm && (
                                                <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">
                                                    {room.size_sqm} m²
                                                </span>
                                            )}
                                        </div>

                                        {/* Amenities */}
                                        {room.amenities &&
                                            room.amenities.length > 0 && (
                                                <div>
                                                    <p className="mb-1 text-xs text-gray-500">
                                                        Amenities:
                                                    </p>
                                                    <div className="flex flex-wrap gap-1">
                                                        {room.amenities
                                                            .slice(0, 3)
                                                            .map(
                                                                (
                                                                    amenity,
                                                                    i,
                                                                ) => (
                                                                    <span
                                                                        key={i}
                                                                        className="rounded bg-yellow-50 px-2 py-1 text-xs text-yellow-700"
                                                                    >
                                                                        {
                                                                            amenity
                                                                        }
                                                                    </span>
                                                                ),
                                                            )}
                                                        {room.amenities.length >
                                                            3 && (
                                                            <span className="rounded bg-gray-50 px-2 py-1 text-xs text-gray-600">
                                                                +
                                                                {room.amenities
                                                                    .length -
                                                                    3}{' '}
                                                                more
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                        {room.description && (
                                            <p className="line-clamp-2 border-t pt-2 text-sm text-gray-600">
                                                {room.description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2 p-6 pt-0">
                                        <button
                                            onClick={() =>
                                                router.visit(
                                                    `/agent/boarding-houses/${boardingHouse.id}/rooms/${room.id}/edit`,
                                                )
                                            }
                                            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-2 font-semibold text-white transition hover:bg-blue-600"
                                        >
                                            <Edit size={16} />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleDelete(room.id)
                                            }
                                            className="rounded-lg bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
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
