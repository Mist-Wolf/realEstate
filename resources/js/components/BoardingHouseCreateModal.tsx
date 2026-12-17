import { router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface University {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
}

interface BoardingHouseCreateModalProps {
    isOpen: boolean;
    onClose: () => void;
    universities: University[];
}

const amenitiesOptions = [
    'WiFi',
    'Kitchen',
    'Parking',
    'Laundry',
    'Security',
    'Air Conditioning',
    'Study Area',
    'Common Room',
    'Gym',
    'Garden',
    'Pet Friendly',
];

export default function BoardingHouseCreateModal({
    isOpen,
    onClose,
    universities,
}: BoardingHouseCreateModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        university_id: '',
        price_per_month: '',
        rooms_available: '',
        gender_preference: 'any',
        description: '',
        latitude: '',
        longitude: '',
        amenities: [] as string[],
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleUniversityChange = (
        e: React.ChangeEvent<HTMLSelectElement>,
    ) => {
        const uniId = e.target.value;
        const selected = universities.find((u) => u.id === parseInt(uniId));

        if (selected) {
            setFormData((prev) => ({
                ...prev,
                university_id: uniId,
                latitude: selected.latitude.toString(),
                longitude: selected.longitude.toString(),
            }));
        }
    };

    const toggleAmenity = (amenity: string) => {
        setFormData((prev) => ({
            ...prev,
            amenities: prev.amenities.includes(amenity)
                ? prev.amenities.filter((a) => a !== amenity)
                : [...prev.amenities, amenity],
        }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setErrors({});
        setIsSubmitting(true);

        router.post('/boarding-houses', formData, {
            onSuccess: () => {
                onClose();
                setFormData({
                    name: '',
                    university_id: '',
                    price_per_month: '',
                    rooms_available: '',
                    gender_preference: 'any',
                    description: '',
                    latitude: '',
                    longitude: '',
                    amenities: [],
                });
            },
            onError: (errors) => {
                setErrors(errors);
                setIsSubmitting(false);
            },
            onFinish: () => {
                setIsSubmitting(false);
            },
        });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4"
                    >
                        <div className="my-8 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                            {/* Header */}
                            <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
                                <h2 className="text-2xl font-bold text-gray-900">
                                    Add Boarding House
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="rounded-full p-2 transition-colors hover:bg-gray-100"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            {/* Form */}
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6 p-6"
                            >
                                {/* Basic Information */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Basic Information
                                    </h3>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            Name{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    name: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                                            placeholder="e.g., Sunrise Boarding House"
                                            required
                                        />
                                        {errors.name && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            University{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <select
                                            value={formData.university_id}
                                            onChange={handleUniversityChange}
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                                            required
                                        >
                                            <option value="">
                                                Select a university
                                            </option>
                                            {universities.map((uni) => (
                                                <option
                                                    key={uni.id}
                                                    value={uni.id}
                                                >
                                                    {uni.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.university_id && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.university_id}
                                            </p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                                Price per Month (₱){' '}
                                                <span className="text-red-500">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="number"
                                                value={formData.price_per_month}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        price_per_month:
                                                            e.target.value,
                                                    })
                                                }
                                                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                                                placeholder="5000"
                                                min="0"
                                                step="100"
                                                required
                                            />
                                            {errors.price_per_month && (
                                                <p className="mt-1 text-sm text-red-500">
                                                    {errors.price_per_month}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                                Rooms Available{' '}
                                                <span className="text-red-500">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="number"
                                                value={formData.rooms_available}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        rooms_available:
                                                            e.target.value,
                                                    })
                                                }
                                                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                                                placeholder="10"
                                                min="1"
                                                required
                                            />
                                            {errors.rooms_available && (
                                                <p className="mt-1 text-sm text-red-500">
                                                    {errors.rooms_available}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            Gender Preference{' '}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <select
                                            value={formData.gender_preference}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    gender_preference:
                                                        e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                                            required
                                        >
                                            <option value="any">Any</option>
                                            <option value="male">
                                                Male Only
                                            </option>
                                            <option value="female">
                                                Female Only
                                            </option>
                                        </select>
                                        {errors.gender_preference && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.gender_preference}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            Description
                                        </label>
                                        <textarea
                                            value={formData.description}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    description: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                                            placeholder="Describe your boarding house..."
                                            rows={4}
                                            maxLength={1000}
                                        />
                                        {errors.description && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Location (Auto-filled)
                                    </h3>
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                                Latitude
                                            </label>
                                            <input
                                                type="number"
                                                value={formData.latitude}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        latitude:
                                                            e.target.value,
                                                    })
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 text-gray-900"
                                                placeholder="Auto-filled from university"
                                                step="any"
                                                readOnly
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                                Longitude
                                            </label>
                                            <input
                                                type="number"
                                                value={formData.longitude}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        longitude:
                                                            e.target.value,
                                                    })
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 text-gray-900"
                                                placeholder="Auto-filled from university"
                                                step="any"
                                                readOnly
                                            />
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Coordinates are automatically set based
                                        on the selected university. You can
                                        adjust them if needed.
                                    </p>
                                </div>

                                {/* Amenities */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Amenities
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                                        {amenitiesOptions.map((amenity) => (
                                            <label
                                                key={amenity}
                                                className="flex cursor-pointer items-center space-x-2"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={formData.amenities.includes(
                                                        amenity,
                                                    )}
                                                    onChange={() =>
                                                        toggleAmenity(amenity)
                                                    }
                                                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                />
                                                <span className="text-sm text-gray-700">
                                                    {amenity}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center justify-end space-x-3 border-t border-gray-200 pt-4">
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="rounded-lg px-6 py-2.5 text-gray-700 transition-colors hover:bg-gray-100"
                                        disabled={isSubmitting}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="rounded-lg bg-blue-600 px-6 py-2.5 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                                    >
                                        {isSubmitting
                                            ? 'Adding...'
                                            : 'Add Boarding House'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
