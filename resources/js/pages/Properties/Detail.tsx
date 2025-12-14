import { Head, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Home, Calendar, Mail, Phone, ArrowLeft, Check, X, Share2, Heart, Eye, Building2, Ruler, DollarSign, Clock, User, MessageCircle } from 'lucide-react';
import Layout from '../../layouts/Layout';

interface PropertyImage {
    id: number;
    property_id: number;
    image_url: string;
}

interface PropertyDetailProps {
    auth?: {
        user?: any;
    };
    property: {
        id: number;
        user_id: number;
        title: string;
        description: string;
        type: 'rent' | 'sale';
        price: string;
        bedrooms: number;
        bathrooms: number;
        furnished: boolean;
        latitude: number | null;
        longitude: number | null;
        address: string;
        status: 'available' | 'sold' | 'rented';
        created_at: string;
        updated_at: string;
        user: {
            id: number;
            name: string;
            email: string;
            role: string;
        };
        images: PropertyImage[];
    };
    recentProperties?: Array<{
        id: number;
        title: string;
        price: string;
        type: string;
        images: PropertyImage[];
    }>;
}

export default function PropertyDetail({ auth, property, recentProperties = [] }: PropertyDetailProps) {
    const [currentImage, setCurrentImage] = useState(0);

    // Auto-rotate images
    useEffect(() => {
        if (property.images.length <= 1) return;
        
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % property.images.length);
        }, 4000);
        
        return () => clearInterval(interval);
    }, [property.images.length]);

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
            <Head title={property.title} />

            {/* Modern Hero Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative h-[280px] sm:h-[320px] bg-gradient-to-br from-[#001730] via-[#002347] to-[#0a4d68] overflow-hidden"
            >
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>

                {/* Floating Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div 
                        className="absolute top-10 left-10 w-64 h-64 bg-[#4ad7d1]/20 rounded-full blur-3xl"
                        animate={{
                            y: [0, -30, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    ></motion.div>
                </div>

                <div className="relative h-full flex items-center justify-center container mx-auto px-4">
                    <motion.div 
                        className="text-center max-w-4xl"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <motion.span 
                            className="inline-block bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-bold border-2 border-white/30 shadow-xl mb-4"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            <Building2 className="inline w-4 h-4 mr-2" />
                            Property Details
                        </motion.span>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                            {property.title}
                        </h1>
                        <div className="flex gap-3 justify-center flex-wrap">
                            <span className={`${getTypeColor(property.type)} text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase shadow-lg backdrop-blur-sm`}>
                                For {property.type}
                            </span>
                            <span className={`${getStatusColor(property.status)} px-4 py-1.5 rounded-full text-xs font-bold border-2 capitalize shadow-lg backdrop-blur-sm`}>
                                {property.status}
                            </span>
                            {property.furnished && (
                                <span className="bg-white/90 text-[#001730] px-4 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm">
                                    Furnished
                                </span>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Wave Divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
                    </svg>
                </div>
            </motion.div>

            <div className="container mx-auto px-4 py-8 -mt-1">
                {/* Back Button & Actions */}
                <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                    <Link
                        href="/properties"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 rounded-xl hover:border-[#0a4d68] hover:bg-gray-50 transition font-medium text-gray-700"
                    >
                        <ArrowLeft size={18} />
                        Back to Properties
                    </Link>
                    <div className="flex gap-2">
                        <button className="p-2.5 bg-white border-2 border-gray-200 rounded-xl hover:border-[#0a4d68] hover:bg-gray-50 transition">
                            <Heart size={20} className="text-gray-600" />
                        </button>
                        <button className="p-2.5 bg-white border-2 border-gray-200 rounded-xl hover:border-[#0a4d68] hover:bg-gray-50 transition">
                            <Share2 size={20} className="text-gray-600" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Image Gallery */}
                        {property.images.length > 0 ? (
                            <>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl relative group"
                                >
                                    <img
                                        src={property.images[currentImage]?.image_url}
                                        alt={property.title}
                                        className="w-full h-[450px] object-cover"
                                    />
                                    {/* Image Overlay Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    {property.images.length > 1 && (
                                        <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/20">
                                            <Eye className="inline w-4 h-4 mr-1" />
                                            {currentImage + 1} / {property.images.length}
                                        </div>
                                    )}
                                </motion.div>

                                {/* Thumbnail Navigation */}
                                {property.images.length > 1 && (
                                    <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
                                        {property.images.map((img, idx) => (
                                            <motion.div
                                                key={img.id}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => setCurrentImage(idx)}
                                                className="relative flex-shrink-0 cursor-pointer"
                                            >
                                                <img
                                                    src={img.image_url}
                                                    alt={`View ${idx + 1}`}
                                                    className={`w-20 h-20 object-cover rounded-xl border-3 transition-all ${
                                                        currentImage === idx
                                                            ? 'border-[#0a4d68] shadow-lg ring-2 ring-[#4ad7d1]/50'
                                                            : 'border-gray-300 hover:border-[#0a4d68] opacity-60 hover:opacity-100'
                                                    }`}
                                                />
                                                {currentImage === idx && (
                                                    <div className="absolute inset-0 bg-[#0a4d68]/20 rounded-xl"></div>
                                                )}
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="mb-6 bg-gray-200 rounded-lg h-[500px] flex items-center justify-center">
                                <div className="text-center text-gray-500">
                                    <Home size={64} className="mx-auto mb-2" />
                                    <p>No images available</p>
                                </div>
                            </div>
                        )}

                        {/* Property Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-6 border border-gray-100"
                        >
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                                <div className="flex-1">
                                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
                                        {property.title}
                                    </h2>
                                    <p className="flex items-center gap-2 text-gray-600 text-base mb-4">
                                        <MapPin size={20} className="text-[#0a4d68]" />
                                        {property.address}
                                    </p>
                                </div>
                                <div className="mt-4 md:mt-0">
                                    <div className="bg-gradient-to-br from-[#0a4d68] to-[#001730] text-white px-6 py-4 rounded-2xl text-center">
                                        <div className="text-xs uppercase font-semibold mb-1 opacity-90">
                                            <DollarSign className="inline w-4 h-4 mr-1" />
                                            {property.type === 'rent' ? 'Monthly Rent' : 'Price'}
                                        </div>
                                        <div className="text-3xl font-bold">
                                            ZMW {parseFloat(property.price).toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 bg-gradient-to-br from-gray-50 to-blue-50/50 rounded-xl border border-gray-100">
                                <div className="text-center">
                                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-2 shadow-sm">
                                        <Bed className="text-[#0a4d68]" size={24} />
                                    </div>
                                    <div className="text-2xl font-bold text-gray-800">{property.bedrooms}</div>
                                    <div className="text-xs text-gray-600">Bedrooms</div>
                                </div>
                                <div className="text-center">
                                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-2 shadow-sm">
                                        <Bath className="text-[#0a4d68]" size={24} />
                                    </div>
                                    <div className="text-2xl font-bold text-gray-800">{property.bathrooms}</div>
                                    <div className="text-xs text-gray-600">Bathrooms</div>
                                </div>
                                <div className="text-center">
                                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-2 shadow-sm">
                                        <Home className="text-[#0a4d68]" size={24} />
                                    </div>
                                    <div className="text-2xl font-bold text-gray-800 capitalize">{property.type}</div>
                                    <div className="text-xs text-gray-600">Type</div>
                                </div>
                                <div className="text-center">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-sm ${
                                        property.furnished ? 'bg-green-100' : 'bg-white'
                                    }`}>
                                        {property.furnished ? (
                                            <Check className="text-green-600" size={24} />
                                        ) : (
                                            <X className="text-gray-400" size={24} />
                                        )}
                                    </div>
                                    <div className="text-2xl font-bold text-gray-800">
                                        {property.furnished ? 'Yes' : 'No'}
                                    </div>
                                    <div className="text-xs text-gray-600">Furnished</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Description */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-6 border border-gray-100"
                        >
                            <div className="flex items-center gap-3 mb-4 pb-4 border-b-2 border-gray-100">
                                <div className="w-10 h-10 bg-gradient-to-br from-[#0a4d68] to-[#001730] rounded-xl flex items-center justify-center">
                                    <Building2 className="text-white" size={20} />
                                </div>
                                <h4 className="text-xl font-bold text-gray-800">
                                    Description
                                </h4>
                            </div>
                            <div
                                className="text-gray-700 leading-relaxed prose max-w-none"
                                dangerouslySetInnerHTML={{ __html: property.description }}
                            />
                        </motion.div>

                        {/* Property Details Table */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100"
                        >
                            <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-100">
                                <div className="w-10 h-10 bg-gradient-to-br from-[#0a4d68] to-[#001730] rounded-xl flex items-center justify-center">
                                    <Home className="text-white" size={20} />
                                </div>
                                <h5 className="text-xl font-bold text-gray-800">
                                    Property Information
                                </h5>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-700">Property Type:</span>
                                    <span className="text-gray-600 capitalize">{property.type}</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-700">Status:</span>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(property.status)} border capitalize`}>
                                        {property.status}
                                    </span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-700">Bedrooms:</span>
                                    <span className="text-gray-600">{property.bedrooms}</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-700">Bathrooms:</span>
                                    <span className="text-gray-600">{property.bathrooms}</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-700">Furnished:</span>
                                    <span className="text-gray-600">{property.furnished ? 'Yes' : 'No'}</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-700">Listed:</span>
                                    <span className="text-gray-600">
                                        {new Date(property.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        {/* Agent Contact Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                            className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl shadow-xl p-6 mb-6 sticky top-4 border-2 border-gray-100"
                        >
                            <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-100">
                                <div className="w-10 h-10 bg-gradient-to-br from-[#0a4d68] to-[#001730] rounded-xl flex items-center justify-center">
                                    <User className="text-white" size={20} />
                                </div>
                                <h5 className="text-lg font-bold text-gray-800">
                                    Contact Agent
                                </h5>
                            </div>
                            <div className="mb-6">
                                <div className="w-20 h-20 bg-gradient-to-br from-[#0a4d68] to-[#001730] rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 mx-auto shadow-lg">
                                    {property.user.name.charAt(0).toUpperCase()}
                                </div>
                                <h6 className="text-xl font-semibold text-gray-800 text-center mb-1">
                                    {property.user.name}
                                </h6>
                                <p className="text-center text-sm text-gray-500 capitalize mb-4">
                                    {property.user.role}
                                </p>
                            </div>

                            <div className="space-y-3">
                                <a
                                    href={`mailto:${property.user.email}?subject=Inquiry about ${property.title}`}
                                    className="flex items-center gap-3 p-3 bg-white rounded-xl hover:bg-[#0a4d68] hover:text-white transition group shadow-sm border border-gray-200"
                                >
                                    <Mail size={18} className="text-[#0a4d68] group-hover:text-white" />
                                    <span className="text-sm font-medium truncate">{property.user.email}</span>
                                </a>
                                
                                <motion.button 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-3 bg-gradient-to-r from-[#0a4d68] to-[#001730] text-white rounded-xl hover:shadow-lg transition font-semibold flex items-center justify-center gap-2"
                                >
                                    <MessageCircle size={18} />
                                    Send Message
                                </motion.button>
                                
                                <motion.button 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-3 border-2 border-[#0a4d68] text-[#0a4d68] rounded-xl hover:bg-[#0a4d68] hover:text-white transition font-semibold flex items-center justify-center gap-2"
                                >
                                    <Calendar size={18} />
                                    Schedule Viewing
                                </motion.button>
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <p className="text-sm text-gray-600 text-center">
                                    <Calendar size={16} className="inline mr-1" />
                                    Listed on {new Date(property.created_at).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>
                        </motion.div>

                        {/* Recent Properties */}
                        {recentProperties.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 }}
                                className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl shadow-xl p-6 border-2 border-gray-100"
                            >
                                <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-100">
                                    <div className="w-10 h-10 bg-gradient-to-br from-[#0a4d68] to-[#001730] rounded-xl flex items-center justify-center">
                                        <Building2 className="text-white" size={20} />
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-800">
                                        Similar Properties
                                    </h4>
                                </div>
                                <div className="space-y-3">
                                    {recentProperties.slice(0, 3).map((recent) => (
                                        <Link
                                            key={recent.id}
                                            href={`/properties/${recent.id}`}
                                            className="flex gap-3 group hover:bg-white p-3 rounded-xl transition border border-transparent hover:border-gray-200 hover:shadow-md"
                                        >
                                            <img
                                                src={recent.images[0]?.image_url || '/images/placeholder.jpg'}
                                                alt={recent.title}
                                                className="w-20 h-20 object-cover rounded-xl shadow-sm"
                                            />
                                            <div className="flex-1">
                                                <h6 className="font-semibold text-gray-800 group-hover:text-[#0a4d68] transition line-clamp-2 text-sm mb-2">
                                                    {recent.title}
                                                </h6>
                                                <p className="text-[#0a4d68] font-bold text-sm">
                                                    ZMW {parseFloat(recent.price).toLocaleString()}
                                                </p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                                <Link
                                    href="/properties"
                                    className="block mt-4 pt-4 border-t border-gray-200 text-center text-[#0a4d68] hover:text-[#001730] font-semibold transition text-sm"
                                >
                                    View All Properties →
                                </Link>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
