import { Head, Link, router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Bath,
    Bed,
    Building2,
    Calendar,
    ChevronDown,
    Eye,
    Filter,
    Grid3x3,
    Home,
    LayoutList,
    Map,
    MapPin,
    Search,
    User,
    X,
} from 'lucide-react';
import { useState } from 'react';
import Layout from '../../layouts/Layout';

interface PropertyImage {
    id: number;
    property_id: number;
    image_url: string;
}

interface Property {
    id: number;
    title: string;
    description: string;
    type: 'rent' | 'sale';
    bedrooms: number;
    bathrooms: number;
    price: string; // Decimal comes as string
    address: string;
    furnished: boolean;
    status: 'available' | 'sold' | 'rented';
    created_at: string;
    user: {
        name: string;
    };
    images: PropertyImage[];
}

interface PropertiesIndexProps {
    auth?: {
        user?: any;
    };
    properties: Property[];
    filters?: {
        search?: string;
        type?: string;
        min_price?: string;
        max_price?: string;
        bedrooms?: string;
        furnished?: string;
    };
}

export default function PropertiesIndex({
    auth,
    properties,
    filters = {},
}: PropertiesIndexProps) {
    const [showFilters, setShowFilters] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [sortBy, setSortBy] = useState('newest');
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedType, setSelectedType] = useState(filters.type || '');
    const [minPrice, setMinPrice] = useState(filters.min_price || '');
    const [maxPrice, setMaxPrice] = useState(filters.max_price || '');
    const [bedroomsFilter, setBedroomsFilter] = useState(
        filters.bedrooms || '',
    );
    const [furnishedFilter, setFurnishedFilter] = useState(
        filters.furnished || '',
    );

    const handleSearch = () => {
        const params: any = {};
        if (searchTerm) params.search = searchTerm;
        if (selectedType) params.type = selectedType;
        if (minPrice) params.min_price = minPrice;
        if (maxPrice) params.max_price = maxPrice;
        if (bedroomsFilter) params.bedrooms = bedroomsFilter;
        if (furnishedFilter) params.furnished = furnishedFilter;

        router.get('/properties', params);
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedType('');
        setMinPrice('');
        setMaxPrice('');
        setBedroomsFilter('');
        setFurnishedFilter('');
        router.get('/properties');
    };

    const getTypeColor = (type: string) => {
        return type === 'rent' ? 'bg-blue-500' : 'bg-green-500';
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'available':
                return 'bg-green-100 text-green-800 border-green-300';
            case 'sold':
                return 'bg-red-100 text-red-800 border-red-300';
            case 'rented':
                return 'bg-yellow-100 text-yellow-800 border-yellow-300';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-300';
        }
    };

    return (
        <Layout auth={auth}>
            <Head title="Properties" />

            {/* Modern Hero Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative h-[320px] overflow-hidden bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] sm:h-[360px] md:h-[400px]"
            >
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                        }}
                    ></div>
                </div>

                <div className="relative container mx-auto flex h-full items-center justify-center px-4">
                    <div className="max-w-4xl text-center">
                        <motion.div
                            initial={{ y: -30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h1 className="mb-4 text-xl font-bold text-white sm:text-2xl md:text-3xl lg:text-4xl">
                                Find Your{' '}
                                <span className="text-[#4ad7d1]">
                                    Dream Home
                                </span>
                            </h1>
                            <p className="mb-6 text-xs text-gray-200 sm:text-sm">
                                Discover premium properties across Zambia
                            </p>
                        </motion.div>

                        {/* Quick Stats */}
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="flex justify-center gap-6 text-white"
                        >
                            <div className="text-center">
                                <div className="text-xl font-bold text-[#4ad7d1] sm:text-2xl">
                                    {properties.length}
                                </div>
                                <div className="text-xs text-gray-300">
                                    Properties
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-xl font-bold text-[#4ad7d1] sm:text-2xl">
                                    {
                                        properties.filter(
                                            (p) => p.type === 'rent',
                                        ).length
                                    }
                                </div>
                                <div className="text-xs text-gray-300">
                                    For Rent
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-xl font-bold text-[#4ad7d1] sm:text-2xl">
                                    {
                                        properties.filter(
                                            (p) => p.type === 'sale',
                                        ).length
                                    }
                                </div>
                                <div className="text-xs text-gray-300">
                                    For Sale
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Decorative Wave */}
                <div className="absolute right-0 bottom-0 left-0">
                    <svg
                        viewBox="0 0 1440 120"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                            fill="white"
                        />
                    </svg>
                </div>
            </motion.div>

            {/* Search and Filters - Enhanced */}
            <div className="sticky top-0 z-10 border-b-2 border-[#e1f2f7] bg-white shadow-lg">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex flex-col gap-4">
                        {/* Search Bar */}
                        <div className="flex flex-wrap gap-2">
                            <div className="relative min-w-[250px] flex-1">
                                <Search
                                    className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    type="text"
                                    placeholder="Search by title, location, or neighborhood..."
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    onKeyPress={(e) =>
                                        e.key === 'Enter' && handleSearch()
                                    }
                                    className="w-full rounded-xl border-2 border-gray-200 py-3 pr-4 pl-10 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                />
                            </div>

                            <div className="flex gap-2">
                                <Link
                                    href="/properties/map"
                                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#001730] to-[#002347] px-6 py-3 text-white transition-all hover:scale-105 hover:shadow-lg"
                                >
                                    <Map size={20} />
                                    <span className="hidden font-medium sm:inline">
                                        Map View
                                    </span>
                                </Link>

                                <button
                                    onClick={() => setShowFilters(!showFilters)}
                                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-6 py-3 text-white transition-all hover:scale-105 hover:shadow-lg"
                                >
                                    <Filter size={20} />
                                    <span className="hidden font-medium sm:inline">
                                        Filters
                                    </span>
                                    <ChevronDown
                                        className={`transition-transform ${showFilters ? 'rotate-180' : ''}`}
                                        size={16}
                                    />
                                </button>

                                <button
                                    onClick={handleSearch}
                                    className="rounded-xl bg-[#4ad7d1] px-6 py-3 font-semibold text-[#001730] transition-all hover:scale-105 hover:shadow-lg"
                                >
                                    Search
                                </button>
                            </div>
                        </div>

                        {/* Advanced Filters */}
                        <AnimatePresence>
                            {showFilters && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="grid grid-cols-1 gap-4 rounded-2xl border-2 border-[#4ad7d1]/20 bg-gradient-to-br from-[#e1f2f7] to-[#e5bace]/30 p-6 md:grid-cols-3 lg:grid-cols-5">
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-[#001730]">
                                                Property Type
                                            </label>
                                            <select
                                                value={selectedType}
                                                onChange={(e) =>
                                                    setSelectedType(
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-2.5 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            >
                                                <option value="">
                                                    All Types
                                                </option>
                                                <option value="rent">
                                                    For Rent
                                                </option>
                                                <option value="sale">
                                                    For Sale
                                                </option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-[#001730]">
                                                Min Price (ZMW)
                                            </label>
                                            <input
                                                type="number"
                                                placeholder="0"
                                                value={minPrice}
                                                onChange={(e) =>
                                                    setMinPrice(e.target.value)
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-2.5 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-[#001730]">
                                                Max Price (ZMW)
                                            </label>
                                            <input
                                                type="number"
                                                placeholder="Any"
                                                value={maxPrice}
                                                onChange={(e) =>
                                                    setMaxPrice(e.target.value)
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-2.5 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-[#001730]">
                                                Bedrooms
                                            </label>
                                            <select
                                                value={bedroomsFilter}
                                                onChange={(e) =>
                                                    setBedroomsFilter(
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-2.5 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            >
                                                <option value="">Any</option>
                                                <option value="1">1+</option>
                                                <option value="2">2+</option>
                                                <option value="3">3+</option>
                                                <option value="4">4+</option>
                                                <option value="5">5+</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-[#001730]">
                                                Furnished
                                            </label>
                                            <select
                                                value={furnishedFilter}
                                                onChange={(e) =>
                                                    setFurnishedFilter(
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-2.5 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            >
                                                <option value="">Any</option>
                                                <option value="1">
                                                    Furnished
                                                </option>
                                                <option value="0">
                                                    Unfurnished
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="mt-3 flex justify-end">
                                        <button
                                            onClick={clearFilters}
                                            className="flex items-center gap-2 rounded-xl border-2 border-[#ef0d50] px-5 py-2 font-medium text-[#ef0d50] transition-all hover:bg-[#ef0d50] hover:text-white"
                                        >
                                            <X size={16} />
                                            Clear All Filters
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Properties Grid */}
            <div className="container mx-auto px-4 py-12">
                {/* View Controls */}
                <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-[#001730]">
                            {properties.length}{' '}
                            {properties.length === 1
                                ? 'Property'
                                : 'Properties'}{' '}
                            Available
                        </h2>
                        <p className="mt-1 text-gray-600">
                            Browse our curated selection of premium properties
                        </p>
                    </div>

                    <div className="flex gap-3">
                        {/* View Mode Toggle */}
                        <div className="flex rounded-xl bg-gray-100 p-1">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all ${
                                    viewMode === 'grid'
                                        ? 'bg-white text-[#ef0d50] shadow-md'
                                        : 'text-gray-600 hover:text-[#ef0d50]'
                                }`}
                            >
                                <Grid3x3 size={18} />
                                <span className="hidden font-medium sm:inline">
                                    Grid
                                </span>
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all ${
                                    viewMode === 'list'
                                        ? 'bg-white text-[#ef0d50] shadow-md'
                                        : 'text-gray-600 hover:text-[#ef0d50]'
                                }`}
                            >
                                <LayoutList size={18} />
                                <span className="hidden font-medium sm:inline">
                                    List
                                </span>
                            </button>
                        </div>

                        {/* Sort Dropdown */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="rounded-xl border-2 border-gray-200 bg-white px-4 py-2 font-medium text-gray-700 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="price-low">
                                Price: Low to High
                            </option>
                            <option value="price-high">
                                Price: High to Low
                            </option>
                        </select>
                    </div>
                </div>

                {properties.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-3xl border-2 border-dashed border-[#4ad7d1] bg-gradient-to-br from-[#e1f2f7] to-white py-20 text-center"
                    >
                        <div className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#ef0d50] to-[#eb3a70]">
                            <Home size={48} className="text-white" />
                        </div>
                        <h3 className="mb-2 text-2xl font-bold text-[#001730]">
                            No Properties Found
                        </h3>
                        <p className="mb-6 text-lg text-gray-600">
                            Try adjusting your search criteria
                        </p>
                        <button
                            onClick={clearFilters}
                            className="rounded-xl bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-8 py-3 font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
                        >
                            Clear All Filters
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            visible: {
                                transition: {
                                    staggerChildren: 0.08,
                                },
                            },
                        }}
                        className={
                            viewMode === 'grid'
                                ? 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
                                : 'flex flex-col gap-5'
                        }
                    >
                        {properties.map((property) =>
                            viewMode === 'grid' ? (
                                // Grid View Card
                                <motion.div
                                    key={property.id}
                                    variants={{
                                        hidden: { opacity: 0, y: 30 },
                                        visible: { opacity: 1, y: 0 },
                                    }}
                                    whileHover={{ y: -8 }}
                                    className="group overflow-hidden rounded-2xl border-2 border-transparent bg-white shadow-lg transition-all duration-500 hover:border-[#4ad7d1] hover:shadow-2xl"
                                >
                                    <div className="relative overflow-hidden">
                                        <motion.img
                                            whileHover={{ scale: 1.1 }}
                                            transition={{ duration: 0.5 }}
                                            src={
                                                property.images[0]?.image_url ||
                                                '/images/placeholder.jpg'
                                            }
                                            alt={property.title}
                                            className="h-52 w-full object-cover"
                                        />

                                        {/* Image Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

                                        {/* Badges */}
                                        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                                            <span
                                                className={`${getTypeColor(property.type)} rounded-full px-3 py-1 text-xs font-bold text-white uppercase shadow-lg backdrop-blur-sm`}
                                            >
                                                For {property.type}
                                            </span>
                                            {property.furnished && (
                                                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#001730] shadow-lg backdrop-blur-sm">
                                                    Furnished
                                                </span>
                                            )}
                                        </div>

                                        {/* Status Badge */}
                                        <div className="absolute top-3 right-3">
                                            <span
                                                className={`${getStatusColor(property.status)} rounded-full border-2 px-3 py-1 text-xs font-bold capitalize shadow-lg backdrop-blur-sm`}
                                            >
                                                {property.status}
                                            </span>
                                        </div>

                                        {/* Quick View Button */}
                                        <div className="absolute right-3 bottom-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                            <Link
                                                href={`/properties/${property.id}`}
                                                className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-[#001730] shadow-xl transition hover:bg-[#4ad7d1]"
                                            >
                                                <Eye size={16} />
                                                View
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <Link
                                            href={`/properties/${property.id}`}
                                            className="mb-2 line-clamp-1 block text-base font-bold text-[#001730] transition hover:text-[#ef0d50] sm:text-lg"
                                        >
                                            {property.title}
                                        </Link>

                                        <div className="mb-3 flex items-baseline gap-2">
                                            <h3 className="text-2xl font-bold text-[#ef0d50]">
                                                ZMW{' '}
                                                {parseFloat(
                                                    property.price,
                                                ).toLocaleString()}
                                            </h3>
                                            {property.type === 'rent' && (
                                                <span className="text-sm font-medium text-gray-500">
                                                    /month
                                                </span>
                                            )}
                                        </div>

                                        <div className="mb-3 flex gap-3 border-b border-gray-100 pb-3 text-gray-700">
                                            <span className="flex items-center gap-1.5 rounded-lg bg-[#e1f2f7] px-2.5 py-1.5">
                                                <Bed
                                                    size={16}
                                                    className="text-[#ef0d50]"
                                                />
                                                <span className="text-sm font-semibold">
                                                    {property.bedrooms}
                                                </span>
                                            </span>
                                            <span className="flex items-center gap-1.5 rounded-lg bg-[#e1f2f7] px-2.5 py-1.5">
                                                <Bath
                                                    size={16}
                                                    className="text-[#ef0d50]"
                                                />
                                                <span className="text-sm font-semibold">
                                                    {property.bathrooms}
                                                </span>
                                            </span>
                                            <span className="flex items-center gap-1.5 rounded-lg bg-[#e1f2f7] px-2.5 py-1.5">
                                                <Building2
                                                    size={16}
                                                    className="text-[#ef0d50]"
                                                />
                                                <span className="text-xs font-semibold">
                                                    {property.type === 'rent'
                                                        ? 'Rent'
                                                        : 'Sale'}
                                                </span>
                                            </span>
                                        </div>

                                        <p className="mb-3 line-clamp-1 flex items-start gap-2 text-sm text-gray-600">
                                            <MapPin
                                                size={16}
                                                className="mt-0.5 flex-shrink-0 text-[#ef0d50]"
                                            />
                                            <span className="font-medium">
                                                {property.address}
                                            </span>
                                        </p>

                                        <div className="flex items-center justify-between text-sm text-gray-500">
                                            <span className="flex items-center gap-1.5 font-medium">
                                                <User
                                                    size={16}
                                                    className="text-[#4ad7d1]"
                                                />
                                                {property.user.name}
                                            </span>
                                            <span className="flex items-center gap-1.5 font-medium">
                                                <Calendar
                                                    size={16}
                                                    className="text-[#4ad7d1]"
                                                />
                                                {new Date(
                                                    property.created_at,
                                                ).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                // List View Card
                                <motion.div
                                    key={property.id}
                                    variants={{
                                        hidden: { opacity: 0, x: -30 },
                                        visible: { opacity: 1, x: 0 },
                                    }}
                                    whileHover={{ x: 8 }}
                                    className="group overflow-hidden rounded-2xl border-2 border-transparent bg-white shadow-md transition-all duration-300 hover:border-[#4ad7d1] hover:shadow-xl"
                                >
                                    <div className="flex flex-col md:flex-row">
                                        <div className="relative h-56 flex-shrink-0 overflow-hidden md:h-auto md:w-72">
                                            <motion.img
                                                whileHover={{ scale: 1.1 }}
                                                transition={{ duration: 0.5 }}
                                                src={
                                                    property.images[0]
                                                        ?.image_url ||
                                                    '/images/placeholder.jpg'
                                                }
                                                alt={property.title}
                                                className="h-full w-full object-cover"
                                            />
                                            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                                                <span
                                                    className={`${getTypeColor(property.type)} rounded-full px-4 py-1.5 text-xs font-bold text-white uppercase shadow-lg`}
                                                >
                                                    For {property.type}
                                                </span>
                                                {property.furnished && (
                                                    <span className="rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-[#001730] shadow-lg">
                                                        Furnished
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex flex-1 flex-col justify-between p-6">
                                            <div>
                                                <div className="mb-3 flex items-start justify-between">
                                                    <Link
                                                        href={`/properties/${property.id}`}
                                                        className="flex-1 text-base font-bold text-[#001730] transition hover:text-[#ef0d50] sm:text-lg lg:text-xl"
                                                    >
                                                        {property.title}
                                                    </Link>
                                                    <span
                                                        className={`${getStatusColor(property.status)} ml-4 rounded-full border-2 px-4 py-1.5 text-xs font-bold capitalize`}
                                                    >
                                                        {property.status}
                                                    </span>
                                                </div>

                                                <div className="mb-4 flex items-baseline gap-2">
                                                    <h3 className="text-3xl font-bold text-[#ef0d50]">
                                                        ZMW{' '}
                                                        {parseFloat(
                                                            property.price,
                                                        ).toLocaleString()}
                                                    </h3>
                                                    {property.type ===
                                                        'rent' && (
                                                        <span className="text-sm font-medium text-gray-500">
                                                            /month
                                                        </span>
                                                    )}
                                                </div>

                                                <p className="mb-4 flex items-start gap-2 text-gray-600">
                                                    <MapPin
                                                        size={18}
                                                        className="mt-0.5 flex-shrink-0 text-[#ef0d50]"
                                                    />
                                                    <span className="font-medium">
                                                        {property.address}
                                                    </span>
                                                </p>

                                                <div className="mb-4 flex gap-4">
                                                    <span className="flex items-center gap-2 rounded-lg bg-[#e1f2f7] px-4 py-2">
                                                        <Bed
                                                            size={18}
                                                            className="text-[#ef0d50]"
                                                        />
                                                        <span className="font-semibold">
                                                            {property.bedrooms}{' '}
                                                            Beds
                                                        </span>
                                                    </span>
                                                    <span className="flex items-center gap-2 rounded-lg bg-[#e1f2f7] px-4 py-2">
                                                        <Bath
                                                            size={18}
                                                            className="text-[#ef0d50]"
                                                        />
                                                        <span className="font-semibold">
                                                            {property.bathrooms}{' '}
                                                            Baths
                                                        </span>
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                                <div className="flex gap-4 text-sm text-gray-500">
                                                    <span className="flex items-center gap-1.5 font-medium">
                                                        <User
                                                            size={16}
                                                            className="text-[#4ad7d1]"
                                                        />
                                                        {property.user.name}
                                                    </span>
                                                    <span className="flex items-center gap-1.5 font-medium">
                                                        <Calendar
                                                            size={16}
                                                            className="text-[#4ad7d1]"
                                                        />
                                                        {new Date(
                                                            property.created_at,
                                                        ).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <Link
                                                    href={`/properties/${property.id}`}
                                                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-6 py-2.5 font-bold text-white transition-all hover:scale-105 hover:shadow-lg"
                                                >
                                                    <Eye size={16} />
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ),
                        )}
                    </motion.div>
                )}
            </div>
        </Layout>
    );
}
