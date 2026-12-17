import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Home, Star, Users, X, XCircle } from 'lucide-react';
import Layout from '../../layouts/Layout';

interface BoardingHouse {
    id: number;
    name: string;
    price_per_month: number;
    rooms_available: number;
    gender_preference: 'male' | 'female' | 'any';
    amenities: string[];
    latitude: number;
    longitude: number;
    walking_distance_m: number;
    cover_image: string | null;
    average_rating: number;
    review_count: number;
    deposit_amount: number | null;
    deposit_refundable: boolean;
    electricity_included: boolean;
    water_included: boolean;
    minimum_stay_months: number | null;
    curfew_time: string | null;
    visitors_allowed: boolean;
    pets_allowed: boolean;
    smoking_allowed: boolean;
    is_verified: boolean;
    university: {
        id: number;
        name: string;
    };
}

interface Props {
    auth: {
        user: any;
    };
    boardingHouses: BoardingHouse[];
}

export default function ComparisonIndex({ auth, boardingHouses }: Props) {
    const removeFromComparison = (boardingHouseId: number) => {
        router.post(
            '/comparison/remove',
            { boarding_house_id: boardingHouseId },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const clearAll = () => {
        if (confirm('Remove all boarding houses from comparison?')) {
            router.post(
                '/comparison/clear',
                {},
                {
                    onSuccess: () => {
                        router.visit('/boarding-houses');
                    },
                },
            );
        }
    };

    const viewDetails = (id: number) => {
        router.visit(`/boarding-houses/${id}`);
    };

    const ComparisonRow = ({
        label,
        values,
        type = 'text',
    }: {
        label: string;
        values: any[];
        type?: 'text' | 'boolean' | 'amenities' | 'price';
    }) => (
        <div className="grid grid-cols-[200px_repeat(4,1fr)] border-b border-gray-200">
            <div className="border-r border-gray-200 bg-gray-50 p-4 font-semibold text-gray-700">
                {label}
            </div>
            {values.map((value, index) => (
                <div
                    key={index}
                    className={`p-4 ${index < values.length - 1 ? 'border-r border-gray-200' : ''}`}
                >
                    {type === 'boolean' ? (
                        value ? (
                            <Check className="text-green-600" size={20} />
                        ) : (
                            <XCircle className="text-red-400" size={20} />
                        )
                    ) : type === 'amenities' ? (
                        <div className="flex flex-wrap gap-1">
                            {value && value.length > 0 ? (
                                value
                                    .slice(0, 3)
                                    .map((amenity: string, i: number) => (
                                        <span
                                            key={i}
                                            className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700"
                                        >
                                            {amenity}
                                        </span>
                                    ))
                            ) : (
                                <span className="text-sm text-gray-400">
                                    None
                                </span>
                            )}
                            {value && value.length > 3 && (
                                <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600">
                                    +{value.length - 3}
                                </span>
                            )}
                        </div>
                    ) : type === 'price' ? (
                        <span className="text-lg font-bold text-[#ef0d50]">
                            K{value?.toLocaleString() || 'N/A'}
                        </span>
                    ) : (
                        <span className="text-gray-800">{value || 'N/A'}</span>
                    )}
                </div>
            ))}
        </div>
    );

    // Fill empty slots with placeholders
    const displayHouses = [...boardingHouses];
    while (displayHouses.length < 4) {
        displayHouses.push(null as any);
    }

    return (
        <Layout user={auth.user}>
            <Head title="Compare Boarding Houses" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-pink-50 px-4 py-12">
                <div className="mx-auto max-w-7xl">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold text-gray-800">
                                    Compare Boarding Houses
                                </h1>
                                <p className="mt-2 text-gray-600">
                                    Compare up to 4 boarding houses side by side
                                </p>
                            </div>
                            {boardingHouses.length > 0 && (
                                <button
                                    onClick={clearAll}
                                    className="rounded-lg bg-red-500 px-6 py-3 text-white transition hover:bg-red-600"
                                >
                                    Clear All
                                </button>
                            )}
                        </div>
                    </motion.div>

                    {boardingHouses.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="rounded-xl bg-white p-12 text-center shadow-lg"
                        >
                            <Home
                                size={64}
                                className="mx-auto mb-4 text-gray-300"
                            />
                            <h2 className="mb-2 text-2xl font-bold text-gray-800">
                                No Boarding Houses to Compare
                            </h2>
                            <p className="mb-6 text-gray-600">
                                Add boarding houses from the browse page to
                                compare them side by side.
                            </p>
                            <button
                                onClick={() => router.visit('/boarding-houses')}
                                className="rounded-lg bg-[#ef0d50] px-8 py-3 text-white transition hover:bg-[#d00b45]"
                            >
                                Browse Boarding Houses
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="overflow-hidden rounded-xl bg-white shadow-lg"
                        >
                            {/* Header Row with Images */}
                            <div className="grid grid-cols-[200px_repeat(4,1fr)]">
                                <div className="border-r border-b border-gray-200 bg-gray-50 p-4"></div>
                                {displayHouses.map((house, index) => (
                                    <div
                                        key={index}
                                        className={`border-b border-gray-200 ${index < displayHouses.length - 1 ? 'border-r' : ''}`}
                                    >
                                        {house ? (
                                            <div className="relative">
                                                {/* Remove Button */}
                                                <button
                                                    onClick={() =>
                                                        removeFromComparison(
                                                            house.id,
                                                        )
                                                    }
                                                    className="absolute top-2 right-2 z-10 rounded-full bg-white/90 p-2 transition hover:bg-red-500 hover:text-white"
                                                >
                                                    <X size={18} />
                                                </button>

                                                {/* Image */}
                                                <div className="h-48 bg-gray-200">
                                                    {house.cover_image ? (
                                                        <img
                                                            src={
                                                                house.cover_image
                                                            }
                                                            alt={house.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full w-full items-center justify-center">
                                                            <Users
                                                                size={48}
                                                                className="text-gray-400"
                                                            />
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Name */}
                                                <div className="p-4">
                                                    <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-800">
                                                        {house.name}
                                                    </h3>
                                                    {house.average_rating >
                                                        0 && (
                                                        <div className="mb-2 flex items-center gap-1">
                                                            <Star
                                                                className="text-yellow-500"
                                                                size={16}
                                                                fill="currentColor"
                                                            />
                                                            <span className="font-semibold">
                                                                {house.average_rating.toFixed(
                                                                    1,
                                                                )}
                                                            </span>
                                                            <span className="text-sm text-gray-500">
                                                                (
                                                                {
                                                                    house.review_count
                                                                }
                                                                )
                                                            </span>
                                                        </div>
                                                    )}
                                                    <button
                                                        onClick={() =>
                                                            viewDetails(
                                                                house.id,
                                                            )
                                                        }
                                                        className="w-full rounded-lg bg-[#ef0d50] px-4 py-2 text-sm text-white transition hover:bg-[#d00b45]"
                                                    >
                                                        View Details
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex h-80 items-center justify-center text-gray-400">
                                                <div className="text-center">
                                                    <Home
                                                        size={48}
                                                        className="mx-auto mb-2 opacity-30"
                                                    />
                                                    <p className="text-sm">
                                                        Empty Slot
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Comparison Rows */}
                            <div className="overflow-x-auto">
                                {/* Basic Information */}
                                <div className="bg-gray-100 p-3 font-bold text-gray-700">
                                    Basic Information
                                </div>
                                <ComparisonRow
                                    label="Monthly Price"
                                    values={displayHouses.map(
                                        (h) => h?.price_per_month,
                                    )}
                                    type="price"
                                />
                                <ComparisonRow
                                    label="Rooms Available"
                                    values={displayHouses.map(
                                        (h) => h?.rooms_available,
                                    )}
                                />
                                <ComparisonRow
                                    label="Gender Preference"
                                    values={displayHouses.map((h) =>
                                        h?.gender_preference === 'any'
                                            ? 'Co-ed'
                                            : h?.gender_preference,
                                    )}
                                />
                                <ComparisonRow
                                    label="University"
                                    values={displayHouses.map(
                                        (h) => h?.university?.name,
                                    )}
                                />
                                <ComparisonRow
                                    label="Walking Distance"
                                    values={displayHouses.map((h) =>
                                        h
                                            ? `${Math.round(h.walking_distance_m)} m`
                                            : null,
                                    )}
                                />
                                <ComparisonRow
                                    label="Verified Owner"
                                    values={displayHouses.map(
                                        (h) => h?.is_verified,
                                    )}
                                    type="boolean"
                                />

                                {/* Financial Terms */}
                                <div className="bg-gray-100 p-3 font-bold text-gray-700">
                                    Financial Terms
                                </div>
                                <ComparisonRow
                                    label="Deposit Amount"
                                    values={displayHouses.map((h) =>
                                        h?.deposit_amount
                                            ? `K${h.deposit_amount.toLocaleString()}`
                                            : 'Not specified',
                                    )}
                                />
                                <ComparisonRow
                                    label="Deposit Refundable"
                                    values={displayHouses.map(
                                        (h) => h?.deposit_refundable,
                                    )}
                                    type="boolean"
                                />
                                <ComparisonRow
                                    label="Minimum Stay"
                                    values={displayHouses.map((h) =>
                                        h?.minimum_stay_months
                                            ? `${h.minimum_stay_months} months`
                                            : 'Flexible',
                                    )}
                                />

                                {/* Utilities */}
                                <div className="bg-gray-100 p-3 font-bold text-gray-700">
                                    Utilities
                                </div>
                                <ComparisonRow
                                    label="Electricity Included"
                                    values={displayHouses.map(
                                        (h) => h?.electricity_included,
                                    )}
                                    type="boolean"
                                />
                                <ComparisonRow
                                    label="Water Included"
                                    values={displayHouses.map(
                                        (h) => h?.water_included,
                                    )}
                                    type="boolean"
                                />

                                {/* House Rules */}
                                <div className="bg-gray-100 p-3 font-bold text-gray-700">
                                    House Rules
                                </div>
                                <ComparisonRow
                                    label="Curfew Time"
                                    values={displayHouses.map(
                                        (h) => h?.curfew_time || 'None',
                                    )}
                                />
                                <ComparisonRow
                                    label="Visitors Allowed"
                                    values={displayHouses.map(
                                        (h) => h?.visitors_allowed,
                                    )}
                                    type="boolean"
                                />
                                <ComparisonRow
                                    label="Pets Allowed"
                                    values={displayHouses.map(
                                        (h) => h?.pets_allowed,
                                    )}
                                    type="boolean"
                                />
                                <ComparisonRow
                                    label="Smoking Allowed"
                                    values={displayHouses.map(
                                        (h) => h?.smoking_allowed,
                                    )}
                                    type="boolean"
                                />

                                {/* Amenities */}
                                <div className="bg-gray-100 p-3 font-bold text-gray-700">
                                    Amenities
                                </div>
                                <ComparisonRow
                                    label="Available Amenities"
                                    values={displayHouses.map(
                                        (h) => h?.amenities || [],
                                    )}
                                    type="amenities"
                                />
                            </div>

                            {/* Footer Actions */}
                            <div className="border-t border-gray-200 bg-gray-50 p-6">
                                <div className="flex justify-center gap-4">
                                    <button
                                        onClick={() =>
                                            router.visit('/boarding-houses')
                                        }
                                        className="rounded-lg bg-gray-200 px-6 py-3 text-gray-700 transition hover:bg-gray-300"
                                    >
                                        Browse More
                                    </button>
                                    <button
                                        onClick={() =>
                                            router.visit('/favorites')
                                        }
                                        className="flex items-center gap-2 rounded-lg bg-[#ef0d50] px-6 py-3 text-white transition hover:bg-[#d00b45]"
                                    >
                                        View Favorites
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
