import { Head, router } from '@inertiajs/react';
import Layout from '../../layouts/Layout';
import { motion } from 'framer-motion';
import { Heart, MapPin, DollarSign, Users, Trash2, MessageCircle, Plus, ArrowRight } from 'lucide-react';
import { useState } from 'react';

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
            router.post('/favorites/toggle', 
                { boarding_house_id: boardingHouseId },
                {
                    onSuccess: () => {
                        setLocalFavorites(prev => prev.filter(f => f.boarding_house.id !== boardingHouseId));
                    }
                }
            );
        }
    };

    const addToComparison = (boardingHouseId: number) => {
        router.post('/comparison/add',
            { boarding_house_id: boardingHouseId },
            {
                onSuccess: () => {
                    alert('Added to comparison! You can compare up to 4 boarding houses.');
                }
            }
        );
    };

    const viewDetails = (id: number) => {
        router.visit(`/boarding-houses/${id}`);
    };

    const getGenderBadge = (gender: string) => {
        const colors = {
            male: 'bg-blue-100 text-blue-700',
            female: 'bg-pink-100 text-pink-700',
            any: 'bg-purple-100 text-purple-700'
        };
        return colors[gender as keyof typeof colors] || colors.any;
    };

    return (
        <Layout user={auth.user}>
            <Head title="My Favorites" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-pink-50 py-12 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
                                    <Heart className="text-red-500" size={36} fill="currentColor" />
                                    My Favorites
                                </h1>
                                <p className="text-gray-600 mt-2">
                                    {localFavorites.length} {localFavorites.length === 1 ? 'boarding house' : 'boarding houses'} saved
                                </p>
                            </div>
                            <button
                                onClick={() => router.visit('/comparison')}
                                className="flex items-center gap-2 px-6 py-3 bg-[#ef0d50] text-white rounded-lg hover:bg-[#d00b45] transition"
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
                            className="bg-white rounded-xl shadow-lg p-12 text-center"
                        >
                            <Heart size={64} className="mx-auto text-gray-300 mb-4" />
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Favorites Yet</h2>
                            <p className="text-gray-600 mb-6">
                                Start adding boarding houses to your favorites to keep track of places you like!
                            </p>
                            <button
                                onClick={() => router.visit('/boarding-houses')}
                                className="px-8 py-3 bg-[#ef0d50] text-white rounded-lg hover:bg-[#d00b45] transition"
                            >
                                Browse Boarding Houses
                            </button>
                        </motion.div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {localFavorites.map((favorite, index) => {
                                const house = favorite.boarding_house;
                                return (
                                    <motion.div
                                        key={favorite.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition group"
                                    >
                                        {/* Image */}
                                        <div 
                                            className="relative h-48 bg-gray-200 cursor-pointer overflow-hidden"
                                            onClick={() => viewDetails(house.id)}
                                        >
                                            {house.cover_image ? (
                                                <img
                                                    src={house.cover_image}
                                                    alt={house.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <Users size={48} className="text-gray-400" />
                                                </div>
                                            )}
                                            {/* Remove Favorite Button */}
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    removeFavorite(house.id);
                                                }}
                                                className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-red-500 hover:text-white transition group/btn"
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
                                                <div className="absolute bottom-3 left-3 px-3 py-1 bg-white/90 rounded-full flex items-center gap-1">
                                                    <span className="text-yellow-500">★</span>
                                                    <span className="font-semibold text-gray-800">
                                                        {house.average_rating.toFixed(1)}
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
                                                className="text-xl font-bold text-gray-800 mb-2 cursor-pointer hover:text-[#ef0d50] transition"
                                                onClick={() => viewDetails(house.id)}
                                            >
                                                {house.name}
                                            </h3>

                                            <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                                                <MapPin size={16} />
                                                <span>{house.university.name}</span>
                                            </div>

                                            <div className="flex items-center gap-2 mb-3">
                                                <span className={`text-xs px-3 py-1 rounded-full ${getGenderBadge(house.gender_preference)}`}>
                                                    {house.gender_preference === 'any' ? 'Co-ed' : house.gender_preference.charAt(0).toUpperCase() + house.gender_preference.slice(1)}
                                                </span>
                                                <span className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded-full">
                                                    {house.rooms_available} rooms
                                                </span>
                                            </div>

                                            <div className="flex items-baseline gap-2 mb-4">
                                                <span className="text-2xl font-bold text-[#ef0d50]">
                                                    K{house.price_per_month.toLocaleString()}
                                                </span>
                                                <span className="text-sm text-gray-500">/month</span>
                                            </div>

                                            {/* Personal Notes */}
                                            {favorite.notes && (
                                                <div className="mb-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded">
                                                    <p className="text-sm text-gray-700 italic">
                                                        "{favorite.notes}"
                                                    </p>
                                                </div>
                                            )}

                                            {/* Amenities Preview */}
                                            {house.amenities && house.amenities.length > 0 && (
                                                <div className="flex flex-wrap gap-1 mb-4">
                                                    {house.amenities.slice(0, 3).map((amenity, i) => (
                                                        <span
                                                            key={i}
                                                            className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded"
                                                        >
                                                            {amenity}
                                                        </span>
                                                    ))}
                                                    {house.amenities.length > 3 && (
                                                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                                                            +{house.amenities.length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            )}

                                            {/* Action Buttons */}
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => viewDetails(house.id)}
                                                    className="flex-1 px-4 py-2 bg-[#ef0d50] text-white rounded-lg hover:bg-[#d00b45] transition text-sm font-semibold"
                                                >
                                                    View Details
                                                </button>
                                                <button
                                                    onClick={() => addToComparison(house.id)}
                                                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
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
