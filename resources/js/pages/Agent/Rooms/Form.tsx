import { Head, router, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowLeft, Bed, CheckCircle, DollarSign, Home } from 'lucide-react';
import Layout from '../../../layouts/Layout';

interface BoardingHouse {
    id: number;
    name: string;
}

interface Room {
    id?: number;
    room_number: string;
    name: string;
    type: 'single' | 'double' | 'shared' | 'self_contained' | 'studio';
    price_per_month: number;
    bed_capacity: number;
    current_occupancy: number;
    floor: number | null;
    size_sqm: number | null;
    amenities: string[];
    has_ensuite: boolean;
    has_balcony: boolean;
    has_ac: boolean;
    description: string;
    status: 'available' | 'occupied' | 'reserved' | 'maintenance';
}

interface Props {
    auth: {
        user: any;
    };
    boardingHouse: BoardingHouse;
    room?: Room;
    errors: any;
}

const ROOM_TYPES = [
    { value: 'single', label: 'Single Room', description: '1 person' },
    { value: 'double', label: 'Double Room', description: '2 people' },
    { value: 'shared', label: 'Shared Room', description: '3+ people' },
    {
        value: 'self_contained',
        label: 'Self-Contained',
        description: 'Private bathroom & kitchen',
    },
    { value: 'studio', label: 'Studio', description: 'Open plan living' },
];

const AMENITIES_OPTIONS = [
    { value: 'wifi', label: 'WiFi' },
    { value: 'desk', label: 'Study Desk' },
    { value: 'wardrobe', label: 'Wardrobe' },
    { value: 'tv', label: 'TV' },
    { value: 'fridge', label: 'Refrigerator' },
    { value: 'microwave', label: 'Microwave' },
    { value: 'kettle', label: 'Electric Kettle' },
    { value: 'safe', label: 'Safe' },
];

export default function RoomForm({ auth, boardingHouse, room, errors }: Props) {
    const isEdit = !!room;

    const { data, setData, post, put, processing } = useForm({
        boarding_house_id: boardingHouse.id,
        room_number: room?.room_number || '',
        name: room?.name || '',
        type: room?.type || 'single',
        price_per_month: room?.price_per_month || '',
        bed_capacity: room?.bed_capacity || 1,
        current_occupancy: room?.current_occupancy || 0,
        floor: room?.floor || 1,
        size_sqm: room?.size_sqm || '',
        amenities: room?.amenities || [],
        has_ensuite: room?.has_ensuite || false,
        has_balcony: room?.has_balcony || false,
        has_ac: room?.has_ac || false,
        description: room?.description || '',
        status: room?.status || 'available',
    });

    const toggleAmenity = (amenity: string) => {
        const newAmenities = data.amenities.includes(amenity)
            ? data.amenities.filter((a) => a !== amenity)
            : [...data.amenities, amenity];
        setData('amenities', newAmenities);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEdit && room) {
            put(`/agent/boarding-houses/${boardingHouse.id}/rooms/${room.id}`);
        } else {
            post(`/agent/boarding-houses/${boardingHouse.id}/rooms`);
        }
    };

    return (
        <Layout user={auth.user}>
            <Head title={isEdit ? 'Edit Room' : 'Add New Room'} />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-8">
                <div className="mx-auto max-w-4xl">
                    {/* Back Button */}
                    <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() =>
                            router.visit(
                                `/agent/boarding-houses/${boardingHouse.id}/rooms`,
                            )
                        }
                        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-800"
                    >
                        <ArrowLeft size={20} />
                        Back to Rooms
                    </motion.button>

                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="mb-2 text-4xl font-bold text-gray-800">
                            {isEdit ? 'Edit Room' : 'Add New Room'}
                        </h1>
                        <p className="text-gray-600">{boardingHouse.name}</p>
                    </motion.div>

                    {/* Form */}
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-xl bg-white p-8 shadow-lg"
                    >
                        {/* Room Identification */}
                        <div>
                            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-800">
                                <Home className="text-[#ef0d50]" />
                                Room Identification
                            </h2>
                            <div className="grid gap-6 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Room Number *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.room_number}
                                        onChange={(e) =>
                                            setData(
                                                'room_number',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="e.g., 101, A1, G-12"
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                    />
                                    {errors.room_number && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.room_number}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Room Name (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        placeholder="e.g., Deluxe Single, Master Suite"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Room Type */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Room Type *
                            </label>
                            <div className="grid gap-4 md:grid-cols-3">
                                {ROOM_TYPES.map((type) => (
                                    <label
                                        key={type.value}
                                        className={`relative flex cursor-pointer flex-col rounded-lg border-2 p-4 transition ${
                                            data.type === type.value
                                                ? 'border-[#ef0d50] bg-red-50'
                                                : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="type"
                                            value={type.value}
                                            checked={data.type === type.value}
                                            onChange={(e) =>
                                                setData(
                                                    'type',
                                                    e.target.value as any,
                                                )
                                            }
                                            className="sr-only"
                                        />
                                        <div className="font-semibold text-gray-800">
                                            {type.label}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            {type.description}
                                        </div>
                                        {data.type === type.value && (
                                            <CheckCircle
                                                className="absolute top-2 right-2 text-[#ef0d50]"
                                                size={20}
                                            />
                                        )}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Capacity & Pricing */}
                        <div>
                            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-800">
                                <DollarSign className="text-green-600" />
                                Capacity & Pricing
                            </h2>
                            <div className="grid gap-6 md:grid-cols-3">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Monthly Rent (K) *
                                    </label>
                                    <input
                                        type="number"
                                        value={data.price_per_month}
                                        onChange={(e) =>
                                            setData(
                                                'price_per_month',
                                                parseFloat(e.target.value),
                                            )
                                        }
                                        placeholder="1500"
                                        step="0.01"
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                    />
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Total Bed Capacity *
                                    </label>
                                    <input
                                        type="number"
                                        value={data.bed_capacity}
                                        onChange={(e) =>
                                            setData(
                                                'bed_capacity',
                                                parseInt(e.target.value),
                                            )
                                        }
                                        min="1"
                                        max="10"
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                    />
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Current Occupancy
                                    </label>
                                    <input
                                        type="number"
                                        value={data.current_occupancy}
                                        onChange={(e) =>
                                            setData(
                                                'current_occupancy',
                                                parseInt(e.target.value),
                                            )
                                        }
                                        min="0"
                                        max={data.bed_capacity}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Room Details */}
                        <div>
                            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-800">
                                <Bed className="text-blue-600" />
                                Room Details
                            </h2>
                            <div className="grid gap-6 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Floor
                                    </label>
                                    <input
                                        type="number"
                                        value={data.floor ?? ''}
                                        onChange={(e) =>
                                            setData(
                                                'floor',
                                                parseInt(e.target.value) || 1,
                                            )
                                        }
                                        placeholder="1"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                    />
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Size (sqm)
                                    </label>
                                    <input
                                        type="number"
                                        value={data.size_sqm ?? ''}
                                        onChange={(e) =>
                                            setData(
                                                'size_sqm',
                                                parseFloat(e.target.value) || 0,
                                            )
                                        }
                                        placeholder="15"
                                        step="0.1"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Special Features */}
                        <div>
                            <label className="mb-3 block text-sm font-semibold text-gray-700">
                                Special Features
                            </label>
                            <div className="grid gap-4 md:grid-cols-3">
                                <label className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-gray-300 p-4 transition hover:border-gray-400">
                                    <input
                                        type="checkbox"
                                        checked={data.has_ensuite}
                                        onChange={(e) =>
                                            setData(
                                                'has_ensuite',
                                                e.target.checked,
                                            )
                                        }
                                        className="h-5 w-5 rounded text-[#ef0d50] focus:ring-[#ef0d50]"
                                    />
                                    <div>
                                        <div className="font-semibold text-gray-800">
                                            Ensuite Bathroom
                                        </div>
                                        <div className="text-xs text-gray-600">
                                            Private bathroom
                                        </div>
                                    </div>
                                </label>
                                <label className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-gray-300 p-4 transition hover:border-gray-400">
                                    <input
                                        type="checkbox"
                                        checked={data.has_balcony}
                                        onChange={(e) =>
                                            setData(
                                                'has_balcony',
                                                e.target.checked,
                                            )
                                        }
                                        className="h-5 w-5 rounded text-[#ef0d50] focus:ring-[#ef0d50]"
                                    />
                                    <div>
                                        <div className="font-semibold text-gray-800">
                                            Balcony
                                        </div>
                                        <div className="text-xs text-gray-600">
                                            Private balcony
                                        </div>
                                    </div>
                                </label>
                                <label className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-gray-300 p-4 transition hover:border-gray-400">
                                    <input
                                        type="checkbox"
                                        checked={data.has_ac}
                                        onChange={(e) =>
                                            setData('has_ac', e.target.checked)
                                        }
                                        className="h-5 w-5 rounded text-[#ef0d50] focus:ring-[#ef0d50]"
                                    />
                                    <div>
                                        <div className="font-semibold text-gray-800">
                                            Air Conditioning
                                        </div>
                                        <div className="text-xs text-gray-600">
                                            AC unit included
                                        </div>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Room Amenities */}
                        <div>
                            <label className="mb-3 block text-sm font-semibold text-gray-700">
                                Room Amenities
                            </label>
                            <div className="grid gap-3 md:grid-cols-4">
                                {AMENITIES_OPTIONS.map((amenity) => (
                                    <label
                                        key={amenity.value}
                                        className={`flex cursor-pointer items-center gap-2 rounded-lg border-2 p-3 transition ${
                                            data.amenities.includes(
                                                amenity.value,
                                            )
                                                ? 'border-[#ef0d50] bg-red-50'
                                                : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={data.amenities.includes(
                                                amenity.value,
                                            )}
                                            onChange={() =>
                                                toggleAmenity(amenity.value)
                                            }
                                            className="h-4 w-4 rounded text-[#ef0d50] focus:ring-[#ef0d50]"
                                        />
                                        <span className="text-sm font-medium text-gray-700">
                                            {amenity.label}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Room Description
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                rows={4}
                                placeholder="Describe the room, its features, view, etc..."
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Room Status *
                            </label>
                            <select
                                value={data.status}
                                onChange={(e) =>
                                    setData('status', e.target.value as any)
                                }
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                            >
                                <option value="available">Available</option>
                                <option value="occupied">Occupied</option>
                                <option value="reserved">Reserved</option>
                                <option value="maintenance">
                                    Under Maintenance
                                </option>
                            </select>
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex gap-4 border-t pt-6">
                            <button
                                type="button"
                                onClick={() =>
                                    router.visit(
                                        `/agent/boarding-houses/${boardingHouse.id}/rooms`,
                                    )
                                }
                                className="rounded-lg bg-gray-200 px-8 py-3 font-semibold text-gray-700 transition hover:bg-gray-300"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex-1 rounded-lg bg-[#ef0d50] px-8 py-3 font-semibold text-white transition hover:bg-[#d00b45] disabled:opacity-50"
                            >
                                {processing
                                    ? 'Saving...'
                                    : isEdit
                                      ? 'Update Room'
                                      : 'Add Room'}
                            </button>
                        </div>
                    </motion.form>
                </div>
            </div>
        </Layout>
    );
}
