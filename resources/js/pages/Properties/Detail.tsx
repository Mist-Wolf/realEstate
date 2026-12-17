import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Bath,
    Bed,
    Building2,
    Calendar,
    Check,
    DollarSign,
    Eye,
    Heart,
    Home,
    Mail,
    MapPin,
    MessageCircle,
    Share2,
    User,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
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

export default function PropertyDetail({
    auth,
    property,
    recentProperties = [],
}: PropertyDetailProps) {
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
            <Head title={property.title} />

            {/* Modern Hero Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative h-[280px] overflow-hidden bg-gradient-to-br from-[#001730] via-[#002347] to-[#0a4d68] sm:h-[320px]"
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

                {/* Floating Elements */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <motion.div
                        className="absolute top-10 left-10 h-64 w-64 rounded-full bg-[#4ad7d1]/20 blur-3xl"
                        animate={{
                            y: [0, -30, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    ></motion.div>
                </div>

                <div className="relative container mx-auto flex h-full items-center justify-center px-4">
                    <motion.div
                        className="max-w-4xl text-center"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <motion.span
                            className="mb-4 inline-block rounded-full border-2 border-white/30 bg-white/20 px-4 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            <Building2 className="mr-2 inline h-4 w-4" />
                            Property Details
                        </motion.span>
                        <h1 className="mb-4 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                            {property.title}
                        </h1>
                        <div className="flex flex-wrap justify-center gap-3">
                            <span
                                className={`${getTypeColor(property.type)} rounded-full px-4 py-1.5 text-xs font-bold text-white uppercase shadow-lg backdrop-blur-sm`}
                            >
                                For {property.type}
                            </span>
                            <span
                                className={`${getStatusColor(property.status)} rounded-full border-2 px-4 py-1.5 text-xs font-bold capitalize shadow-lg backdrop-blur-sm`}
                            >
                                {property.status}
                            </span>
                            {property.furnished && (
                                <span className="rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-[#001730] shadow-lg backdrop-blur-sm">
                                    Furnished
                                </span>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Wave Divider */}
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

            <div className="container mx-auto -mt-1 px-4 py-8">
                {/* Back Button & Actions */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <Link
                        href="/properties"
                        className="inline-flex items-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-4 py-2 font-medium text-gray-700 transition hover:border-[#0a4d68] hover:bg-gray-50"
                    >
                        <ArrowLeft size={18} />
                        Back to Properties
                    </Link>
                    <div className="flex gap-2">
                        <button className="rounded-xl border-2 border-gray-200 bg-white p-2.5 transition hover:border-[#0a4d68] hover:bg-gray-50">
                            <Heart size={20} className="text-gray-600" />
                        </button>
                        <button className="rounded-xl border-2 border-gray-200 bg-white p-2.5 transition hover:border-[#0a4d68] hover:bg-gray-50">
                            <Share2 size={20} className="text-gray-600" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Image Gallery */}
                        {property.images.length > 0 ? (
                            <>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="group relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl"
                                >
                                    <img
                                        src={
                                            property.images[currentImage]
                                                ?.image_url
                                        }
                                        alt={property.title}
                                        className="h-[450px] w-full object-cover"
                                    />
                                    {/* Image Overlay Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
                                    {property.images.length > 1 && (
                                        <div className="absolute right-4 bottom-4 rounded-full border border-white/20 bg-black/70 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
                                            <Eye className="mr-1 inline h-4 w-4" />
                                            {currentImage + 1} /{' '}
                                            {property.images.length}
                                        </div>
                                    )}
                                </motion.div>

                                {/* Thumbnail Navigation */}
                                {property.images.length > 1 && (
                                    <div className="mb-6 flex gap-3 overflow-x-auto pb-2">
                                        {property.images.map((img, idx) => (
                                            <motion.div
                                                key={img.id}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() =>
                                                    setCurrentImage(idx)
                                                }
                                                className="relative flex-shrink-0 cursor-pointer"
                                            >
                                                <img
                                                    src={img.image_url}
                                                    alt={`View ${idx + 1}`}
                                                    className={`h-20 w-20 rounded-xl border-3 object-cover transition-all ${
                                                        currentImage === idx
                                                            ? 'border-[#0a4d68] shadow-lg ring-2 ring-[#4ad7d1]/50'
                                                            : 'border-gray-300 opacity-60 hover:border-[#0a4d68] hover:opacity-100'
                                                    }`}
                                                />
                                                {currentImage === idx && (
                                                    <div className="absolute inset-0 rounded-xl bg-[#0a4d68]/20"></div>
                                                )}
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="mb-6 flex h-[500px] items-center justify-center rounded-lg bg-gray-200">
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
                            className="mb-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8"
                        >
                            <div className="mb-6 flex flex-col md:flex-row md:items-start md:justify-between">
                                <div className="flex-1">
                                    <h2 className="mb-3 text-2xl font-bold text-gray-800 sm:text-3xl">
                                        {property.title}
                                    </h2>
                                    <p className="mb-4 flex items-center gap-2 text-base text-gray-600">
                                        <MapPin
                                            size={20}
                                            className="text-[#0a4d68]"
                                        />
                                        {property.address}
                                    </p>
                                </div>
                                <div className="mt-4 md:mt-0">
                                    <div className="rounded-2xl bg-gradient-to-br from-[#0a4d68] to-[#001730] px-6 py-4 text-center text-white">
                                        <div className="mb-1 text-xs font-semibold uppercase opacity-90">
                                            <DollarSign className="mr-1 inline h-4 w-4" />
                                            {property.type === 'rent'
                                                ? 'Monthly Rent'
                                                : 'Price'}
                                        </div>
                                        <div className="text-3xl font-bold">
                                            ZMW{' '}
                                            {parseFloat(
                                                property.price,
                                            ).toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 gap-4 rounded-xl border border-gray-100 bg-gradient-to-br from-gray-50 to-blue-50/50 p-5 md:grid-cols-4">
                                <div className="text-center">
                                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                                        <Bed
                                            className="text-[#0a4d68]"
                                            size={24}
                                        />
                                    </div>
                                    <div className="text-2xl font-bold text-gray-800">
                                        {property.bedrooms}
                                    </div>
                                    <div className="text-xs text-gray-600">
                                        Bedrooms
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                                        <Bath
                                            className="text-[#0a4d68]"
                                            size={24}
                                        />
                                    </div>
                                    <div className="text-2xl font-bold text-gray-800">
                                        {property.bathrooms}
                                    </div>
                                    <div className="text-xs text-gray-600">
                                        Bathrooms
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                                        <Home
                                            className="text-[#0a4d68]"
                                            size={24}
                                        />
                                    </div>
                                    <div className="text-2xl font-bold text-gray-800 capitalize">
                                        {property.type}
                                    </div>
                                    <div className="text-xs text-gray-600">
                                        Type
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div
                                        className={`mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl shadow-sm ${
                                            property.furnished
                                                ? 'bg-green-100'
                                                : 'bg-white'
                                        }`}
                                    >
                                        {property.furnished ? (
                                            <Check
                                                className="text-green-600"
                                                size={24}
                                            />
                                        ) : (
                                            <X
                                                className="text-gray-400"
                                                size={24}
                                            />
                                        )}
                                    </div>
                                    <div className="text-2xl font-bold text-gray-800">
                                        {property.furnished ? 'Yes' : 'No'}
                                    </div>
                                    <div className="text-xs text-gray-600">
                                        Furnished
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Description */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="mb-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8"
                        >
                            <div className="mb-4 flex items-center gap-3 border-b-2 border-gray-100 pb-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0a4d68] to-[#001730]">
                                    <Building2
                                        className="text-white"
                                        size={20}
                                    />
                                </div>
                                <h4 className="text-xl font-bold text-gray-800">
                                    Description
                                </h4>
                            </div>
                            <div
                                className="prose max-w-none leading-relaxed text-gray-700"
                                dangerouslySetInnerHTML={{
                                    __html: property.description,
                                }}
                            />
                        </motion.div>

                        {/* Property Details Table */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8"
                        >
                            <div className="mb-6 flex items-center gap-3 border-b-2 border-gray-100 pb-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0a4d68] to-[#001730]">
                                    <Home className="text-white" size={20} />
                                </div>
                                <h5 className="text-xl font-bold text-gray-800">
                                    Property Information
                                </h5>
                            </div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="flex justify-between border-b border-gray-200 py-3">
                                    <span className="font-semibold text-gray-700">
                                        Property Type:
                                    </span>
                                    <span className="text-gray-600 capitalize">
                                        {property.type}
                                    </span>
                                </div>
                                <div className="flex justify-between border-b border-gray-200 py-3">
                                    <span className="font-semibold text-gray-700">
                                        Status:
                                    </span>
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(property.status)} border capitalize`}
                                    >
                                        {property.status}
                                    </span>
                                </div>
                                <div className="flex justify-between border-b border-gray-200 py-3">
                                    <span className="font-semibold text-gray-700">
                                        Bedrooms:
                                    </span>
                                    <span className="text-gray-600">
                                        {property.bedrooms}
                                    </span>
                                </div>
                                <div className="flex justify-between border-b border-gray-200 py-3">
                                    <span className="font-semibold text-gray-700">
                                        Bathrooms:
                                    </span>
                                    <span className="text-gray-600">
                                        {property.bathrooms}
                                    </span>
                                </div>
                                <div className="flex justify-between border-b border-gray-200 py-3">
                                    <span className="font-semibold text-gray-700">
                                        Furnished:
                                    </span>
                                    <span className="text-gray-600">
                                        {property.furnished ? 'Yes' : 'No'}
                                    </span>
                                </div>
                                <div className="flex justify-between border-b border-gray-200 py-3">
                                    <span className="font-semibold text-gray-700">
                                        Listed:
                                    </span>
                                    <span className="text-gray-600">
                                        {new Date(
                                            property.created_at,
                                        ).toLocaleDateString()}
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
                            className="sticky top-4 mb-6 rounded-2xl border-2 border-gray-100 bg-gradient-to-br from-white to-blue-50/30 p-6 shadow-xl"
                        >
                            <div className="mb-6 flex items-center gap-3 border-b-2 border-gray-100 pb-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0a4d68] to-[#001730]">
                                    <User className="text-white" size={20} />
                                </div>
                                <h5 className="text-lg font-bold text-gray-800">
                                    Contact Agent
                                </h5>
                            </div>
                            <div className="mb-6">
                                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#0a4d68] to-[#001730] text-3xl font-bold text-white shadow-lg">
                                    {property.user.name.charAt(0).toUpperCase()}
                                </div>
                                <h6 className="mb-1 text-center text-xl font-semibold text-gray-800">
                                    {property.user.name}
                                </h6>
                                <p className="mb-4 text-center text-sm text-gray-500 capitalize">
                                    {property.user.role}
                                </p>
                            </div>

                            <div className="space-y-3">
                                <a
                                    href={`mailto:${property.user.email}?subject=Inquiry about ${property.title}`}
                                    className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition hover:bg-[#0a4d68] hover:text-white"
                                >
                                    <Mail
                                        size={18}
                                        className="text-[#0a4d68] group-hover:text-white"
                                    />
                                    <span className="truncate text-sm font-medium">
                                        {property.user.email}
                                    </span>
                                </a>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0a4d68] to-[#001730] py-3 font-semibold text-white transition hover:shadow-lg"
                                >
                                    <MessageCircle size={18} />
                                    Send Message
                                </motion.button>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0a4d68] py-3 font-semibold text-[#0a4d68] transition hover:bg-[#0a4d68] hover:text-white"
                                >
                                    <Calendar size={18} />
                                    Schedule Viewing
                                </motion.button>
                            </div>

                            <div className="mt-6 border-t border-gray-200 pt-6">
                                <p className="text-center text-sm text-gray-600">
                                    <Calendar
                                        size={16}
                                        className="mr-1 inline"
                                    />
                                    Listed on{' '}
                                    {new Date(
                                        property.created_at,
                                    ).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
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
                                className="rounded-2xl border-2 border-gray-100 bg-gradient-to-br from-white to-blue-50/30 p-6 shadow-xl"
                            >
                                <div className="mb-6 flex items-center gap-3 border-b-2 border-gray-100 pb-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0a4d68] to-[#001730]">
                                        <Building2
                                            className="text-white"
                                            size={20}
                                        />
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-800">
                                        Similar Properties
                                    </h4>
                                </div>
                                <div className="space-y-3">
                                    {recentProperties
                                        .slice(0, 3)
                                        .map((recent) => (
                                            <Link
                                                key={recent.id}
                                                href={`/properties/${recent.id}`}
                                                className="group flex gap-3 rounded-xl border border-transparent p-3 transition hover:border-gray-200 hover:bg-white hover:shadow-md"
                                            >
                                                <img
                                                    src={
                                                        recent.images[0]
                                                            ?.image_url ||
                                                        '/images/placeholder.jpg'
                                                    }
                                                    alt={recent.title}
                                                    className="h-20 w-20 rounded-xl object-cover shadow-sm"
                                                />
                                                <div className="flex-1">
                                                    <h6 className="mb-2 line-clamp-2 text-sm font-semibold text-gray-800 transition group-hover:text-[#0a4d68]">
                                                        {recent.title}
                                                    </h6>
                                                    <p className="text-sm font-bold text-[#0a4d68]">
                                                        ZMW{' '}
                                                        {parseFloat(
                                                            recent.price,
                                                        ).toLocaleString()}
                                                    </p>
                                                </div>
                                            </Link>
                                        ))}
                                </div>
                                <Link
                                    href="/properties"
                                    className="mt-4 block border-t border-gray-200 pt-4 text-center text-sm font-semibold text-[#0a4d68] transition hover:text-[#001730]"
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
