import { Head, router } from '@inertiajs/react';
import Layout from '../../layouts/Layout';
import { motion } from 'framer-motion';
import { MapPin, DollarSign, Users, Home, Search, Sliders, Map, Heart, Plus, Star } from 'lucide-react';
import { useState } from 'react';

interface University {
    id: number;
    name: string;
    type: 'university' | 'college' | 'other';
    latitude: number;
    longitude: number;
    is_verified: boolean;
}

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
    average_rating?: number;
    review_count?: number;
    cover_image?: string | null;
    is_favorited?: boolean;
    university: {
        id: number;
        name: string;
    };
    owner: {
        id: number;
        name: string;
        email: string;
    };
}

interface Props {
    boardingHouses: BoardingHouse[];
    universities: University[];
    filters: {
        university_id?: number;
        max_distance?: number;
        max_price?: number;
        gender?: string;
    };
}

export default function BoardingHousesIndex({ boardingHouses, universities, filters }: Props) {
    // Parse amenities from JSON string to array
    const parsedBoardingHouses = boardingHouses.map(house => ({
        ...house,
        amenities: typeof house.amenities === 'string' 
            ? JSON.parse(house.amenities) 
            : house.amenities
    }));

    const [showFilters, setShowFilters] = useState(false);
    const [showMap, setShowMap] = useState(false);
    const [selectedUniversity, setSelectedUniversity] = useState(filters.university_id || '');
    const [maxDistance, setMaxDistance] = useState(filters.max_distance || 5000);
    const [maxPrice, setMaxPrice] = useState(filters.max_price || 5000);
    const [gender, setGender] = useState(filters.gender || '');

    const handleSearch = () => {
        router.get('/boarding-houses', {
            university_id: selectedUniversity,
            max_distance: maxDistance,
            max_price: maxPrice,
            gender: gender,
        }, { preserveState: true });
    };

    return (
        <Layout>
            <Head title="Student Boarding Houses" />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative bg-gradient-to-r from-[#001730] to-[#002347] py-20"
            >
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-center"
                    >
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                            Find Your Perfect Boarding House
                        </h1>
                        <p className="text-xs sm:text-sm md:text-base text-gray-300">
                            Search for student accommodation near your university
                        </p>
                    </motion.div>
                </div>
            </motion.section>

            {/* Search & Filter Section */}
            <section className="py-8 bg-white shadow-lg sticky top-0 z-30">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap gap-4 items-center justify-between">
                        <div className="flex flex-wrap gap-4 items-center flex-1">
                            <div className="flex flex-col">
                                <select
                                    value={selectedUniversity}
                                    onChange={(e) => setSelectedUniversity(e.target.value)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                >
                                    <option value="">Select University/College</option>
                                    {universities.map((uni) => (
                                        <option key={uni.id} value={uni.id}>
                                            {uni.name} {uni.type === 'college' ? '(College)' : ''}
                                        </option>
                                    ))}
                                </select>
                                <span className="text-xs text-green-600 mt-1 ml-1">✓ Verified institutions only</span>
                            </div>

                            <div className="flex items-center gap-2">
                                <label className="text-sm text-gray-600">Max Distance:</label>
                                <input
                                    type="range"
                                    min="500"
                                    max="10000"
                                    step="500"
                                    value={maxDistance}
                                    onChange={(e) => setMaxDistance(Number(e.target.value))}
                                    className="w-32"
                                />
                                <span className="text-sm font-semibold text-gray-700">
                                    {(maxDistance / 1000).toFixed(1)}km
                                </span>
                            </div>

                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                            >
                                <Sliders size={18} />
                                More Filters
                            </button>

                            <button
                                onClick={handleSearch}
                                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white rounded-lg hover:shadow-lg transition"
                            >
                                <Search size={18} />
                                Search
                            </button>
                        </div>

                        <button
                            onClick={() => setShowMap(!showMap)}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        >
                            <Map size={18} />
                            {showMap ? 'Hide Map' : 'Show Map'}
                        </button>
                    </div>

                    {/* Advanced Filters */}
                    {showFilters && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-4 p-4 bg-gray-50 rounded-lg"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Max Price (per month)
                                    </label>
                                    <input
                                        type="number"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                        placeholder="Enter max price"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Gender Preference
                                    </label>
                                    <select
                                        value={gender}
                                        onChange={(e) => setGender(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                    >
                                        <option value="">Any</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                    </select>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Results Section */}
            <section className="py-12 bg-[#e1f2f7]">
                <div className="container mx-auto px-4">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">
                            {parsedBoardingHouses.length} Boarding House{parsedBoardingHouses.length !== 1 ? 's' : ''} Found
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {parsedBoardingHouses.map((house, index) => (
                            <motion.div
                                key={house.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="bg-white rounded-xl shadow-lg overflow-hidden"
                            >
                                <div className="h-40 w-full overflow-hidden bg-gray-200 flex items-center justify-center">
                                    {house.cover_image ? (
                                        <img src={house.cover_image} alt={house.name} className="h-40 w-full object-cover" />
                                    ) : (
                                        <div className="text-gray-400 text-center">
                                            <Home size={48} className="mx-auto mb-2" />
                                            <span className="text-sm">No Image</span>
                                        </div>
                                    )}
                                </div>
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800">{house.name}</h3>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                            house.gender_preference === 'male'
                                                ? 'bg-blue-100 text-blue-800'
                                                : house.gender_preference === 'female'
                                                ? 'bg-pink-100 text-pink-800'
                                                : 'bg-gray-100 text-gray-800'
                                        }`}>
                                            {house.gender_preference === 'any' ? 'Mixed' : house.gender_preference}
                                        </span>
                                    </div>

                                    <div className="space-y-3 mb-4">
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <MapPin size={18} className="text-[#ef0d50]" />
                                            <span className="text-sm">{house.university.name}</span>
                                        </div>

                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Home size={18} className="text-[#ef0d50]" />
                                            <span className="text-sm">
                                                {(house.walking_distance_m / 1000).toFixed(2)}km away
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Users size={18} className="text-[#ef0d50]" />
                                            <span className="text-sm">{house.rooms_available} rooms available</span>
                                        </div>

                                        {house.average_rating !== undefined && (
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Star size={18} className="text-yellow-500" />
                                                <span className="text-sm font-semibold">{house.average_rating?.toFixed(1)}</span>
                                                <span className="text-xs text-gray-500">({house.review_count} reviews)</span>
                                            </div>
                                        )}
                                    </div>

                                    {house.amenities && house.amenities.length > 0 && (
                                        <div className="mb-4">
                                            <div className="flex flex-wrap gap-2">
                                                {house.amenities.slice(0, 3).map((amenity: string, i: number) => (
                                                    <span
                                                        key={i}
                                                        className="px-2 py-1 bg-[#e5bace] text-gray-700 rounded text-xs"
                                                    >
                                                        {amenity}
                                                    </span>
                                                ))}
                                                {house.amenities.length > 3 && (
                                                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                                                        +{house.amenities.length - 3} more
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between pt-4 border-t">
                                        <div className="flex items-center gap-2">
                                            <DollarSign size={18} className="text-green-600" />
                                            <span className="text-2xl font-bold text-green-600">
                                                K{house.price_per_month.toLocaleString()}
                                            </span>
                                            <span className="text-sm text-gray-500">/month</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => router.visit(`/boarding-houses/${house.id}`)}
                                                className="px-3 py-2 text-sm bg-[#ef0d50] text-white rounded-lg hover:bg-[#eb3a70]"
                                            >
                                                View
                                            </button>
                                            <button
                                                onClick={() => fetch('/favorites/toggle', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ boarding_house_id: house.id }) }).then(() => router.reload())}
                                                className={`px-3 py-2 text-sm rounded-lg border ${house.is_favorited ? 'bg-pink-600 text-white border-pink-600' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                                title="Add to Favorites"
                                            >
                                                <Heart size={16} />
                                            </button>
                                            <button
                                                onClick={() => fetch('/comparison/add', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ boarding_house_id: house.id }) })}
                                                className="px-3 py-2 text-sm rounded-lg border bg-white text-gray-700 hover:bg-gray-50"
                                                title="Add to Comparison"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-4 border-t">
                                        <p className="text-sm text-gray-600">
                                            Owner: <span className="font-semibold">{house.owner.name}</span>
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {parsedBoardingHouses.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-20"
                        >
                            <Home size={64} className="mx-auto text-gray-400 mb-4" />
                            <h3 className="text-2xl font-bold text-gray-600 mb-2">No boarding houses found</h3>
                            <p className="text-gray-500">Try adjusting your search filters</p>
                        </motion.div>
                    )}
                </div>
            </section>
        </Layout>
    );
}
