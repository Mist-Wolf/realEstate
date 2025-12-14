import { Head, router } from '@inertiajs/react';
import Layout from '../../layouts/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Building, Plus, TrendingUp, DollarSign, Eye, Edit, Trash2, BarChart3, Calendar, Clock, Star, Users, MessageSquare, Bell, Settings, Download, Filter, Search, Grid, List, ArrowUpRight, ArrowDownRight, MapPin, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import PropertyCreateModal from '../../components/PropertyCreateModal';
import BoardingHouseCreateModal from '../../components/BoardingHouseCreateModal';

interface Property {
    id: number;
    title: string;
    type: 'rent' | 'sale';
    price: number;
    bedrooms: number;
    bathrooms: number;
    status: 'available' | 'sold' | 'occupied';
    created_at: string;
    images?: Array<{ id: number; image_url: string }>;
}

interface BoardingHouse {
    id: number;
    name: string;
    price_per_month: number;
    rooms_available: number;
    gender_preference: string;
    university: {
        name: string;
    };
}

interface University {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
}

interface Stats {
    total_properties: number;
    total_boarding_houses: number;
    total_views: number;
    total_revenue: number;
}

interface Props {
    properties: Property[];
    boardingHouses: BoardingHouse[];
    stats: Stats;
    universities: University[];
}

export default function AgentDashboard({ properties, boardingHouses, stats, universities }: Props) {
    const [activeTab, setActiveTab] = useState<'properties' | 'boarding'>('properties');
    const [showPropertyModal, setShowPropertyModal] = useState(false);
    const [showBoardingModal, setShowBoardingModal] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [searchTerm, setSearchTerm] = useState('');

    // Calculate additional stats
    const availableProperties = properties.filter(p => p.status === 'available').length;
    const soldProperties = properties.filter(p => p.status === 'sold').length;
    const recentProperties = properties.slice(0, 3);
    const avgPropertyPrice = properties.length > 0 
        ? Math.round(properties.reduce((sum, p) => sum + p.price, 0) / properties.length)
        : 0;

    // Filter logic
    const filteredProperties = properties.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const filteredBoardingHouses = boardingHouses.filter(h => 
        h.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDeleteProperty = (id: number) => {
        if (confirm('Are you sure you want to delete this property?')) {
            router.delete(`/agent/properties/${id}`);
        }
    };

    const handleDeleteBoardingHouse = (id: number) => {
        if (confirm('Are you sure you want to delete this boarding house?')) {
            router.delete(`/agent/boarding-houses/${id}`);
        }
    };

    return (
        <Layout>
            <Head title="Agent Dashboard" />

            {/* Enhanced Hero Section with Quick Actions */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] py-8 sm:py-12 overflow-hidden"
            >
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="flex-1"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">Welcome Back!</h1>
                                <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded-full text-xs font-semibold">
                                    Agent
                                </span>
                            </div>
                            <p className="text-xs sm:text-sm md:text-base text-gray-200">
                                Manage your properties, track performance, and grow your business
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-wrap gap-3"
                        >
                            <button
                                onClick={() => setShowPropertyModal(true)}
                                className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-[#ef0d50] rounded-xl font-semibold hover:shadow-xl transition-all hover:scale-105"
                            >
                                <Plus size={18} />
                                <span className="hidden sm:inline">Add Property</span>
                                <span className="sm:hidden">Property</span>
                            </button>
                            <button
                                onClick={() => setShowBoardingModal(true)}
                                className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-white/20 backdrop-blur-md text-white border-2 border-white/30 rounded-xl font-semibold hover:bg-white/30 transition-all"
                            >
                                <Plus size={18} />
                                <span className="hidden sm:inline">Add Boarding</span>
                                <span className="sm:hidden">Boarding</span>
                            </button>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Enhanced Stats Grid */}
            <section className="py-8 bg-gradient-to-b from-[#e1f2f7] to-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-2xl transition-all hover:-translate-y-1 border border-blue-100"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                                    <Building size={24} className="text-white" />
                                </div>
                                <span className="flex items-center gap-1 text-green-600 text-xs font-semibold">
                                    <ArrowUpRight size={14} />
                                    +12%
                                </span>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Properties</p>
                            <p className="text-2xl sm:text-3xl font-bold text-gray-800">
                                {stats.total_properties}
                            </p>
                            <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                                <span className="text-green-600 font-medium">{availableProperties} Available</span>
                                <span className="text-gray-500">{soldProperties} Sold</span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-2xl transition-all hover:-translate-y-1 border border-purple-100"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg">
                                    <Home size={24} className="text-white" />
                                </div>
                                <span className="flex items-center gap-1 text-green-600 text-xs font-semibold">
                                    <ArrowUpRight size={14} />
                                    +8%
                                </span>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 mb-1">Boarding Houses</p>
                            <p className="text-2xl sm:text-3xl font-bold text-gray-800">
                                {stats.total_boarding_houses}
                            </p>
                            <p className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
                                Student accommodations
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-2xl transition-all hover:-translate-y-1 border border-green-100"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
                                    <TrendingUp size={24} className="text-white" />
                                </div>
                                <span className="flex items-center gap-1 text-red-600 text-xs font-semibold">
                                    <ArrowDownRight size={14} />
                                    -3%
                                </span>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Views</p>
                            <p className="text-2xl sm:text-3xl font-bold text-gray-800">
                                {stats.total_views.toLocaleString()}
                            </p>
                            <p className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
                                Last 30 days
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-2xl transition-all hover:-translate-y-1 border border-pink-100"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="p-3 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl shadow-lg">
                                    <DollarSign size={24} className="text-white" />
                                </div>
                                <span className="flex items-center gap-1 text-green-600 text-xs font-semibold">
                                    <ArrowUpRight size={14} />
                                    +24%
                                </span>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 mb-1">Est. Revenue</p>
                            <p className="text-2xl sm:text-3xl font-bold text-gray-800">
                                ZMW {stats.total_revenue.toLocaleString()}
                            </p>
                            <p className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
                                Avg: ZMW {avgPropertyPrice.toLocaleString()}
                            </p>
                        </motion.div>
                    </div>

                    {/* Quick Stats Pills */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-wrap gap-3 justify-center"
                    >
                        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border border-gray-100">
                            <Calendar className="w-4 h-4 text-blue-600" />
                            <span className="text-xs sm:text-sm font-medium text-gray-700">
                                {properties.filter(p => {
                                    const diff = new Date().getTime() - new Date(p.created_at).getTime();
                                    return diff < 7 * 24 * 60 * 60 * 1000;
                                }).length} New This Week
                            </span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border border-gray-100">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-xs sm:text-sm font-medium text-gray-700">
                                {availableProperties} Active Listings
                            </span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border border-gray-100">
                            <Star className="w-4 h-4 text-yellow-600" />
                            <span className="text-xs sm:text-sm font-medium text-gray-700">
                                4.8 Avg Rating
                            </span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-8 sm:py-12 bg-white">
                <div className="container mx-auto px-4">
                    {/* Enhanced Tab Navigation with Search & View Controls */}
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6 sm:mb-8">
                        <div className="flex gap-2 sm:gap-3 w-full lg:w-auto">
                            <button
                                onClick={() => setActiveTab('properties')}
                                className={`flex-1 lg:flex-none px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold transition-all ${
                                    activeTab === 'properties'
                                        ? 'bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white shadow-lg scale-105'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                <span className="flex items-center gap-2 justify-center">
                                    <Building size={18} />
                                    <span className="hidden sm:inline">Properties</span>
                                    <span className="sm:hidden">Props</span>
                                    <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">
                                        {properties.length}
                                    </span>
                                </span>
                            </button>
                            <button
                                onClick={() => setActiveTab('boarding')}
                                className={`flex-1 lg:flex-none px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold transition-all ${
                                    activeTab === 'boarding'
                                        ? 'bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white shadow-lg scale-105'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                <span className="flex items-center gap-2 justify-center">
                                    <Home size={18} />
                                    <span className="hidden sm:inline">Boarding</span>
                                    <span className="sm:hidden">Board</span>
                                    <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">
                                        {boardingHouses.length}
                                    </span>
                                </span>
                            </button>
                        </div>

                        <div className="flex items-center gap-3 w-full lg:w-auto">
                            {/* Search Bar */}
                            <div className="relative flex-1 lg:w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Search..."
                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent text-sm"
                                />
                            </div>

                            {/* View Mode Toggle */}
                            <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded-lg transition ${
                                        viewMode === 'grid'
                                            ? 'bg-white shadow-md text-[#ef0d50]'
                                            : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                    title="Grid View"
                                >
                                    <Grid size={18} />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded-lg transition ${
                                        viewMode === 'list'
                                            ? 'bg-white shadow-md text-[#ef0d50]'
                                            : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                    title="List View"
                                >
                                    <List size={18} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Properties Tab - Enhanced */}
                    {activeTab === 'properties' && (
                        <AnimatePresence mode="wait">
                            {viewMode === 'grid' ? (
                                <motion.div
                                    key="grid"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                                >
                                    {filteredProperties.length === 0 ? (
                                        <div className="col-span-full text-center py-16">
                                            <Building className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                            <p className="text-gray-500 text-lg mb-2">No properties found</p>
                                            <p className="text-gray-400 text-sm mb-4">
                                                {searchTerm ? 'Try a different search term' : 'Get started by adding your first property'}
                                            </p>
                                            {!searchTerm && (
                                                <button
                                                    onClick={() => setShowPropertyModal(true)}
                                                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white rounded-xl font-semibold hover:shadow-lg transition"
                                                >
                                                    <Plus size={20} />
                                                    Add Your First Property
                                                </button>
                                            )}
                                        </div>
                                    ) : (
                                        filteredProperties.map((property, index) => (
                                            <motion.div
                                                key={property.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100"
                                            >
                                                <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300">
                                                    {property.images && property.images.length > 0 ? (
                                                        <img
                                                            src={property.images[0].image_url}
                                                            alt={property.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex items-center justify-center h-full">
                                                            <Building className="w-16 h-16 text-gray-400" />
                                                        </div>
                                                    )}
                                                    <div className="absolute top-3 left-3 flex gap-2">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                            property.type === 'rent'
                                                                ? 'bg-blue-500 text-white'
                                                                : 'bg-green-500 text-white'
                                                        }`}>
                                                            For {property.type}
                                                        </span>
                                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                            property.status === 'available'
                                                                ? 'bg-green-100 text-green-800'
                                                                : property.status === 'sold'
                                                                ? 'bg-red-100 text-red-800'
                                                                : 'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                            {property.status}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="p-5">
                                                    <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
                                                        {property.title}
                                                    </h3>
                                                    
                                                    <div className="flex items-baseline gap-2 mb-4">
                                                        <span className="text-2xl font-bold text-[#ef0d50]">
                                                            ZMW {property.price.toLocaleString()}
                                                        </span>
                                                        {property.type === 'rent' && (
                                                            <span className="text-sm text-gray-500">/month</span>
                                                        )}
                                                    </div>

                                                    <div className="flex items-center gap-3 mb-4 text-sm text-gray-600">
                                                        <span className="flex items-center gap-1">
                                                            <Home size={16} />
                                                            {property.bedrooms} BR
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <span>🚿</span>
                                                            {property.bathrooms} BA
                                                        </span>
                                                    </div>

                                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                                        <span className="text-xs text-gray-500">
                                                            {new Date(property.created_at).toLocaleDateString()}
                                                        </span>
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={() => router.visit(`/properties/${property.id}`)}
                                                                className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                                                                title="View"
                                                            >
                                                                <Eye size={16} />
                                                            </button>
                                                            <button
                                                                onClick={() => router.visit(`/agent/properties/${property.id}/edit`)}
                                                                className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition"
                                                                title="Edit"
                                                            >
                                                                <Edit size={16} />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteProperty(property.id)}
                                                                className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                                                                title="Delete"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="list"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="bg-white rounded-2xl shadow-lg overflow-hidden"
                                >
                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead className="bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white">
                                                <tr>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Property</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Type</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Price</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Details</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                                                    <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200">
                                                {filteredProperties.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                                                            {searchTerm ? 'No properties match your search.' : 'No properties yet. Click "Add Property" to get started.'}
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    filteredProperties.map((property) => (
                                                        <tr key={property.id} className="hover:bg-gray-50 transition">
                                                            <td className="px-6 py-4">
                                                                <div className="font-semibold text-gray-800">{property.title}</div>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                                    property.type === 'rent'
                                                                        ? 'bg-blue-100 text-blue-800'
                                                                        : 'bg-green-100 text-green-800'
                                                                }`}>
                                                                    {property.type}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4 font-bold text-[#ef0d50]">
                                                                ZMW {property.price.toLocaleString()}
                                                            </td>
                                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                                {property.bedrooms}BR / {property.bathrooms}BA
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                                    property.status === 'available'
                                                                        ? 'bg-green-100 text-green-800'
                                                                        : property.status === 'sold'
                                                                        ? 'bg-red-100 text-red-800'
                                                                        : 'bg-yellow-100 text-yellow-800'
                                                                }`}>
                                                                    {property.status}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                                {new Date(property.created_at).toLocaleDateString()}
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <div className="flex items-center justify-center gap-2">
                                                                    <button
                                                                        onClick={() => router.visit(`/properties/${property.id}`)}
                                                                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                                                                        title="View"
                                                                    >
                                                                        <Eye size={16} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => router.visit(`/agent/properties/${property.id}/edit`)}
                                                                        className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition"
                                                                        title="Edit"
                                                                    >
                                                                        <Edit size={16} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleDeleteProperty(property.id)}
                                                                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                                                                        title="Delete"
                                                                    >
                                                                        <Trash2 size={16} />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    )}

                    {/* Boarding Houses Tab - Enhanced */}
                    {activeTab === 'boarding' && (
                        <AnimatePresence mode="wait">
                            {viewMode === 'grid' ? (
                                <motion.div
                                    key="grid"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                                >
                                    {filteredBoardingHouses.length === 0 ? (
                                        <div className="col-span-full text-center py-16">
                                            <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                            <p className="text-gray-500 text-lg mb-2">No boarding houses found</p>
                                            <p className="text-gray-400 text-sm mb-4">
                                                {searchTerm ? 'Try a different search term' : 'Get started by adding your first boarding house'}
                                            </p>
                                            {!searchTerm && (
                                                <button
                                                    onClick={() => setShowBoardingModal(true)}
                                                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white rounded-xl font-semibold hover:shadow-lg transition"
                                                >
                                                    <Plus size={20} />
                                                    Add Your First Boarding House
                                                </button>
                                            )}
                                        </div>
                                    ) : (
                                        filteredBoardingHouses.map((house, index) => (
                                            <motion.div
                                                key={house.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100"
                                            >
                                                <div className="relative h-48 bg-gradient-to-br from-purple-600 to-blue-600 p-6 flex flex-col justify-between">
                                                    <div className="flex items-start justify-between">
                                                        <div className="p-3 bg-white/20 backdrop-blur-md rounded-xl">
                                                            <Home className="w-8 h-8 text-white" />
                                                        </div>
                                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                            house.gender_preference === 'male'
                                                                ? 'bg-blue-500 text-white'
                                                                : house.gender_preference === 'female'
                                                                ? 'bg-pink-500 text-white'
                                                                : 'bg-gray-100 text-gray-800'
                                                        }`}>
                                                            {house.gender_preference === 'any' ? 'Mixed' : house.gender_preference}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">
                                                            {house.name}
                                                        </h3>
                                                        <div className="flex items-baseline gap-2">
                                                            <span className="text-2xl font-bold text-white">
                                                                ZMW {house.price_per_month.toLocaleString()}
                                                            </span>
                                                            <span className="text-sm text-white/80">/month</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="p-5">
                                                    <div className="flex items-start gap-2 mb-4 text-sm text-gray-600">
                                                        <MapPin size={16} className="text-[#ef0d50] flex-shrink-0 mt-1" />
                                                        <span className="line-clamp-1">{house.university.name}</span>
                                                    </div>

                                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                                        <div className="bg-gray-50 rounded-lg p-3 text-center">
                                                            <div className="text-xl font-bold text-[#ef0d50]">
                                                                {house.rooms_available}
                                                            </div>
                                                            <div className="text-xs text-gray-600">Rooms Available</div>
                                                        </div>
                                                        <div className="bg-gray-50 rounded-lg p-3 text-center">
                                                            <div className="text-xl font-bold text-green-600">
                                                                <CheckCircle className="w-5 h-5 mx-auto" />
                                                            </div>
                                                            <div className="text-xs text-gray-600">Active</div>
                                                        </div>
                                                    </div>

                                                    <div className="flex gap-2 pt-4 border-t border-gray-100">
                                                        <button
                                                            onClick={() => router.visit(`/boarding-houses/${house.id}`)}
                                                            className="flex-1 p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition text-center"
                                                            title="View"
                                                        >
                                                            <Eye size={16} className="mx-auto" />
                                                        </button>
                                                        <button
                                                            onClick={() => router.visit(`/agent/boarding-houses/${house.id}/edit`)}
                                                            className="flex-1 p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition text-center"
                                                            title="Edit"
                                                        >
                                                            <Edit size={16} className="mx-auto" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteBoardingHouse(house.id)}
                                                            className="flex-1 p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition text-center"
                                                            title="Delete"
                                                        >
                                                            <Trash2 size={16} className="mx-auto" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="list"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="bg-white rounded-2xl shadow-lg overflow-hidden"
                                >
                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead className="bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white">
                                                <tr>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">University</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Price/Month</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Rooms</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Gender</th>
                                                    <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200">
                                                {filteredBoardingHouses.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                                            {searchTerm ? 'No boarding houses match your search.' : 'No boarding houses yet. Click "Add Boarding House" to get started.'}
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    filteredBoardingHouses.map((house) => (
                                                        <tr key={house.id} className="hover:bg-gray-50 transition">
                                                            <td className="px-6 py-4">
                                                                <div className="font-semibold text-gray-800">{house.name}</div>
                                                            </td>
                                                            <td className="px-6 py-4 text-gray-600">
                                                                {house.university.name}
                                                            </td>
                                                            <td className="px-6 py-4 font-bold text-[#ef0d50]">
                                                                ZMW {house.price_per_month.toLocaleString()}
                                                            </td>
                                                            <td className="px-6 py-4 text-gray-600">
                                                                {house.rooms_available}
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                                    house.gender_preference === 'male'
                                                                        ? 'bg-blue-100 text-blue-800'
                                                                        : house.gender_preference === 'female'
                                                                        ? 'bg-pink-100 text-pink-800'
                                                                        : 'bg-gray-100 text-gray-800'
                                                                }`}>
                                                                    {house.gender_preference === 'any' ? 'Mixed' : house.gender_preference}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <div className="flex items-center justify-center gap-2">
                                                                    <button
                                                                        onClick={() => router.visit(`/boarding-houses/${house.id}`)}
                                                                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                                                                        title="View"
                                                                    >
                                                                        <Eye size={16} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => router.visit(`/agent/boarding-houses/${house.id}/edit`)}
                                                                        className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition"
                                                                        title="Edit"
                                                                    >
                                                                        <Edit size={16} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleDeleteBoardingHouse(house.id)}
                                                                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                                                                        title="Delete"
                                                                    >
                                                                        <Trash2 size={16} />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    )}
                </div>
            </section>            
            {/* Modals */}
            <PropertyCreateModal 
                isOpen={showPropertyModal} 
                onClose={() => setShowPropertyModal(false)} 
            />
            <BoardingHouseCreateModal 
                isOpen={showBoardingModal} 
                onClose={() => setShowBoardingModal(false)}
                universities={universities}
            />
        </Layout>
    );
}
