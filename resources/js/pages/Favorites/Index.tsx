import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, MapPin, Plus, Users } from 'lucide-react';
import { useState } from 'react';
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
    university: {
        id: number;
        name: string;
    };
}

interface Favorite {
    id: number;
    boarding_house: BoardingHouse;
    notes: string | null;
    created_at: string;
}

interface Props {
    auth: {
        user: any;
    };
    favorites: Favorite[];
}

export default function FavoritesIndex({ auth, favorites }: Props) {
    const [localFavorites, setLocalFavorites] = useState(favorites);

    const removeFavorite = (boardingHouseId: number) => {
        if (confirm('Remove this boarding house from your favorites?')) {
            router.post(
                '/favorites/toggle',
                { boarding_house_id: boardingHouseId },
                {
                    onSuccess: () => {
                        setLocalFavorites((prev) =>
                            prev.filter(
                                (f) => f.boarding_house.id !== boardingHouseId,
                            ),
                        );
                    },
                },
            );
        }
    };

    const addToComparison = (boardingHouseId: number) => {
        router.post(
            '/comparison/add',
            { boarding_house_id: boardingHouseId },
            {
                onSuccess: () => {
                    alert(
                        'Added to comparison! You can compare up to 4 boarding houses.',
                    );
                },
            },
        );
    };

    const viewDetails = (id: number) => {
        router.visit(`/boarding-houses/${id}`);
    };

    const getGenderBadge = (gender: string) => {
        const colors = {
            male: 'bg-blue-100 text-blue-700',
            female: 'bg-pink-100 text-pink-700',
            any: 'bg-purple-100 text-purple-700',
        };
        return colors[gender as keyof typeof colors] || colors.any;
    };

    return (
        <Layout user={auth.user}>
            <Head title="My Favorites" />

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
                                <h1 className="flex items-center gap-3 text-4xl font-bold text-gray-800">
                                    <Heart
                                        className="text-red-500"
                                        size={36}
                                        fill="currentColor"
                                    />
                                    My Favorites
                                </h1>
                                <p className="mt-2 text-gray-600">
                                    {localFavorites.length}{' '}
                                    {localFavorites.length === 1
                                        ? 'boarding house'
                                        : 'boarding houses'}{' '}
                                    saved
                                </p>
                            </div>
                            <button
                                onClick={() => router.visit('/comparison')}
                                className="flex items-center gap-2 rounded-lg bg-[#ef0d50] px-6 py-3 text-white transition hover:bg-[#d00b45]"
                            >
                                Compare Selected
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </motion.div>

                    {localFavorites.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="rounded-xl bg-white p-12 text-center shadow-lg"
                        >
                            <Heart
                                size={64}
                                className="mx-auto mb-4 text-gray-300"
                            />
                            <h2 className="mb-2 text-2xl font-bold text-gray-800">
                                No Favorites Yet
                            </h2>
                            <p className="mb-6 text-gray-600">
                                Start adding boarding houses to your favorites
                                to keep track of places you like!
                            </p>
                            <button
                                onClick={() => router.visit('/boarding-houses')}
                                className="rounded-lg bg-[#ef0d50] px-8 py-3 text-white transition hover:bg-[#d00b45]"
                            >
                                Browse Boarding Houses
                            </button>
                        </motion.div>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {localFavorites.map((favorite, index) => {
                                const house = favorite.boarding_house;
                                return (
                                    <motion.div
                                        key={favorite.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="group overflow-hidden rounded-xl bg-white shadow-lg transition hover:shadow-xl"
                                    >
                                        {/* Image */}
                                        <div
                                            className="relative h-48 cursor-pointer overflow-hidden bg-gray-200"
                                            onClick={() =>
                                                viewDetails(house.id)
                                            }
                                        >
                                            {house.cover_image ? (
                                                <img
                                                    src={house.cover_image}
                                                    alt={house.name}
                                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center">
                                                    <Users
                                                        size={48}
                                                        className="text-gray-400"
                                                    />
                                                </div>
                                            )}
                                            {/* Remove Favorite Button */}
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    removeFavorite(house.id);
                                                }}
                                                className="group/btn absolute top-3 right-3 rounded-full bg-white/90 p-2 transition hover:bg-red-500 hover:text-white"
                                                title="Remove from favorites"
                                            >
                                                <Heart
                                                    size={20}
                                                    className="text-red-500 group-hover/btn:text-white"
                                                    fill="currentColor"
                                                />
                                            </button>

                                            {/* Rating Badge */}
                                            {house.average_rating > 0 && (
                                                <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1">
                                                    <span className="text-yellow-500">
                                                        ★
                                                    </span>
                                                    <span className="font-semibold text-gray-800">
                                                        {house.average_rating.toFixed(
                                                            1,
                                                        )}
                                                    </span>
                                                    <span className="text-sm text-gray-600">
                                                        ({house.review_count})
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="p-5">
                                            <h3
                                                className="mb-2 cursor-pointer text-xl font-bold text-gray-800 transition hover:text-[#ef0d50]"
                                                onClick={() =>
                                                    viewDetails(house.id)
                                                }
                                            >
                                                {house.name}
                                            </h3>

                                            <div className="mb-3 flex items-center gap-2 text-sm text-gray-600">
                                                <MapPin size={16} />
                                                <span>
                                                    {house.university.name}
                                                </span>
                                            </div>

                                            <div className="mb-3 flex items-center gap-2">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs ${getGenderBadge(house.gender_preference)}`}
                                                >
                                                    {house.gender_preference ===
                                                    'any'
                                                        ? 'Co-ed'
                                                        : house.gender_preference
                                                              .charAt(0)
                                                              .toUpperCase() +
                                                          house.gender_preference.slice(
                                                              1,
                                                          )}
                                                </span>
                                                <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                                                    {house.rooms_available}{' '}
                                                    rooms
                                                </span>
                                            </div>

                                            <div className="mb-4 flex items-baseline gap-2">
                                                <span className="text-2xl font-bold text-[#ef0d50]">
                                                    K
                                                    {house.price_per_month.toLocaleString()}
                                                </span>
                                                <span className="text-sm text-gray-500">
                                                    /month
                                                </span>
                                            </div>

                                            {/* Personal Notes */}
                                            {favorite.notes && (
                                                <div className="mb-4 rounded border-l-4 border-yellow-400 bg-yellow-50 p-3">
                                                    <p className="text-sm text-gray-700 italic">
                                                        "{favorite.notes}"
                                                    </p>
                                                </div>
                                            )}

                                            {/* Amenities Preview */}
                                            {house.amenities &&
                                                house.amenities.length > 0 && (
                                                    <div className="mb-4 flex flex-wrap gap-1">
                                                        {house.amenities
                                                            .slice(0, 3)
                                                            .map(
                                                                (
                                                                    amenity,
                                                                    i,
                                                                ) => (
                                                                    <span
                                                                        key={i}
                                                                        className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600"
                                                                    >
                                                                        {
                                                                            amenity
                                                                        }
                                                                    </span>
                                                                ),
                                                            )}
                                                        {house.amenities
                                                            .length > 3 && (
                                                            <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600">
                                                                +
                                                                {house.amenities
                                                                    .length -
                                                                    3}{' '}
                                                                more
                                                            </span>
                                                        )}
                                                    </div>
                                                )}

                                            {/* Action Buttons */}
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() =>
                                                        viewDetails(house.id)
                                                    }
                                                    className="flex-1 rounded-lg bg-[#ef0d50] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d00b45]"
                                                >
                                                    View Details
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        addToComparison(
                                                            house.id,
                                                        )
                                                    }
                                                    className="rounded-lg bg-gray-100 px-4 py-2 text-gray-700 transition hover:bg-gray-200"
                                                    title="Add to comparison"
                                                >
                                                    <Plus size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
