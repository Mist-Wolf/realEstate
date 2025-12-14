import { Head, Link, router } from '@inertiajs/react';
import { Bed, Bath, User, Calendar, MapPin, Search, Filter, X, Home, Building2, ChevronDown, Map, Grid3x3, LayoutList, Heart, Eye, ArrowUpDown, TrendingUp, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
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

export default function PropertiesIndex({ auth, properties, filters = {} }: PropertiesIndexProps) {
    const [showFilters, setShowFilters] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [sortBy, setSortBy] = useState('newest');
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedType, setSelectedType] = useState(filters.type || '');
    const [minPrice, setMinPrice] = useState(filters.min_price || '');
    const [maxPrice, setMaxPrice] = useState(filters.max_price || '');
    const [bedroomsFilter, setBedroomsFilter] = useState(filters.bedrooms || '');
    const [furnishedFilter, setFurnishedFilter] = useState(filters.furnished || '');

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
            case 'available': return 'bg-green-100 text-green-800 border-green-300';
            case 'sold': return 'bg-red-100 text-red-800 border-red-300';
            case 'rented': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
            default: return 'bg-gray-100 text-gray-800 border-gray-300';
        }
    };

    return (
        <Layout auth={auth}>
            <Head title="Properties" />

            {/* Modern Hero Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative h-[320px] sm:h-[360px] md:h-[400px] bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] overflow-hidden"
            >
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>

                <div className="relative h-full flex items-center justify-center container mx-auto px-4">
                    <div className="text-center max-w-4xl">
                        <motion.div
                            initial={{ y: -30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
                                Find Your <span className="text-[#4ad7d1]">Dream Home</span>
                            </h1>
                            <p className="text-xs sm:text-sm text-gray-200 mb-6">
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
                                <div className="text-xl sm:text-2xl font-bold text-[#4ad7d1]">{properties.length}</div>
                                <div className="text-xs text-gray-300">Properties</div>
                            </div>
                            <div className="text-center">
                                <div className="text-xl sm:text-2xl font-bold text-[#4ad7d1]">
                                    {properties.filter(p => p.type === 'rent').length}
                                </div>
                                <div className="text-xs text-gray-300">For Rent</div>
                            </div>
                            <div className="text-center">
                                <div className="text-xl sm:text-2xl font-bold text-[#4ad7d1]">
                                    {properties.filter(p => p.type === 'sale').length}
                                </div>
                                <div className="text-xs text-gray-300">For Sale</div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Decorative Wave */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
                    </svg>
                </div>
            </motion.div>

            {/* Search and Filters - Enhanced */}
            <div className="bg-white shadow-lg sticky top-0 z-10 border-b-2 border-[#e1f2f7]">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex flex-col gap-4">
                        {/* Search Bar */}
                        <div className="flex gap-2 flex-wrap">
                            <div className="flex-1 min-w-[250px] relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search by title, location, or neighborhood..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                />
                            </div>
                            
                            <div className="flex gap-2">
                                <Link
                                    href="/properties/map"
                                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#001730] to-[#002347] text-white rounded-xl hover:shadow-lg transition-all hover:scale-105"
                                >
                                    <Map size={20} />
                                    <span className="hidden sm:inline font-medium">Map View</span>
                                </Link>
                                
                                <button
                                    onClick={() => setShowFilters(!showFilters)}
                                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white rounded-xl hover:shadow-lg transition-all hover:scale-105"
                                >
                                    <Filter size={20} />
                                    <span className="hidden sm:inline font-medium">Filters</span>
                                    <ChevronDown className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} size={16} />
                                </button>
                                
                                <button
                                    onClick={handleSearch}
                                    className="px-6 py-3 bg-[#4ad7d1] text-[#001730] font-semibold rounded-xl hover:shadow-lg transition-all hover:scale-105"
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
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 p-6 bg-gradient-to-br from-[#e1f2f7] to-[#e5bace]/30 rounded-2xl border-2 border-[#4ad7d1]/20">
                                        <div>
                                            <label className="block text-sm font-semibold text-[#001730] mb-2">
                                                Property Type
                                            </label>
                                            <select
                                                value={selectedType}
                                                onChange={(e) => setSelectedType(e.target.value)}
                                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition bg-white"
                                            >
                                                <option value="">All Types</option>
                                                <option value="rent">For Rent</option>
                                                <option value="sale">For Sale</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-[#001730] mb-2">
                                                Min Price (ZMW)
                                            </label>
                                            <input
                                                type="number"
                                                placeholder="0"
                                                value={minPrice}
                                                onChange={(e) => setMinPrice(e.target.value)}
                                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition bg-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-[#001730] mb-2">
                                                Max Price (ZMW)
                                            </label>
                                            <input
                                                type="number"
                                                placeholder="Any"
                                                value={maxPrice}
                                                onChange={(e) => setMaxPrice(e.target.value)}
                                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition bg-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-[#001730] mb-2">
                                                Bedrooms
                                            </label>
                                            <select
                                                value={bedroomsFilter}
                                                onChange={(e) => setBedroomsFilter(e.target.value)}
                                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition bg-white"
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
                                            <label className="block text-sm font-semibold text-[#001730] mb-2">
                                                Furnished
                                            </label>
                                            <select
                                                value={furnishedFilter}
                                                onChange={(e) => setFurnishedFilter(e.target.value)}
                                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition bg-white"
                                            >
                                                <option value="">Any</option>
                                                <option value="1">Furnished</option>
                                                <option value="0">Unfurnished</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex justify-end mt-3">
                                        <button
                                            onClick={clearFilters}
                                            className="flex items-center gap-2 px-5 py-2 text-[#ef0d50] hover:bg-[#ef0d50] hover:text-white rounded-xl transition-all font-medium border-2 border-[#ef0d50]"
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
                <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-[#001730]">
                            {properties.length} {properties.length === 1 ? 'Property' : 'Properties'} Available
                        </h2>
                        <p className="text-gray-600 mt-1">Browse our curated selection of premium properties</p>
                    </div>
                    
                    <div className="flex gap-3">
                        {/* View Mode Toggle */}
                        <div className="flex bg-gray-100 rounded-xl p-1">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                                    viewMode === 'grid'
                                        ? 'bg-white text-[#ef0d50] shadow-md'
                                        : 'text-gray-600 hover:text-[#ef0d50]'
                                }`}
                            >
                                <Grid3x3 size={18} />
                                <span className="hidden sm:inline font-medium">Grid</span>
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                                    viewMode === 'list'
                                        ? 'bg-white text-[#ef0d50] shadow-md'
                                        : 'text-gray-600 hover:text-[#ef0d50]'
                                }`}
                            >
                                <LayoutList size={18} />
                                <span className="hidden sm:inline font-medium">List</span>
                            </button>
                        </div>

                        {/* Sort Dropdown */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent bg-white font-medium text-gray-700"
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>
                </div>
                
                {properties.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-20 bg-gradient-to-br from-[#e1f2f7] to-white rounded-3xl border-2 border-dashed border-[#4ad7d1]"
                    >
                        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] rounded-full mb-6">
                            <Home size={48} className="text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-[#001730] mb-2">No Properties Found</h3>
                        <p className="text-lg text-gray-600 mb-6">Try adjusting your search criteria</p>
                        <button
                            onClick={clearFilters}
                            className="px-8 py-3 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white font-semibold rounded-xl hover:shadow-lg transition-all hover:scale-105"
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
                                    staggerChildren: 0.08
                                }
                            }
                        }}
                        className={
                            viewMode === 'grid'
                                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                                : 'flex flex-col gap-5'
                        }
                    >
                        {properties.map((property) => (
                            viewMode === 'grid' ? (
                                // Grid View Card
                                <motion.div
                                    key={property.id}
                                    variants={{
                                        hidden: { opacity: 0, y: 30 },
                                        visible: { opacity: 1, y: 0 }
                                    }}
                                    whileHover={{ y: -8 }}
                                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-[#4ad7d1] group"
                                >
                                    <div className="relative overflow-hidden">
                                        <motion.img
                                            whileHover={{ scale: 1.1 }}
                                            transition={{ duration: 0.5 }}
                                            src={property.images[0]?.image_url || '/images/placeholder.jpg'}
                                            alt={property.title}
                                            className="w-full h-52 object-cover"
                                        />
                                        
                                        {/* Image Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        
                                        {/* Badges */}
                                        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                                            <span className={`${getTypeColor(property.type)} text-white px-3 py-1 rounded-full text-xs font-bold uppercase shadow-lg backdrop-blur-sm`}>
                                                For {property.type}
                                            </span>
                                            {property.furnished && (
                                                <span className="bg-white/90 text-[#001730] px-3 py-1 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm">
                                                    Furnished
                                                </span>
                                            )}
                                        </div>
                                        
                                        {/* Status Badge */}
                                        <div className="absolute top-3 right-3">
                                            <span className={`${getStatusColor(property.status)} px-3 py-1 rounded-full text-xs font-bold border-2 capitalize shadow-lg backdrop-blur-sm`}>
                                                {property.status}
                                            </span>
                                        </div>

                                        {/* Quick View Button */}
                                        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <Link
                                                href={`/properties/${property.id}`}
                                                className="flex items-center gap-2 bg-white text-[#001730] px-3 py-1.5 rounded-full font-bold text-sm shadow-xl hover:bg-[#4ad7d1] transition"
                                            >
                                                <Eye size={16} />
                                                View
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <Link
                                            href={`/properties/${property.id}`}
                                            className="text-base sm:text-lg font-bold hover:text-[#ef0d50] mb-2 block transition line-clamp-1 text-[#001730]"
                                        >
                                            {property.title}
                                        </Link>
                                        
                                        <div className="flex items-baseline gap-2 mb-3">
                                            <h3 className="text-2xl font-bold text-[#ef0d50]">
                                                ZMW {parseFloat(property.price).toLocaleString()}
                                            </h3>
                                            {property.type === 'rent' && (
                                                <span className="text-sm text-gray-500 font-medium">/month</span>
                                            )}
                                        </div>

                                        <div className="flex gap-3 text-gray-700 mb-3 pb-3 border-b border-gray-100">
                                            <span className="flex items-center gap-1.5 bg-[#e1f2f7] px-2.5 py-1.5 rounded-lg">
                                                <Bed size={16} className="text-[#ef0d50]" />
                                                <span className="font-semibold text-sm">{property.bedrooms}</span>
                                            </span>
                                            <span className="flex items-center gap-1.5 bg-[#e1f2f7] px-2.5 py-1.5 rounded-lg">
                                                <Bath size={16} className="text-[#ef0d50]" />
                                                <span className="font-semibold text-sm">{property.bathrooms}</span>
                                            </span>
                                            <span className="flex items-center gap-1.5 bg-[#e1f2f7] px-2.5 py-1.5 rounded-lg">
                                                <Building2 size={16} className="text-[#ef0d50]" />
                                                <span className="font-semibold text-xs">{property.type === 'rent' ? 'Rent' : 'Sale'}</span>
                                            </span>
                                        </div>

                                        <p className="flex items-start gap-2 text-gray-600 text-sm mb-3 line-clamp-1">
                                            <MapPin size={16} className="text-[#ef0d50] flex-shrink-0 mt-0.5" />
                                            <span className="font-medium">{property.address}</span>
                                        </p>

                                        <div className="flex justify-between items-center text-sm text-gray-500">
                                            <span className="flex items-center gap-1.5 font-medium">
                                                <User size={16} className="text-[#4ad7d1]" />
                                                {property.user.name}
                                            </span>
                                            <span className="flex items-center gap-1.5 font-medium">
                                                <Calendar size={16} className="text-[#4ad7d1]" />
                                                {new Date(property.created_at).toLocaleDateString()}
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
                                        visible: { opacity: 1, x: 0 }
                                    }}
                                    whileHover={{ x: 8 }}
                                    className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-[#4ad7d1] group"
                                >
                                    <div className="flex flex-col md:flex-row">
                                        <div className="relative md:w-72 h-56 md:h-auto overflow-hidden flex-shrink-0">
                                            <motion.img
                                                whileHover={{ scale: 1.1 }}
                                                transition={{ duration: 0.5 }}
                                                src={property.images[0]?.image_url || '/images/placeholder.jpg'}
                                                alt={property.title}
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                                                <span className={`${getTypeColor(property.type)} text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase shadow-lg`}>
                                                    For {property.type}
                                                </span>
                                                {property.furnished && (
                                                    <span className="bg-white/90 text-[#001730] px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
                                                        Furnished
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex-1 p-6 flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-start justify-between mb-3">
                                                    <Link
                                                        href={`/properties/${property.id}`}
                                                        className="text-base sm:text-lg lg:text-xl font-bold hover:text-[#ef0d50] transition text-[#001730] flex-1"
                                                    >
                                                        {property.title}
                                                    </Link>
                                                    <span className={`${getStatusColor(property.status)} px-4 py-1.5 rounded-full text-xs font-bold border-2 capitalize ml-4`}>
                                                        {property.status}
                                                    </span>
                                                </div>

                                                <div className="flex items-baseline gap-2 mb-4">
                                                    <h3 className="text-3xl font-bold text-[#ef0d50]">
                                                        ZMW {parseFloat(property.price).toLocaleString()}
                                                    </h3>
                                                    {property.type === 'rent' && (
                                                        <span className="text-sm text-gray-500 font-medium">/month</span>
                                                    )}
                                                </div>

                                                <p className="flex items-start gap-2 text-gray-600 mb-4">
                                                    <MapPin size={18} className="text-[#ef0d50] flex-shrink-0 mt-0.5" />
                                                    <span className="font-medium">{property.address}</span>
                                                </p>

                                                <div className="flex gap-4 mb-4">
                                                    <span className="flex items-center gap-2 bg-[#e1f2f7] px-4 py-2 rounded-lg">
                                                        <Bed size={18} className="text-[#ef0d50]" />
                                                        <span className="font-semibold">{property.bedrooms} Beds</span>
                                                    </span>
                                                    <span className="flex items-center gap-2 bg-[#e1f2f7] px-4 py-2 rounded-lg">
                                                        <Bath size={18} className="text-[#ef0d50]" />
                                                        <span className="font-semibold">{property.bathrooms} Baths</span>
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                                                <div className="flex gap-4 text-sm text-gray-500">
                                                    <span className="flex items-center gap-1.5 font-medium">
                                                        <User size={16} className="text-[#4ad7d1]" />
                                                        {property.user.name}
                                                    </span>
                                                    <span className="flex items-center gap-1.5 font-medium">
                                                        <Calendar size={16} className="text-[#4ad7d1]" />
                                                        {new Date(property.created_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <Link
                                                    href={`/properties/${property.id}`}
                                                    className="flex items-center gap-2 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white px-6 py-2.5 rounded-xl font-bold hover:shadow-lg transition-all hover:scale-105"
                                                >
                                                    <Eye size={16} />
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        ))}
                    </motion.div>
                )}
            </div>
        </Layout>
    );
}
