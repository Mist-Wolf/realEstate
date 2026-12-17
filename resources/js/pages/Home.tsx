import { Head, Link, router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Bath,
    Bed,
    Building2,
    Calendar,
    ChevronLeft,
    ChevronRight,
    Filter,
    Heart,
    Home,
    Mail,
    MapPin,
    Send,
    Star,
    User,
    Users,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import Particles from 'react-tsparticles';
import type { Engine } from 'tsparticles-engine';
import { loadSlim } from 'tsparticles-slim';
import Layout from '../layouts/Layout';

interface PropertyImage {
    id: number;
    image_url: string;
}

interface Property {
    id: number;
    title: string;
    bedrooms: number;
    bathrooms: number;
    price: string;
    address: string;
    type: 'rent' | 'sale';
    furnished: boolean;
    status: string;
    created_at: string;
    user: {
        name: string;
    };
    images: PropertyImage[];
}

interface BoardingHouse {
    id: number;
    name: string;
    price_per_month: string;
    rooms_available: number;
    gender_preference: 'male' | 'female' | 'any';
    amenities: string[];
    walking_distance_m: number;
    created_at: string;
    owner: {
        name: string;
    };
    university: {
        id: number;
        name: string;
    };
}

interface Stats {
    total_properties: number;
    available_properties: number;
    total_agents: number;
    total_users: number;
    total_boarding_houses: number;
}

interface HomeProps {
    auth?: {
        user?: any;
    };
    featuredProperties: Property[];
    featuredBoardingHouses: BoardingHouse[];
    stats: Stats;
}

export default function HomePage({
    auth,
    featuredProperties,
    featuredBoardingHouses,
    stats,
}: HomeProps) {
    // Parse amenities from JSON string to array
    const parsedBoardingHouses = featuredBoardingHouses.map((house) => ({
        ...house,
        amenities:
            typeof house.amenities === 'string'
                ? JSON.parse(house.amenities)
                : house.amenities,
    }));

    const [propertyIndex, setPropertyIndex] = useState(0);
    const [boardingIndex, setBoardingIndex] = useState(0);

    // Live Statistics Counter
    const [animatedStats, setAnimatedStats] = useState({
        properties: 0,
        available: 0,
        agents: 0,
        users: 0,
    });

    // Quick Filter Chips State
    const [activeFilter, setActiveFilter] = useState<string | null>(null);

    // Property Favorites State
    const [favorites, setFavorites] = useState<number[]>(() => {
        const saved = localStorage.getItem('property_favorites');
        return saved ? JSON.parse(saved) : [];
    });

    // Newsletter Subscription State
    const [email, setEmail] = useState('');
    const [newsletterStatus, setNewsletterStatus] = useState<
        'idle' | 'loading' | 'success' | 'error'
    >('idle');

    // Carousel words for hero title
    const carouselWords = [
        'Dream Home',
        'Perfect Place',
        'Ideal Property',
        'New Beginning',
        'Forever Home',
    ];
    const [currentWordIndex, setCurrentWordIndex] = useState(0);

    // Background images carousel
    const backgroundImages = [
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80', // Modern house exterior
        'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&q=80', // House front view
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80', // Interior living room
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80', // Modern apartment
        'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1600&q=80', // House with pool
    ];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Rotate carousel words and images
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWordIndex((prev) => (prev + 1) % carouselWords.length);
            setCurrentImageIndex(
                (prev) => (prev + 1) % backgroundImages.length,
            );
        }, 3000); // Change word and image every 3 seconds

        return () => clearInterval(interval);
    }, []);

    // Animate statistics counter on mount
    useEffect(() => {
        const duration = 2000; // 2 seconds
        const steps = 60;
        const interval = duration / steps;

        let currentStep = 0;
        const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;

            setAnimatedStats({
                properties: Math.floor(stats.total_properties * progress),
                available: Math.floor(stats.available_properties * progress),
                agents: Math.floor(stats.total_agents * progress),
                users: Math.floor(stats.total_users * progress),
            });

            if (currentStep >= steps) {
                clearInterval(timer);
                setAnimatedStats({
                    properties: stats.total_properties,
                    available: stats.available_properties,
                    agents: stats.total_agents,
                    users: stats.total_users,
                });
            }
        }, interval);

        return () => clearInterval(timer);
    }, [stats]);

    // Save favorites to localStorage
    useEffect(() => {
        localStorage.setItem('property_favorites', JSON.stringify(favorites));
    }, [favorites]);

    // Auto-slide properties every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            nextProperty();
        }, 4000);

        return () => clearInterval(interval);
    }, [propertyIndex, featuredProperties.length]);

    // Auto-slide boarding houses every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            nextBoarding();
        }, 4000);

        return () => clearInterval(interval);
    }, [boardingIndex, parsedBoardingHouses.length]);

    // Track recently viewed properties
    const trackRecentlyViewed = (propertyId: number) => {
        const recentlyViewed = JSON.parse(
            localStorage.getItem('recently_viewed') || '[]',
        );
        const updated = [
            propertyId,
            ...recentlyViewed.filter((id: number) => id !== propertyId),
        ].slice(0, 10);
        localStorage.setItem('recently_viewed', JSON.stringify(updated));
    };

    // Toggle favorite
    const toggleFavorite = (propertyId: number, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setFavorites((prev) =>
            prev.includes(propertyId)
                ? prev.filter((id) => id !== propertyId)
                : [...prev, propertyId],
        );
    };

    // Handle newsletter subscription
    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setNewsletterStatus('loading');

        try {
            // Simulate API call - replace with actual endpoint
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setNewsletterStatus('success');
            setEmail('');
            setTimeout(() => setNewsletterStatus('idle'), 3000);
        } catch (error) {
            setNewsletterStatus('error');
            setTimeout(() => setNewsletterStatus('idle'), 3000);
        }
    };

    // Quick filter chips data
    const quickFilters = [
        {
            id: 'under-500',
            label: 'Under R5,000',
            type: 'rent',
            maxPrice: 5000,
        },
        {
            id: 'furnished',
            label: 'Fully Furnished',
            type: 'rent',
            furnished: true,
        },
        { id: 'near-uj', label: 'Near UJ', university: 1 },
        { id: 'sale', label: 'For Sale', type: 'sale' },
        { id: 'new', label: 'New Listings', days: 7 },
    ];

    // Handle quick filter click
    const handleQuickFilter = (filter: (typeof quickFilters)[0]) => {
        setActiveFilter(filter.id);
        const params = new URLSearchParams();

        if (filter.type) params.append('type', filter.type);
        if (filter.maxPrice)
            params.append('max_price', filter.maxPrice.toString());
        if (filter.furnished) params.append('furnished', '1');
        if (filter.university)
            params.append('university_id', filter.university.toString());
        if (filter.days) params.append('days', filter.days.toString());

        router.visit(`/properties?${params.toString()}`);
    };

    const particlesInit = useCallback(async (engine: Engine) => {
        await loadSlim(engine);
    }, []);

    const nextProperty = () => {
        setPropertyIndex((prev) =>
            prev + 2 >= featuredProperties.length ? 0 : prev + 2,
        );
    };

    const prevProperty = () => {
        setPropertyIndex((prev) =>
            prev - 2 < 0
                ? Math.max(0, featuredProperties.length - 2)
                : prev - 2,
        );
    };

    const nextBoarding = () => {
        setBoardingIndex((prev) =>
            prev + 1 >= parsedBoardingHouses.length ? 0 : prev + 1,
        );
    };

    const prevBoarding = () => {
        setBoardingIndex((prev) =>
            prev - 1 < 0 ? parsedBoardingHouses.length - 1 : prev - 1,
        );
    };

    const visibleProperties = featuredProperties.slice(
        propertyIndex,
        propertyIndex + 2,
    );
    const visibleBoarding = parsedBoardingHouses[boardingIndex];

    return (
        <Layout auth={auth}>
            <Head title="Home - DEGMAK ESTATES" />

            {/* Hero Section - Upgraded */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-[450px] overflow-hidden bg-gradient-to-br from-black via-gray-900 to-gray-800 sm:h-[500px] md:h-[550px] lg:h-[600px]"
            >
                {/* Background Image Carousel */}
                <div className="absolute inset-0">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentImageIndex}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 1 }}
                            className="absolute inset-0"
                        >
                            <img
                                src={backgroundImages[currentImageIndex]}
                                alt="Property background"
                                className="h-full w-full object-cover"
                            />
                            {/* Dark overlay for better text readability */}
                            <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-gray-900/85 to-gray-800/80"></div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Enhanced Galaxy Star Field */}
                <Particles
                    id="tsparticles"
                    init={particlesInit}
                    options={{
                        fullScreen: false,
                        background: {
                            color: {
                                value: 'transparent',
                            },
                        },
                        fpsLimit: 120,
                        interactivity: {
                            events: {
                                onClick: {
                                    enable: true,
                                    mode: 'push',
                                },
                                onHover: {
                                    enable: true,
                                    mode: 'bubble',
                                    parallax: {
                                        enable: true,
                                        force: 30,
                                        smooth: 10,
                                    },
                                },
                                resize: true,
                            },
                            modes: {
                                push: {
                                    quantity: 8,
                                },
                                bubble: {
                                    distance: 250,
                                    size: 8,
                                    duration: 2,
                                    opacity: 1,
                                    speed: 3,
                                },
                            },
                        },
                        particles: {
                            color: {
                                value: [
                                    '#ffffff',
                                    '#4ad7d1',
                                    '#e5bace',
                                    '#ffd700',
                                    '#ff69b4',
                                ],
                            },
                            links: {
                                enable: false,
                            },
                            move: {
                                direction: 'none',
                                enable: true,
                                outModes: {
                                    default: 'out',
                                },
                                random: true,
                                speed: { min: 0.1, max: 0.5 },
                                straight: false,
                                drift: 0.5,
                            },
                            number: {
                                density: {
                                    enable: true,
                                    area: 800,
                                },
                                value: 300,
                            },
                            opacity: {
                                value: { min: 0.1, max: 1 },
                                animation: {
                                    enable: true,
                                    speed: { min: 0.5, max: 2 },
                                    minimumValue: 0.1,
                                    sync: false,
                                },
                            },
                            shape: {
                                type: ['circle', 'star'],
                            },
                            size: {
                                value: { min: 0.5, max: 4 },
                                animation: {
                                    enable: true,
                                    speed: { min: 1, max: 3 },
                                    minimumValue: 0.5,
                                    sync: false,
                                },
                            },
                            rotate: {
                                value: 0,
                                random: true,
                                direction: 'random',
                                animation: {
                                    enable: true,
                                    speed: 2,
                                    sync: false,
                                },
                            },
                            life: {
                                duration: {
                                    sync: false,
                                    value: 5,
                                },
                                count: 0,
                                delay: {
                                    random: {
                                        enable: true,
                                        minimumValue: 0.5,
                                    },
                                    value: 1,
                                },
                            },
                        },
                        detectRetina: true,
                    }}
                    className="absolute inset-0"
                />

                {/* Floating shapes animation */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <motion.div
                        className="absolute top-20 left-10 h-72 w-72 rounded-full bg-[#4ad7d1]/20 blur-3xl"
                        animate={{
                            y: [0, -30, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    ></motion.div>
                    <motion.div
                        className="absolute right-10 bottom-20 h-96 w-96 rounded-full bg-[#e5bace]/20 blur-3xl"
                        animate={{
                            y: [0, 30, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 1,
                        }}
                    ></motion.div>
                    <motion.div
                        className="absolute top-1/2 left-1/2 h-64 w-64 rounded-full bg-[#ef0d50]/10 blur-3xl"
                        animate={{
                            x: [-50, 50, -50],
                            y: [-50, 50, -50],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    ></motion.div>
                </div>

                <div className="relative container mx-auto flex h-full items-center justify-center px-4 sm:px-6 lg:px-8">
                    <div className="flex w-full max-w-7xl flex-col items-center justify-between gap-8 sm:gap-10 lg:flex-row lg:gap-12">
                        {/* Left Content */}
                        <motion.div
                            className="text-center lg:w-1/2 lg:text-left"
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: {},
                                visible: {
                                    transition: {
                                        staggerChildren: 0.15,
                                    },
                                },
                            }}
                        >
                            <motion.div
                                className="mb-3 sm:mb-4"
                                variants={{
                                    hidden: { opacity: 0, x: -30 },
                                    visible: { opacity: 1, x: 0 },
                                }}
                            >
                                <span className="inline-block rounded-full border-2 border-white/30 bg-white/20 px-3 py-1.5 text-[10px] font-bold text-white shadow-xl backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs lg:px-5">
                                    🏆 Zambia's #1 Real Estate Platform
                                </span>
                            </motion.div>

                            <motion.h1
                                className="mb-3 text-2xl leading-tight font-bold text-white sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl"
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                            >
                                Let's Find Your{' '}
                                <span className="relative mt-2 inline-block">
                                    <AnimatePresence mode="wait">
                                        <motion.span
                                            key={currentWordIndex}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={{ duration: 0.5 }}
                                            className="block text-[#4ad7d1]"
                                        >
                                            {carouselWords[currentWordIndex]}
                                        </motion.span>
                                    </AnimatePresence>
                                </span>
                                <span className="mt-2 block text-white/90">
                                    Together!
                                </span>
                            </motion.h1>

                            <motion.p
                                className="mx-auto mb-4 max-w-xl text-xs text-gray-200 sm:mb-5 sm:text-sm md:text-base lg:mx-0"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                            >
                                Discover the perfect property from our curated
                                collection of premium homes and investment
                                opportunities
                            </motion.p>

                            <motion.div
                                className="flex flex-col items-stretch justify-center gap-2 sm:flex-row sm:items-start sm:gap-3 lg:justify-start"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                            >
                                <Link
                                    href="/properties"
                                    className="group hover:shadow-3xl relative inline-flex w-full transform items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#001730] shadow-2xl transition-all hover:scale-105 hover:bg-[#4ad7d1] sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
                                >
                                    <span>Explore Properties</span>
                                    <ChevronRight
                                        className="transition-transform group-hover:translate-x-1"
                                        size={18}
                                    />
                                </Link>
                                <Link
                                    href="/boarding-houses"
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-white bg-transparent px-6 py-3 text-sm font-bold text-white shadow-2xl backdrop-blur-sm transition-all hover:bg-white hover:text-[#ef0d50] sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
                                >
                                    <span>Boarding Houses</span>
                                </Link>
                            </motion.div>
                        </motion.div>

                        {/* Right Content - Animated Bouncy House */}
                        <motion.div
                            className="hidden items-center justify-center lg:flex lg:w-1/2"
                            initial={{ opacity: 0, scale: 0.8, x: 100 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <motion.div
                                animate={{
                                    y: [0, -20, 0],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                                className="relative"
                            >
                                {/* Bouncy House SVG Icon */}
                                <svg
                                    width="320"
                                    height="320"
                                    viewBox="0 0 400 400"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    {/* House Base */}
                                    <motion.path
                                        d="M100 250 L100 350 L300 350 L300 250"
                                        stroke="#ffffff"
                                        strokeWidth="8"
                                        fill="rgba(255, 255, 255, 0.2)"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{
                                            duration: 2,
                                            ease: 'easeInOut',
                                        }}
                                    />

                                    {/* Roof */}
                                    <motion.path
                                        d="M50 250 L200 120 L350 250"
                                        stroke="#ffffff"
                                        strokeWidth="8"
                                        fill="rgba(255, 255, 255, 0.2)"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{
                                            duration: 2,
                                            delay: 0.3,
                                            ease: 'easeInOut',
                                        }}
                                    />

                                    {/* Door */}
                                    <motion.rect
                                        x="160"
                                        y="280"
                                        width="80"
                                        height="70"
                                        fill="rgba(255, 255, 255, 0.3)"
                                        stroke="#ffffff"
                                        strokeWidth="4"
                                        rx="5"
                                        initial={{ scaleY: 0 }}
                                        animate={{ scaleY: 1 }}
                                        transition={{ duration: 0.5, delay: 1 }}
                                        style={{
                                            transformOrigin: 'center bottom',
                                        }}
                                    />

                                    {/* Windows */}
                                    <motion.rect
                                        x="120"
                                        y="280"
                                        width="30"
                                        height="30"
                                        fill="#ffffff"
                                        stroke="#ffffff"
                                        strokeWidth="3"
                                        rx="3"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: 1.2,
                                        }}
                                    />
                                    <motion.rect
                                        x="250"
                                        y="280"
                                        width="30"
                                        height="30"
                                        fill="#ffffff"
                                        stroke="#ffffff"
                                        strokeWidth="3"
                                        rx="3"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: 1.4,
                                        }}
                                    />

                                    {/* Chimney */}
                                    <motion.rect
                                        x="260"
                                        y="160"
                                        width="30"
                                        height="60"
                                        fill="#4ad7d1"
                                        stroke="#4ad7d1"
                                        strokeWidth="3"
                                        initial={{ scaleY: 0 }}
                                        animate={{ scaleY: 1 }}
                                        transition={{
                                            duration: 0.5,
                                            delay: 0.8,
                                        }}
                                        style={{
                                            transformOrigin: 'center bottom',
                                        }}
                                    />

                                    {/* Smoke particles */}
                                    <motion.circle
                                        cx="275"
                                        cy="150"
                                        r="8"
                                        fill="white"
                                        opacity="0.6"
                                        animate={{
                                            y: [0, -40, -80],
                                            opacity: [0.6, 0.3, 0],
                                            scale: [1, 1.5, 2],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: 'easeOut',
                                        }}
                                    />
                                    <motion.circle
                                        cx="275"
                                        cy="150"
                                        r="8"
                                        fill="white"
                                        opacity="0.6"
                                        animate={{
                                            y: [0, -40, -80],
                                            opacity: [0.6, 0.3, 0],
                                            scale: [1, 1.5, 2],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: 'easeOut',
                                            delay: 1,
                                        }}
                                    />
                                    <motion.circle
                                        cx="275"
                                        cy="150"
                                        r="8"
                                        fill="white"
                                        opacity="0.6"
                                        animate={{
                                            y: [0, -40, -80],
                                            opacity: [0.6, 0.3, 0],
                                            scale: [1, 1.5, 2],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: 'easeOut',
                                            delay: 2,
                                        }}
                                    />

                                    {/* Heart icon above house */}
                                    <motion.path
                                        d="M200 100 C180 80, 150 80, 140 100 C130 120, 140 140, 200 180 C260 140, 270 120, 260 100 C250 80, 220 80, 200 100 Z"
                                        fill="#4ad7d1"
                                        animate={{
                                            scale: [1, 1.2, 1],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: 'easeInOut',
                                        }}
                                    />
                                </svg>

                                {/* Glow effect */}
                                <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-[#fa255e]/30 to-[#fa255e]/50 blur-3xl"></div>
                            </motion.div>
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

            {/* Quick Stats */}
            <div className="relative z-20 container mx-auto -mt-12 mb-12 px-4 sm:-mt-14 sm:mb-14 sm:px-6 md:-mt-16 lg:-mt-17 lg:mb-16 lg:px-8">
                <motion.div
                    className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.1,
                            },
                        },
                    }}
                >
                    <motion.div
                        className="rounded-xl border border-white/20 bg-white/90 p-4 text-center shadow-xl backdrop-blur-lg transition-all hover:-translate-y-2 hover:shadow-2xl sm:rounded-2xl sm:p-5 lg:p-6"
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="mb-1 text-2xl font-bold text-[#001730] sm:mb-2 sm:text-3xl">
                            {animatedStats.properties}+
                        </div>
                        <div className="text-xs font-medium text-gray-600 sm:text-sm">
                            Properties
                        </div>
                    </motion.div>
                    <motion.div
                        className="rounded-xl border border-white/20 bg-white/90 p-4 text-center shadow-xl backdrop-blur-lg transition-all hover:-translate-y-2 hover:shadow-2xl sm:rounded-2xl sm:p-5 lg:p-6"
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="mb-1 text-2xl font-bold text-[#001730] sm:mb-2 sm:text-3xl">
                            {animatedStats.available}+
                        </div>
                        <div className="text-xs font-medium text-gray-600 sm:text-sm">
                            Available
                        </div>
                    </motion.div>
                    <motion.div
                        className="rounded-xl border border-white/20 bg-white/90 p-4 text-center shadow-xl backdrop-blur-lg transition-all hover:-translate-y-2 hover:shadow-2xl sm:rounded-2xl sm:p-5 lg:p-6"
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="mb-1 text-2xl font-bold text-[#001730] sm:mb-2 sm:text-3xl">
                            {animatedStats.agents}+
                        </div>
                        <div className="text-xs font-medium text-gray-600 sm:text-sm">
                            Expert Agents
                        </div>
                    </motion.div>
                    <motion.div
                        className="rounded-xl border border-white/20 bg-white/90 p-4 text-center shadow-xl backdrop-blur-lg transition-all hover:-translate-y-2 hover:shadow-2xl sm:rounded-2xl sm:p-5 lg:p-6"
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="mb-1 text-2xl font-bold text-[#001730] sm:mb-2 sm:text-3xl">
                            {animatedStats.users}+
                        </div>
                        <div className="text-xs font-medium text-gray-600 sm:text-sm">
                            Happy Clients
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Quick Filter Chips Section */}
            <motion.div
                className="relative z-20 container mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex flex-col flex-wrap items-center justify-center gap-2 sm:flex-row sm:gap-3">
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 sm:mb-0 sm:text-base">
                        <Filter className="h-4 w-4 sm:h-5 sm:w-5" />
                        <span>Quick Filters:</span>
                    </div>
                    {quickFilters.map((filter) => (
                        <motion.button
                            key={filter.id}
                            onClick={() => handleQuickFilter(filter)}
                            className={`rounded-full px-4 py-2 text-xs font-medium shadow-md transition-all hover:shadow-lg sm:px-5 sm:py-2.5 sm:text-sm lg:px-6 ${
                                activeFilter === filter.id
                                    ? 'bg-gradient-to-r from-[#ef0d50] to-[#ff1744] text-white'
                                    : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {filter.label}
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            {/* What We Do Section */}
            <motion.div
                className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
            >
                <div className="mx-auto max-w-6xl rounded-2xl border border-[#e5bace]/20 bg-gradient-to-br from-white to-[#e5bace]/10 p-6 shadow-2xl sm:rounded-3xl sm:p-8 md:p-10 lg:p-12">
                    <motion.div
                        className="mb-12 text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        <span className="mb-2 inline-block text-sm font-semibold tracking-wider text-[#001730] uppercase">
                            Our Services
                        </span>
                        <h2 className="mb-4 bg-gradient-to-r from-[#001730] to-[#022750] bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                            What We Do
                        </h2>
                        <p className="mx-auto max-w-2xl text-gray-600">
                            Comprehensive real estate solutions tailored to your
                            needs
                        </p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 gap-8 md:grid-cols-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15,
                                },
                            },
                        }}
                    >
                        <motion.div
                            className="group relative rounded-2xl border border-gray-100 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#ef0d50]/30 hover:shadow-2xl"
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                visible: { opacity: 1, y: 0 },
                            }}
                            whileHover={{ y: -8, scale: 1.02 }}
                        >
                            <div className="absolute top-0 right-0 h-20 w-20 rounded-bl-3xl bg-gradient-to-br from-[#ef0d50]/10 to-transparent"></div>
                            <div className="from-[#001730 relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br to-[#001730] shadow-lg transition-transform group-hover:scale-110">
                                <Home className="h-10 w-10 text-white" />
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-gray-800">
                                Selling Services
                            </h3>
                            <p className="mb-6 leading-relaxed text-gray-600">
                                List your property with confidence. Our expert
                                team ensures maximum visibility and the best
                                deals for your assets.
                            </p>
                            <Link
                                href="/submit-property"
                                className="inline-flex items-center gap-2 font-semibold text-[#001730] transition-all group-hover:gap-3"
                            >
                                <span>Sell property</span>
                                <span>→</span>
                            </Link>
                        </motion.div>

                        <motion.div
                            className="group relative rounded-2xl border border-gray-100 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#ef0d50]/30 hover:shadow-2xl"
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                visible: { opacity: 1, y: 0 },
                            }}
                            whileHover={{ y: -8, scale: 1.02 }}
                        >
                            <div className="absolute top-0 right-0 h-20 w-20 rounded-bl-3xl bg-gradient-to-br from-[#eb3a70]/10 to-transparent"></div>
                            <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#001730] to-[#012c5a] shadow-lg transition-transform group-hover:scale-110">
                                <Home className="h-10 w-10 text-white" />
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-gray-800">
                                Renting Services
                            </h3>
                            <p className="mb-6 leading-relaxed text-gray-600">
                                Find your perfect rental property. Browse
                                through verified listings that match your budget
                                and lifestyle.
                            </p>
                            <Link
                                href="/properties"
                                className="inline-flex items-center gap-2 font-semibold text-[#001730] transition-all group-hover:gap-3"
                            >
                                <span>Browse rentals</span>
                                <span>→</span>
                            </Link>
                        </motion.div>

                        <motion.div
                            className="group relative rounded-2xl border border-gray-100 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#ef0d50]/30 hover:shadow-2xl"
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                visible: { opacity: 1, y: 0 },
                            }}
                            whileHover={{ y: -8, scale: 1.02 }}
                        >
                            <div className="absolute top-0 right-0 h-20 w-20 rounded-bl-3xl bg-gradient-to-br from-[#e5bace]/20 to-transparent"></div>
                            <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#07284b] to-[#001730] shadow-lg transition-transform group-hover:scale-110">
                                <Home className="h-10 w-10 text-white" />
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-gray-800">
                                Property Management
                            </h3>
                            <p className="mb-6 leading-relaxed text-gray-600">
                                Professional property management services to
                                maximize your investment returns and maintain
                                property value.
                            </p>
                            <Link
                                href="/properties"
                                className="inline-flex items-center gap-2 font-semibold text-[#001730] transition-all group-hover:gap-3"
                            >
                                <span>Learn more</span>
                                <span>→</span>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Featured Properties & Boarding Houses */}
            <div className="container mx-auto mt-12 px-4 sm:mt-16 sm:px-6 lg:mt-20 lg:px-8">
                <motion.div
                    className="mb-8 text-center sm:mb-10 lg:mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="mb-2 inline-block text-xs font-semibold tracking-wider text-[#001730] uppercase sm:text-sm">
                        Premium Selection
                    </span>
                    <h2 className="mb-3 bg-gradient-to-r from-[#001730] to-[#07315f] bg-clip-text text-2xl font-bold text-transparent sm:mb-4 sm:text-3xl md:text-4xl">
                        Featured Listings
                    </h2>
                    <p className="mx-auto mb-4 max-w-2xl px-4 text-sm text-gray-600 sm:mb-6 sm:text-base">
                        Discover your perfect property or student accommodation
                    </p>
                </motion.div>

                {/* Two Column Layout */}
                <div className="mb-8 grid grid-cols-1 gap-6 sm:mb-10 sm:gap-8 lg:mb-12 lg:grid-cols-3">
                    {/* Left: Properties (2/3 width - Horizontal Carousel) */}
                    <div className="lg:col-span-2">
                        <div className="mb-4 flex items-center justify-between sm:mb-5 lg:mb-6">
                            <h3 className="text-base font-bold text-[#001730] sm:text-lg lg:text-xl">
                                Properties for Rent & Sale
                            </h3>
                            <div className="flex gap-1.5 sm:gap-2">
                                <button
                                    onClick={prevProperty}
                                    className="rounded-full bg-[#e1f2f7] p-1.5 transition hover:bg-[#ef0d50] hover:text-white sm:p-2"
                                    disabled={featuredProperties.length <= 2}
                                >
                                    <ChevronLeft
                                        size={16}
                                        className="sm:h-5 sm:w-5"
                                    />
                                </button>
                                <button
                                    onClick={nextProperty}
                                    className="rounded-full bg-[#e1f2f7] p-1.5 transition hover:bg-[#ef0d50] hover:text-white sm:p-2"
                                    disabled={featuredProperties.length <= 2}
                                >
                                    <ChevronRight
                                        size={16}
                                        className="sm:h-5 sm:w-5"
                                    />
                                </button>
                            </div>
                        </div>

                        <div className="mb-4 grid grid-cols-1 gap-4 sm:mb-5 sm:gap-5 md:grid-cols-2 lg:gap-6">
                            <AnimatePresence mode="popLayout">
                                {visibleProperties.map((property, idx) => (
                                    <motion.div
                                        key={property.id}
                                        initial={{ opacity: 0, x: 50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -50 }}
                                        transition={{ duration: 0.2 }}
                                        whileHover={{ y: -5 }}
                                        className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg transition-all hover:shadow-2xl"
                                    >
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={
                                                    property.images[0]
                                                        ?.image_url ||
                                                    '/images/placeholder.jpg'
                                                }
                                                alt={property.title}
                                                className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute top-3 left-3">
                                                <motion.button
                                                    onClick={(e) =>
                                                        toggleFavorite(
                                                            property.id,
                                                            e,
                                                        )
                                                    }
                                                    className={`rounded-full p-2 backdrop-blur-md transition-all ${
                                                        favorites.includes(
                                                            property.id,
                                                        )
                                                            ? 'bg-[#ef0d50] text-white'
                                                            : 'bg-white text-[#ef0d50] hover:bg-red-50'
                                                    }`}
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                >
                                                    <Heart
                                                        size={18}
                                                        fill={
                                                            favorites.includes(
                                                                property.id,
                                                            )
                                                                ? 'currentColor'
                                                                : 'none'
                                                        }
                                                    />
                                                </motion.button>
                                            </div>
                                            <div className="absolute top-3 right-3 flex gap-2">
                                                <span
                                                    className={`${property.type === 'rent' ? 'bg-blue-500' : 'bg-green-500'} rounded-full px-3 py-1 text-xs font-semibold text-white`}
                                                >
                                                    For {property.type}
                                                </span>
                                                {property.furnished && (
                                                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-800">
                                                        Furnished
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="p-5">
                                            <h3 className="mb-2 text-xl font-bold text-[#ef0d50]">
                                                ZMW{' '}
                                                {parseFloat(
                                                    property.price,
                                                ).toLocaleString()}
                                                {property.type === 'rent' && (
                                                    <span className="text-sm text-gray-600">
                                                        /mo
                                                    </span>
                                                )}
                                            </h3>
                                            <Link
                                                href={`/properties/${property.id}`}
                                                onClick={() =>
                                                    trackRecentlyViewed(
                                                        property.id,
                                                    )
                                                }
                                                className="mb-3 line-clamp-2 block text-base font-semibold text-gray-800 transition-colors hover:text-[#ef0d50]"
                                            >
                                                {property.title}
                                            </Link>

                                            <div className="mb-3 flex items-center gap-1 text-gray-600">
                                                <MapPin
                                                    size={16}
                                                    className="flex-shrink-0 text-[#ef0d50]"
                                                />
                                                <span className="line-clamp-1 text-sm">
                                                    {property.address}
                                                </span>
                                            </div>

                                            <div className="mb-3 flex gap-3 border-b border-gray-100 pb-3">
                                                <div className="flex items-center gap-1 rounded bg-[#e1f2f7] px-2 py-1">
                                                    <Bed
                                                        size={16}
                                                        className="text-[#ef0d50]"
                                                    />
                                                    <span className="text-xs font-medium">
                                                        {property.bedrooms}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-1 rounded bg-[#e1f2f7] px-2 py-1">
                                                    <Bath
                                                        size={16}
                                                        className="text-[#ef0d50]"
                                                    />
                                                    <span className="text-xs font-medium">
                                                        {property.bathrooms}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-1 rounded bg-[#e1f2f7] px-2 py-1">
                                                    <Home
                                                        size={16}
                                                        className="text-white"
                                                    />
                                                    <span className="text-xs font-medium capitalize">
                                                        {property.type}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between text-xs text-gray-500">
                                                <span className="flex items-center gap-1">
                                                    <User size={12} />
                                                    {property.user.name}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Calendar size={12} />
                                                    {property.created_at}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        <Link
                            href="/properties"
                            className="inline-flex transform items-center gap-2 rounded-full bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-8 py-3 font-semibold text-white transition-all hover:scale-105 hover:shadow-xl"
                        >
                            <span>View All Properties</span>
                            <ChevronRight size={18} />
                        </Link>
                    </div>

                    {/* Right: Boarding Houses (1/3 width - Vertical Carousel) */}
                    <div className="lg:col-span-1">
                        <div className="mb-4 flex items-center justify-between sm:mb-5 lg:mb-6">
                            <h3 className="text-base font-bold text-[#001730] sm:text-lg lg:text-xl">
                                Student Boarding
                            </h3>
                            <div className="flex gap-1.5 sm:gap-2">
                                <button
                                    onClick={prevBoarding}
                                    className="rounded-full bg-[#e1f2f7] p-1.5 transition hover:bg-[#ef0d50] hover:text-white sm:p-2"
                                    disabled={parsedBoardingHouses.length <= 1}
                                >
                                    <ChevronLeft
                                        size={16}
                                        className="sm:h-5 sm:w-5"
                                    />
                                </button>
                                <button
                                    onClick={nextBoarding}
                                    className="rounded-full bg-[#e1f2f7] p-1.5 transition hover:bg-[#ef0d50] hover:text-white sm:p-2"
                                    disabled={parsedBoardingHouses.length <= 1}
                                >
                                    <ChevronRight
                                        size={16}
                                        className="sm:h-5 sm:w-5"
                                    />
                                </button>
                            </div>
                        </div>

                        <AnimatePresence mode="popLayout">
                            {visibleBoarding && (
                                <motion.div
                                    key={visibleBoarding.id}
                                    initial={{ opacity: 0, y: 100 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -100 }}
                                    transition={{
                                        duration: 0.3,
                                        ease: 'easeInOut',
                                    }}
                                    className="mb-5 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg transition-all hover:shadow-2xl"
                                >
                                    <div className="relative h-48 overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#001730] to-[#07315f]"></div>
                                        <div className="relative flex h-full flex-col justify-between p-5 text-white">
                                            <div className="flex items-start justify-between">
                                                <Building2
                                                    size={32}
                                                    className="text-[#e5bace]"
                                                />
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                        visibleBoarding.gender_preference ===
                                                        'male'
                                                            ? 'bg-blue-500'
                                                            : visibleBoarding.gender_preference ===
                                                                'female'
                                                              ? 'bg-pink-500'
                                                              : 'bg-gray-500'
                                                    }`}
                                                >
                                                    {visibleBoarding.gender_preference ===
                                                    'any'
                                                        ? 'Mixed'
                                                        : visibleBoarding.gender_preference}
                                                </span>
                                            </div>
                                            <div>
                                                <h4 className="mb-1 line-clamp-1 text-base font-bold">
                                                    {visibleBoarding.name}
                                                </h4>
                                                <p className="mb-2 text-xs text-gray-300">
                                                    {
                                                        visibleBoarding
                                                            .university.name
                                                    }
                                                </p>
                                                <div className="flex items-baseline gap-1">
                                                    <span className="text-xl font-bold">
                                                        ZMW{' '}
                                                        {parseFloat(
                                                            visibleBoarding.price_per_month,
                                                        ).toLocaleString()}
                                                    </span>
                                                    <span className="text-xs">
                                                        /mo
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <div className="mb-3 grid grid-cols-2 gap-3">
                                            <div className="rounded-lg bg-[#e1f2f7] p-2 text-center">
                                                <div className="text-base font-bold text-[#ef0d50]">
                                                    {
                                                        visibleBoarding.rooms_available
                                                    }
                                                </div>
                                                <div className="text-xs text-gray-600">
                                                    Rooms
                                                </div>
                                            </div>
                                            <div className="rounded-lg bg-[#e1f2f7] p-2 text-center">
                                                <div className="text-base font-bold text-[#ef0d50]">
                                                    {Math.round(
                                                        visibleBoarding.walking_distance_m /
                                                            1000,
                                                    )}
                                                    km
                                                </div>
                                                <div className="text-xs text-gray-600">
                                                    Distance
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <div className="flex flex-wrap gap-1">
                                                {visibleBoarding.amenities
                                                    .slice(0, 3)
                                                    .map(
                                                        (
                                                            amenity: string,
                                                            idx: number,
                                                        ) => (
                                                            <span
                                                                key={idx}
                                                                className="rounded bg-[#e5bace]/30 px-2 py-1 text-xs text-gray-700"
                                                            >
                                                                {amenity.replace(
                                                                    '_',
                                                                    ' ',
                                                                )}
                                                            </span>
                                                        ),
                                                    )}
                                                {visibleBoarding.amenities
                                                    .length > 3 && (
                                                    <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600">
                                                        +
                                                        {visibleBoarding
                                                            .amenities.length -
                                                            3}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mb-3 flex items-center justify-between text-xs text-gray-500">
                                            <span className="flex items-center gap-1">
                                                <User size={12} />
                                                {visibleBoarding.owner.name}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Calendar size={12} />
                                                {visibleBoarding.created_at}
                                            </span>
                                        </div>

                                        <Link
                                            href={`/boarding-houses/${visibleBoarding.id}`}
                                            className="block w-full rounded-lg bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] py-2 text-center font-semibold text-white transition-all hover:shadow-lg"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <Link
                            href="/boarding-houses"
                            className="mt-6 inline-flex transform items-center gap-2 rounded-full bg-[#001730] px-6 py-3 font-semibold text-white transition-all hover:scale-105 hover:bg-[#07315f]"
                        >
                            <span>All Boarding Houses</span>
                            <ChevronRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Testimonials Section */}
            <div className="container mx-auto mt-20 mb-20 px-4">
                <motion.div
                    className="mb-12 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="mb-2 inline-block text-sm font-semibold tracking-wider text-[#001730] uppercase">
                        Client Reviews
                    </span>
                    <h2 className="mb-4 bg-gradient-to-r from-[#001730] to-[#07315f] bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                        What Our Clients Say
                    </h2>
                    <p className="mx-auto max-w-2xl text-gray-600">
                        Real stories from satisfied property owners and buyers
                    </p>
                </motion.div>

                <motion.div
                    className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15,
                            },
                        },
                    }}
                >
                    <motion.div
                        className="rounded-2xl border border-gray-100 bg-white p-8 shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl"
                        variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        whileHover={{ y: -10, scale: 1.02 }}
                    >
                        <div className="mb-4 flex items-center">
                            <div className="flex gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        fill="currentColor"
                                    />
                                ))}
                            </div>
                        </div>
                        <p className="mb-6 leading-relaxed text-gray-600 italic">
                            "DEGMAK ESTATES helped me find my dream home in just
                            2 weeks! The process was seamless and the team was
                            incredibly professional."
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] font-bold text-white">
                                JM
                            </div>
                            <div>
                                <div className="font-semibold text-gray-800">
                                    John Mwamba
                                </div>
                                <div className="text-sm text-gray-500">
                                    Property Buyer
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="rounded-2xl border border-gray-100 bg-white p-8 shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl"
                        variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        whileHover={{ y: -10, scale: 1.02 }}
                    >
                        <div className="mb-4 flex items-center">
                            <div className="flex gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        fill="currentColor"
                                    />
                                ))}
                            </div>
                        </div>
                        <p className="mb-6 leading-relaxed text-gray-600 italic">
                            "Sold my property at a great price thanks to their
                            expert marketing team. Highly recommend their
                            services!"
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#eb3a70] to-[#e5bace] font-bold text-white">
                                SK
                            </div>
                            <div>
                                <div className="font-semibold text-gray-800">
                                    Sarah Kasonde
                                </div>
                                <div className="text-sm text-gray-500">
                                    Property Seller
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="rounded-2xl border border-gray-100 bg-white p-8 shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl"
                        variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        whileHover={{ y: -10, scale: 1.02 }}
                    >
                        <div className="mb-4 flex items-center">
                            <div className="flex gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        fill="currentColor"
                                    />
                                ))}
                            </div>
                        </div>
                        <p className="mb-6 leading-relaxed text-gray-600 italic">
                            "The best real estate platform in Zambia.
                            Professional, reliable, and they truly care about
                            their clients."
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#e5bace] to-[#ef0d50] font-bold text-white">
                                PN
                            </div>
                            <div>
                                <div className="font-semibold text-gray-800">
                                    Peter Ngoma
                                </div>
                                <div className="text-sm text-gray-500">
                                    Real Estate Investor
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Why Choose Us Section */}
            <motion.div
                className="relative mt-16 overflow-hidden bg-cover bg-center py-16"
                style={{
                    backgroundImage:
                        "linear-gradient(135deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.5)), url('/images/AVA.jpg')",
                }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                {/* Decorative elements */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-white/5 blur-3xl"></div>
                    <div className="absolute -right-20 -bottom-20 h-96 w-96 rounded-full bg-white/5 blur-3xl"></div>
                </div>

                <div className="relative z-10 container mx-auto px-4">
                    <motion.div
                        className="mb-16 text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        <span className="mb-2 inline-block text-sm font-semibold tracking-wider text-white/90 uppercase">
                            Why Choose DEGMAK
                        </span>
                        <h3 className="mb-4 text-3xl font-bold text-white md:text-4xl">
                            Your Success Is Our Priority
                        </h3>
                        <p className="mx-auto max-w-2xl text-lg text-white/80">
                            We combine expertise, technology, and personalized
                            service to deliver exceptional real estate
                            experiences
                        </p>
                    </motion.div>

                    <motion.div
                        className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15,
                                },
                            },
                        }}
                    >
                        <motion.div
                            className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-lg transition-all hover:-translate-y-2 hover:bg-white/20"
                            variants={{
                                hidden: { opacity: 0, scale: 0.9 },
                                visible: { opacity: 1, scale: 1 },
                            }}
                            whileHover={{ y: -10, scale: 1.05 }}
                        >
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                                <Star
                                    className="h-8 w-8 text-white"
                                    fill="white"
                                />
                            </div>
                            <h5 className="mb-4 text-xl font-bold text-white">
                                Top Rated Platform
                            </h5>
                            <p className="leading-relaxed text-white/90">
                                Consistently rated as Zambia's #1 real estate
                                platform with thousands of satisfied clients and
                                successful transactions.
                            </p>
                        </motion.div>

                        <motion.div
                            className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-lg transition-all hover:-translate-y-2 hover:bg-white/20"
                            variants={{
                                hidden: { opacity: 0, scale: 0.9 },
                                visible: { opacity: 1, scale: 1 },
                            }}
                            whileHover={{ y: -10, scale: 1.05 }}
                        >
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                                <Home className="h-8 w-8 text-white" />
                            </div>
                            <h5 className="mb-4 text-xl font-bold text-white">
                                Premium Properties
                            </h5>
                            <p className="leading-relaxed text-white/90">
                                Curated selection of verified properties
                                ensuring quality, authenticity, and the best
                                value for your investment.
                            </p>
                        </motion.div>

                        <motion.div
                            className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-lg transition-all hover:-translate-y-2 hover:bg-white/20"
                            variants={{
                                hidden: { opacity: 0, scale: 0.9 },
                                visible: { opacity: 1, scale: 1 },
                            }}
                            whileHover={{ y: -10, scale: 1.05 }}
                        >
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                                <Users className="h-8 w-8 text-white" />
                            </div>
                            <h5 className="mb-4 text-xl font-bold text-white">
                                Expert Guidance
                            </h5>
                            <p className="leading-relaxed text-white/90">
                                Our experienced agents provide personalized
                                support throughout your buying, selling, or
                                renting journey.
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Call to Action Section */}
            <motion.div
                className="container mx-auto px-4 py-20"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
            >
                <motion.div
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#001730] to-[#07315f] p-12 text-center shadow-2xl md:p-16"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                >
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
                    </div>

                    <div className="relative z-10">
                        <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
                            Ready to Find Your Perfect Property?
                        </h2>
                        <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90">
                            Join thousands of satisfied clients who found their
                            dream homes through DEGMAK ESTATES
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                href="/properties"
                                className="inline-flex transform items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-[#ef0d50] shadow-xl transition-all hover:scale-105 hover:bg-[#e5bace]"
                            >
                                <span>Browse Properties</span>
                                <span>→</span>
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-transparent px-8 py-4 font-semibold text-white transition-all hover:bg-white hover:text-[#ef0d50]"
                            >
                                <span>Contact Us</span>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Newsletter Subscription Section */}
            <motion.div
                className="container mx-auto px-4 py-16"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="mx-auto max-w-4xl">
                    <motion.div
                        className="rounded-3xl border border-white/30 bg-gradient-to-br from-[#e5bace]/20 to-[#4ad7d1]/20 p-8 shadow-2xl backdrop-blur-lg md:p-12"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="mb-8 text-center">
                            <div className="mb-4 inline-block rounded-2xl bg-[#ef0d50] p-3">
                                <Mail className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="mb-3 text-2xl font-bold text-[#001730] md:text-3xl">
                                Stay Updated with New Listings
                            </h3>
                            <p className="mx-auto max-w-2xl text-base text-gray-600">
                                Subscribe to our newsletter and be the first to
                                know about new properties, price drops, and
                                exclusive deals
                            </p>
                        </div>

                        <form
                            onSubmit={handleNewsletterSubmit}
                            className="mx-auto max-w-xl"
                        >
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <div className="relative flex-1">
                                    <Mail className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        placeholder="Enter your email address"
                                        required
                                        className="w-full rounded-full border-2 border-gray-200 py-4 pr-4 pl-12 transition-all outline-none focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]/20"
                                        disabled={
                                            newsletterStatus === 'loading'
                                        }
                                    />
                                </div>
                                <motion.button
                                    type="submit"
                                    disabled={newsletterStatus === 'loading'}
                                    className={`flex items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold shadow-lg transition-all ${
                                        newsletterStatus === 'loading'
                                            ? 'cursor-not-allowed bg-gray-400'
                                            : 'bg-gradient-to-r from-[#ef0d50] to-[#ff1744] text-white hover:shadow-xl'
                                    }`}
                                    whileHover={
                                        newsletterStatus !== 'loading'
                                            ? { scale: 1.05 }
                                            : {}
                                    }
                                    whileTap={
                                        newsletterStatus !== 'loading'
                                            ? { scale: 0.95 }
                                            : {}
                                    }
                                >
                                    {newsletterStatus === 'loading' ? (
                                        <>
                                            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                            <span>Subscribing...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send className="h-5 w-5" />
                                            <span>Subscribe</span>
                                        </>
                                    )}
                                </motion.button>
                            </div>

                            <AnimatePresence>
                                {newsletterStatus === 'success' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="mt-4 rounded-lg border border-green-300 bg-green-100 p-4 text-center text-green-800"
                                    >
                                        ✓ Successfully subscribed! Check your
                                        email for confirmation.
                                    </motion.div>
                                )}
                                {newsletterStatus === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="mt-4 rounded-lg border border-red-300 bg-red-100 p-4 text-center text-red-800"
                                    >
                                        ✗ Something went wrong. Please try
                                        again.
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>

                        <div className="mt-6 text-center text-sm text-gray-500">
                            <p>We respect your privacy. Unsubscribe anytime.</p>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </Layout>
    );
}
