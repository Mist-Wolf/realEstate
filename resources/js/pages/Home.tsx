import { Head, Link, router } from '@inertiajs/react';
import { Bed, Bath, User, Calendar, MapPin, Home, Star, Users, Building2, ChevronRight, ChevronLeft, Heart, Search, DollarSign, Filter, Mail, Send } from 'lucide-react';
import Layout from '../layouts/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback, useEffect } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import type { Engine } from 'tsparticles-engine';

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
    const parsedBoardingHouses = featuredBoardingHouses.map(house => ({
        ...house,
        amenities: typeof house.amenities === 'string' 
            ? JSON.parse(house.amenities) 
            : house.amenities
    }));

    const [propertyIndex, setPropertyIndex] = useState(0);
    const [boardingIndex, setBoardingIndex] = useState(0);
    
    // Live Statistics Counter
    const [animatedStats, setAnimatedStats] = useState({
        properties: 0,
        available: 0,
        agents: 0,
        users: 0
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
    const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    
    // Carousel words for hero title
    const carouselWords = ['Dream Home', 'Perfect Place', 'Ideal Property', 'New Beginning', 'Forever Home'];
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    
    // Background images carousel
    const backgroundImages = [
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80', // Modern house exterior
        'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&q=80', // House front view
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80', // Interior living room
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80', // Modern apartment
        'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1600&q=80'  // House with pool
    ];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    
    // Rotate carousel words and images
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWordIndex((prev) => (prev + 1) % carouselWords.length);
            setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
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
                users: Math.floor(stats.total_users * progress)
            });
            
            if (currentStep >= steps) {
                clearInterval(timer);
                setAnimatedStats({
                    properties: stats.total_properties,
                    available: stats.available_properties,
                    agents: stats.total_agents,
                    users: stats.total_users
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
        const recentlyViewed = JSON.parse(localStorage.getItem('recently_viewed') || '[]');
        const updated = [propertyId, ...recentlyViewed.filter((id: number) => id !== propertyId)].slice(0, 10);
        localStorage.setItem('recently_viewed', JSON.stringify(updated));
    };
    
    // Toggle favorite
    const toggleFavorite = (propertyId: number, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setFavorites(prev => 
            prev.includes(propertyId) 
                ? prev.filter(id => id !== propertyId)
                : [...prev, propertyId]
        );
    };
    
    // Handle newsletter subscription
    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setNewsletterStatus('loading');
        
        try {
            // Simulate API call - replace with actual endpoint
            await new Promise(resolve => setTimeout(resolve, 1000));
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
        { id: 'under-500', label: 'Under R5,000', type: 'rent', maxPrice: 5000 },
        { id: 'furnished', label: 'Fully Furnished', type: 'rent', furnished: true },
        { id: 'near-uj', label: 'Near UJ', university: 1 },
        { id: 'sale', label: 'For Sale', type: 'sale' },
        { id: 'new', label: 'New Listings', days: 7 }
    ];
    
    // Handle quick filter click
    const handleQuickFilter = (filter: typeof quickFilters[0]) => {
        setActiveFilter(filter.id);
        const params = new URLSearchParams();
        
        if (filter.type) params.append('type', filter.type);
        if (filter.maxPrice) params.append('max_price', filter.maxPrice.toString());
        if (filter.furnished) params.append('furnished', '1');
        if (filter.university) params.append('university_id', filter.university.toString());
        if (filter.days) params.append('days', filter.days.toString());
        
        router.visit(`/properties?${params.toString()}`);
    };

    const particlesInit = useCallback(async (engine: Engine) => {
        await loadSlim(engine);
    }, []);

    const nextProperty = () => {
        setPropertyIndex((prev) => (prev + 2 >= featuredProperties.length ? 0 : prev + 2));
    };

    const prevProperty = () => {
        setPropertyIndex((prev) => (prev - 2 < 0 ? Math.max(0, featuredProperties.length - 2) : prev - 2));
    };

    const nextBoarding = () => {
        setBoardingIndex((prev) => (prev + 1 >= parsedBoardingHouses.length ? 0 : prev + 1));
    };

    const prevBoarding = () => {
        setBoardingIndex((prev) => (prev - 1 < 0 ? parsedBoardingHouses.length - 1 : prev - 1));
    };

    const visibleProperties = featuredProperties.slice(propertyIndex, propertyIndex + 2);
    const visibleBoarding = parsedBoardingHouses[boardingIndex];

    return (
        <Layout auth={auth}>
            <Head title="Home - DEGMAK ESTATES" />

            {/* Hero Section - Upgraded */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-[450px] sm:h-[500px] md:h-[550px] lg:h-[600px] bg-gradient-to-br from-black via-gray-900 to-gray-800 overflow-hidden"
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
                                className="w-full h-full object-cover"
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
                                value: "transparent",
                            },
                        },
                        fpsLimit: 120,
                        interactivity: {
                            events: {
                                onClick: {
                                    enable: true,
                                    mode: "push",
                                },
                                onHover: {
                                    enable: true,
                                    mode: "bubble",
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
                                value: ["#ffffff", "#4ad7d1", "#e5bace", "#ffd700", "#ff69b4"],
                            },
                            links: {
                                enable: false,
                            },
                            move: {
                                direction: "none",
                                enable: true,
                                outModes: {
                                    default: "out",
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
                                type: ["circle", "star"],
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
                                direction: "random",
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
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div 
                        className="absolute top-20 left-10 w-72 h-72 bg-[#4ad7d1]/20 rounded-full blur-3xl"
                        animate={{
                            y: [0, -30, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    ></motion.div>
                    <motion.div 
                        className="absolute bottom-20 right-10 w-96 h-96 bg-[#e5bace]/20 rounded-full blur-3xl"
                        animate={{
                            y: [0, 30, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1
                        }}
                    ></motion.div>
                    <motion.div 
                        className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#ef0d50]/10 rounded-full blur-3xl"
                        animate={{
                            x: [-50, 50, -50],
                            y: [-50, 50, -50],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    ></motion.div>
                </div>

                <div className="relative h-full flex items-center justify-center container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 lg:gap-12 max-w-7xl w-full">
                        {/* Left Content */}
                        <motion.div 
                            className="lg:w-1/2 text-center lg:text-left"
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: {},
                                visible: {
                                    transition: {
                                        staggerChildren: 0.15
                                    }
                                }
                            }}
                        >
                            <motion.div 
                                className="mb-3 sm:mb-4"
                                variants={{
                                    hidden: { opacity: 0, x: -30 },
                                    visible: { opacity: 1, x: 0 }
                                }}
                            >
                                <span className="inline-block bg-white/20 backdrop-blur-md text-white px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold border-2 border-white/30 shadow-xl">
                                    🏆 Zambia's #1 Real Estate Platform
                                </span>
                            </motion.div>

                            <motion.h1 
                                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight"
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                            >
                                Let's Find Your{' '}
                                <span className="relative inline-block mt-2">
                                    <AnimatePresence mode="wait">
                                        <motion.span
                                            key={currentWordIndex}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={{ duration: 0.5 }}
                                            className="text-[#4ad7d1] block"
                                        >
                                            {carouselWords[currentWordIndex]}
                                        </motion.span>
                                    </AnimatePresence>
                                </span>
                                <span className="text-white/90 block mt-2">Together!</span>
                            </motion.h1>

                            <motion.p 
                                className="text-xs sm:text-sm md:text-base text-gray-200 mb-4 sm:mb-5 max-w-xl mx-auto lg:mx-0"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                            >
                                Discover the perfect property from our curated collection of premium homes and investment opportunities
                            </motion.p>

                            <motion.div 
                                className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center lg:justify-start items-stretch sm:items-start"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                            >
                                <Link
                                    href="/properties"
                                    className="group relative inline-flex items-center justify-center gap-2 bg-white text-[#001730] px-6 sm:px-8 py-3 sm:py-3.5 rounded-2xl font-bold text-sm sm:text-base hover:bg-[#4ad7d1] transition-all shadow-2xl hover:shadow-3xl transform hover:scale-105 w-full sm:w-auto"
                                >
                                    <span>Explore Properties</span>
                                    <ChevronRight className="group-hover:translate-x-1 transition-transform" size={18} />
                                </Link>
                                <Link
                                    href="/boarding-houses"
                                    className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-2xl font-bold text-sm sm:text-base hover:bg-white hover:text-[#ef0d50] transition-all shadow-2xl backdrop-blur-sm w-full sm:w-auto"
                                >
                                    <span>Boarding Houses</span>
                                </Link>
                            </motion.div>
                        </motion.div>

                        {/* Right Content - Animated Bouncy House */}
                        <motion.div 
                            className="hidden lg:flex lg:w-1/2 items-center justify-center"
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
                                    ease: "easeInOut"
                                }}
                                className="relative"
                            >
                                {/* Bouncy House SVG Icon */}
                                <svg width="320" height="320" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                                        transition={{ duration: 2, ease: "easeInOut" }}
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
                                        transition={{ duration: 2, delay: 0.3, ease: "easeInOut" }}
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
                                        style={{ transformOrigin: "center bottom" }}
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
                                        transition={{ duration: 0.4, delay: 1.2 }}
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
                                        transition={{ duration: 0.4, delay: 1.4 }}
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
                                        transition={{ duration: 0.5, delay: 0.8 }}
                                        style={{ transformOrigin: "center bottom" }}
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
                                            scale: [1, 1.5, 2]
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: "easeOut"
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
                                            scale: [1, 1.5, 2]
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: "easeOut",
                                            delay: 1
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
                                            scale: [1, 1.5, 2]
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: "easeOut",
                                            delay: 2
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
                                            ease: "easeInOut"
                                        }}
                                    />
                                </svg>

                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#fa255e]/30 to-[#fa255e]/50 rounded-full blur-3xl -z-10"></div>
                            </motion.div>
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

            {/* Quick Stats */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-14 md:-mt-16 lg:-mt-17 relative z-20 mb-12 sm:mb-14 lg:mb-16">
                <motion.div 
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.1
                            }
                        }
                    }}
                >
                    <motion.div 
                        className="bg-white/90 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 text-center shadow-xl border border-white/20 hover:shadow-2xl transition-all hover:-translate-y-2"
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="text-2xl sm:text-3xl font-bold text-[#001730] mb-1 sm:mb-2">{animatedStats.properties}+</div>
                        <div className="text-xs sm:text-sm text-gray-600 font-medium">Properties</div>
                    </motion.div>
                    <motion.div 
                        className="bg-white/90 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 text-center shadow-xl border border-white/20 hover:shadow-2xl transition-all hover:-translate-y-2"
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="text-2xl sm:text-3xl font-bold text-[#001730] mb-1 sm:mb-2">{animatedStats.available}+</div>
                        <div className="text-xs sm:text-sm text-gray-600 font-medium">Available</div>
                    </motion.div>
                    <motion.div 
                        className="bg-white/90 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 text-center shadow-xl border border-white/20 hover:shadow-2xl transition-all hover:-translate-y-2"
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="text-2xl sm:text-3xl font-bold text-[#001730] mb-1 sm:mb-2">{animatedStats.agents}+</div>
                        <div className="text-xs sm:text-sm text-gray-600 font-medium">Expert Agents</div>
                    </motion.div>
                    <motion.div 
                        className="bg-white/90 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 text-center shadow-xl border border-white/20 hover:shadow-2xl transition-all hover:-translate-y-2"
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="text-2xl sm:text-3xl font-bold text-[#001730] mb-1 sm:mb-2">{animatedStats.users}+</div>
                        <div className="text-xs sm:text-sm text-gray-600 font-medium">Happy Clients</div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Quick Filter Chips Section */}
            <motion.div 
                className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 justify-center flex-wrap">
                    <div className="flex items-center gap-2 text-gray-700 font-semibold text-sm sm:text-base mb-2 sm:mb-0">
                        <Filter className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>Quick Filters:</span>
                    </div>
                    {quickFilters.map((filter) => (
                        <motion.button
                            key={filter.id}
                            onClick={() => handleQuickFilter(filter)}
                            className={`px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all shadow-md hover:shadow-lg ${
                                activeFilter === filter.id
                                    ? 'bg-gradient-to-r from-[#ef0d50] to-[#ff1744] text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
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
                className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
            >
                <div className="bg-gradient-to-br from-white to-[#e5bace]/10 shadow-2xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 max-w-6xl mx-auto border border-[#e5bace]/20">
                    <motion.div 
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        <span className="inline-block text-[#001730] font-semibold text-sm tracking-wider uppercase mb-2">Our Services</span>
                        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#001730] to-[#022750] bg-clip-text text-transparent mb-4">
                            What We Do
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive real estate solutions tailored to your needs</p>
                    </motion.div>

                    <motion.div 
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15
                                }
                            }
                        }}
                    >
                        <motion.div 
                            className="group relative bg-white p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#ef0d50]/30 hover:-translate-y-2"
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                visible: { opacity: 1, y: 0 }
                            }}
                            whileHover={{ y: -8, scale: 1.02 }}
                        >
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#ef0d50]/10 to-transparent rounded-bl-3xl"></div>
                            <div className="relative bg-gradient-to-br from-[#001730 to-[#001730] w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                                <Home className="w-10 h-10 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-800">
                                Selling Services
                            </h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                List your property with confidence. Our expert team ensures maximum visibility and the best deals for your assets.
                            </p>
                            <Link
                                href="/submit-property"
                                className="inline-flex items-center gap-2 text-[#001730] font-semibold group-hover:gap-3 transition-all"
                            >
                                <span>Sell property</span>
                                <span>→</span>
                            </Link>
                        </motion.div>

                        <motion.div 
                            className="group relative bg-white p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#ef0d50]/30 hover:-translate-y-2"
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                visible: { opacity: 1, y: 0 }
                            }}
                            whileHover={{ y: -8, scale: 1.02 }}
                        >
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#eb3a70]/10 to-transparent rounded-bl-3xl"></div>
                            <div className="relative bg-gradient-to-br from-[#001730] to-[#012c5a] w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                                <Home className="w-10 h-10 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-800">
                                Renting Services
                            </h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Find your perfect rental property. Browse through verified listings that match your budget and lifestyle.
                            </p>
                            <Link
                                href="/properties"
                                className="inline-flex items-center gap-2 text-[#001730] font-semibold group-hover:gap-3 transition-all"
                            >
                                <span>Browse rentals</span>
                                <span>→</span>
                            </Link>
                        </motion.div>

                        <motion.div 
                            className="group relative bg-white p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#ef0d50]/30 hover:-translate-y-2"
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                visible: { opacity: 1, y: 0 }
                            }}
                            whileHover={{ y: -8, scale: 1.02 }}
                        >
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#e5bace]/20 to-transparent rounded-bl-3xl"></div>
                            <div className="relative bg-gradient-to-br from-[#07284b] to-[#001730] w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                                <Home className="w-10 h-10 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-800">
                                Property Management
                            </h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Professional property management services to maximize your investment returns and maintain property value.
                            </p>
                            <Link
                                href="/properties"
                                className="inline-flex items-center gap-2 text-[#001730] font-semibold group-hover:gap-3 transition-all"
                            >
                                <span>Learn more</span>
                                <span>→</span>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Featured Properties & Boarding Houses */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 lg:mt-20">
                <motion.div 
                    className="text-center mb-8 sm:mb-10 lg:mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block text-[#001730] font-semibold text-xs sm:text-sm tracking-wider uppercase mb-2">Premium Selection</span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#001730] to-[#07315f] bg-clip-text text-transparent mb-3 sm:mb-4">
                        Featured Listings
                    </h2>
                    <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto mb-4 sm:mb-6 px-4">Discover your perfect property or student accommodation</p>
                </motion.div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-10 lg:mb-12">
                    {/* Left: Properties (2/3 width - Horizontal Carousel) */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-4 sm:mb-5 lg:mb-6">
                            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#001730]">Properties for Rent & Sale</h3>
                            <div className="flex gap-1.5 sm:gap-2">
                                <button
                                    onClick={prevProperty}
                                    className="p-1.5 sm:p-2 rounded-full bg-[#e1f2f7] hover:bg-[#ef0d50] hover:text-white transition"
                                    disabled={featuredProperties.length <= 2}
                                >
                                    <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
                                </button>
                                <button
                                    onClick={nextProperty}
                                    className="p-1.5 sm:p-2 rounded-full bg-[#e1f2f7] hover:bg-[#ef0d50] hover:text-white transition"
                                    disabled={featuredProperties.length <= 2}
                                >
                                    <ChevronRight size={16} className="sm:w-5 sm:h-5" />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 mb-4 sm:mb-5">
                            <AnimatePresence mode="popLayout">
                                {visibleProperties.map((property, idx) => (
                                    <motion.div
                                        key={property.id}
                                        initial={{ opacity: 0, x: 50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -50 }}
                                        transition={{ duration: 0.2 }}
                                        whileHover={{ y: -5 }}
                                        className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all border border-gray-100"
                                    >
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={property.images[0]?.image_url || '/images/placeholder.jpg'}
                                                alt={property.title}
                                                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <div className="absolute top-3 left-3">
                                                <motion.button
                                                    onClick={(e) => toggleFavorite(property.id, e)}
                                                    className={`p-2 rounded-full backdrop-blur-md transition-all ${
                                                        favorites.includes(property.id)
                                                            ? 'bg-[#ef0d50] text-white'
                                                            : 'bg-white text-[#ef0d50] hover:bg-red-50'
                                                    }`}
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                >
                                                    <Heart 
                                                        size={18} 
                                                        fill={favorites.includes(property.id) ? 'currentColor' : 'none'}
                                                    />
                                                </motion.button>
                                            </div>
                                            <div className="absolute top-3 right-3 flex gap-2">
                                                <span className={`${property.type === 'rent' ? 'bg-blue-500' : 'bg-green-500'} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                                                    For {property.type}
                                                </span>
                                                {property.furnished && (
                                                    <span className="bg-white text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
                                                        Furnished
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="p-5">
                                            <h3 className="text-xl font-bold text-[#ef0d50] mb-2">
                                                ZMW {parseFloat(property.price).toLocaleString()}
                                                {property.type === 'rent' && <span className="text-sm text-gray-600">/mo</span>}
                                            </h3>
                                            <Link
                                                href={`/properties/${property.id}`}
                                                onClick={() => trackRecentlyViewed(property.id)}
                                                className="text-base font-semibold text-gray-800 hover:text-[#ef0d50] transition-colors line-clamp-2 mb-3 block"
                                            >
                                                {property.title}
                                            </Link>
                                            
                                            <div className="flex items-center gap-1 text-gray-600 mb-3">
                                                <MapPin size={16} className="text-[#ef0d50] flex-shrink-0" />
                                                <span className="text-sm line-clamp-1">{property.address}</span>
                                            </div>

                                            <div className="flex gap-3 mb-3 pb-3 border-b border-gray-100">
                                                <div className="flex items-center gap-1 bg-[#e1f2f7] px-2 py-1 rounded">
                                                    <Bed size={16} className="text-[#ef0d50]" />
                                                    <span className="text-xs font-medium">{property.bedrooms}</span>
                                                </div>
                                                <div className="flex items-center gap-1 bg-[#e1f2f7] px-2 py-1 rounded">
                                                    <Bath size={16} className="text-[#ef0d50]" />
                                                    <span className="text-xs font-medium">{property.bathrooms}</span>
                                                </div>
                                                <div className="flex items-center gap-1 bg-[#e1f2f7] px-2 py-1 rounded">
                                                    <Home size={16} className="text-white" />
                                                    <span className="text-xs font-medium capitalize">{property.type}</span>
                                                </div>
                                            </div>

                                            <div className="flex justify-between items-center text-xs text-gray-500">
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
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white px-8 py-3 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
                        >
                            <span>View All Properties</span>
                            <ChevronRight size={18} />
                        </Link>
                    </div>

                    {/* Right: Boarding Houses (1/3 width - Vertical Carousel) */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center justify-between mb-4 sm:mb-5 lg:mb-6">
                            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#001730]">Student Boarding</h3>
                            <div className="flex gap-1.5 sm:gap-2">
                                <button
                                    onClick={prevBoarding}
                                    className="p-1.5 sm:p-2 rounded-full bg-[#e1f2f7] hover:bg-[#ef0d50] hover:text-white transition"
                                    disabled={parsedBoardingHouses.length <= 1}
                                >
                                    <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
                                </button>
                                <button
                                    onClick={nextBoarding}
                                    className="p-1.5 sm:p-2 rounded-full bg-[#e1f2f7] hover:bg-[#ef0d50] hover:text-white transition"
                                    disabled={parsedBoardingHouses.length <= 1}
                                >
                                    <ChevronRight size={16} className="sm:w-5 sm:h-5" />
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
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all mb-5"
                                >
                                    <div className="relative overflow-hidden h-48">
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#001730] to-[#07315f]"></div>
                                        <div className="relative p-5 h-full flex flex-col justify-between text-white">
                                            <div className="flex items-start justify-between">
                                                <Building2 size={32} className="text-[#e5bace]" />
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                    visibleBoarding.gender_preference === 'male' ? 'bg-blue-500' :
                                                    visibleBoarding.gender_preference === 'female' ? 'bg-pink-500' :
                                                    'bg-gray-500'
                                                }`}>
                                                    {visibleBoarding.gender_preference === 'any' ? 'Mixed' : visibleBoarding.gender_preference}
                                                </span>
                                            </div>
                                            <div>
                                                <h4 className="text-base font-bold mb-1 line-clamp-1">{visibleBoarding.name}</h4>
                                                <p className="text-xs text-gray-300 mb-2">{visibleBoarding.university.name}</p>
                                                <div className="flex items-baseline gap-1">
                                                    <span className="text-xl font-bold">ZMW {parseFloat(visibleBoarding.price_per_month).toLocaleString()}</span>
                                                    <span className="text-xs">/mo</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <div className="grid grid-cols-2 gap-3 mb-3">
                                            <div className="bg-[#e1f2f7] p-2 rounded-lg text-center">
                                                <div className="text-base font-bold text-[#ef0d50]">{visibleBoarding.rooms_available}</div>
                                                <div className="text-xs text-gray-600">Rooms</div>
                                            </div>
                                            <div className="bg-[#e1f2f7] p-2 rounded-lg text-center">
                                                <div className="text-base font-bold text-[#ef0d50]">{Math.round(visibleBoarding.walking_distance_m / 1000)}km</div>
                                                <div className="text-xs text-gray-600">Distance</div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <div className="flex flex-wrap gap-1">
                                                {visibleBoarding.amenities.slice(0, 3).map((amenity, idx) => (
                                                    <span key={idx} className="text-xs bg-[#e5bace]/30 text-gray-700 px-2 py-1 rounded">
                                                        {amenity.replace('_', ' ')}
                                                    </span>
                                                ))}
                                                {visibleBoarding.amenities.length > 3 && (
                                                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                                        +{visibleBoarding.amenities.length - 3}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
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
                                            className="block w-full text-center bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <Link
                            href="/boarding-houses"
                            className="mt-6 inline-flex items-center gap-2 bg-[#001730] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#07315f] transition-all transform hover:scale-105"
                        >
                            <span>All Boarding Houses</span>
                            <ChevronRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Testimonials Section */}
            <div className="container mx-auto px-4 mt-20 mb-20">
                <motion.div 
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block text-[#001730] font-semibold text-sm tracking-wider uppercase mb-2">Client Reviews</span>
                    <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#001730] to-[#07315f] bg-clip-text text-transparent mb-4">
                        What Our Clients Say
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">Real stories from satisfied property owners and buyers</p>
                </motion.div>

                <motion.div 
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15
                            }
                        }
                    }}
                >
                    <motion.div 
                        className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 hover:-translate-y-2"
                        variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        whileHover={{ y: -10, scale: 1.02 }}
                    >
                        <div className="flex items-center mb-4">
                            <div className="flex gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                        </div>
                        <p className="text-gray-600 mb-6 italic leading-relaxed">
                            "DEGMAK ESTATES helped me find my dream home in just 2 weeks! The process was seamless and the team was incredibly professional."
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] flex items-center justify-center text-white font-bold">
                                JM
                            </div>
                            <div>
                                <div className="font-semibold text-gray-800">John Mwamba</div>
                                <div className="text-sm text-gray-500">Property Buyer</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 hover:-translate-y-2"
                        variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        whileHover={{ y: -10, scale: 1.02 }}
                    >
                        <div className="flex items-center mb-4">
                            <div className="flex gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                        </div>
                        <p className="text-gray-600 mb-6 italic leading-relaxed">
                            "Sold my property at a great price thanks to their expert marketing team. Highly recommend their services!"
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#eb3a70] to-[#e5bace] flex items-center justify-center text-white font-bold">
                                SK
                            </div>
                            <div>
                                <div className="font-semibold text-gray-800">Sarah Kasonde</div>
                                <div className="text-sm text-gray-500">Property Seller</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 hover:-translate-y-2"
                        variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        whileHover={{ y: -10, scale: 1.02 }}
                    >
                        <div className="flex items-center mb-4">
                            <div className="flex gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                        </div>
                        <p className="text-gray-600 mb-6 italic leading-relaxed">
                            "The best real estate platform in Zambia. Professional, reliable, and they truly care about their clients."
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#e5bace] to-[#ef0d50] flex items-center justify-center text-white font-bold">
                                PN
                            </div>
                            <div>
                                <div className="font-semibold text-gray-800">Peter Ngoma</div>
                                <div className="text-sm text-gray-500">Real Estate Investor</div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Why Choose Us Section */}
            <motion.div
                className="mt-16 py-16 bg-cover bg-center relative overflow-hidden"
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
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-20 -left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div 
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        <span className="inline-block text-white/90 font-semibold text-sm tracking-wider uppercase mb-2">Why Choose DEGMAK</span>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Your Success Is Our Priority
                        </h3>
                        <p className="text-white/80 text-lg max-w-2xl mx-auto">
                            We combine expertise, technology, and personalized service to deliver exceptional real estate experiences
                        </p>
                    </motion.div>

                    <motion.div 
                        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15
                                }
                            }
                        }}
                    >
                        <motion.div 
                            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all hover:-translate-y-2"
                            variants={{
                                hidden: { opacity: 0, scale: 0.9 },
                                visible: { opacity: 1, scale: 1 }
                            }}
                            whileHover={{ y: -10, scale: 1.05 }}
                        >
                            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                                <Star className="w-8 h-8 text-white" fill="white" />
                            </div>
                            <h5 className="text-xl font-bold text-white mb-4">
                                Top Rated Platform
                            </h5>
                            <p className="text-white/90 leading-relaxed">
                                Consistently rated as Zambia's #1 real estate platform with thousands of satisfied clients and successful transactions.
                            </p>
                        </motion.div>

                        <motion.div 
                            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all hover:-translate-y-2"
                            variants={{
                                hidden: { opacity: 0, scale: 0.9 },
                                visible: { opacity: 1, scale: 1 }
                            }}
                            whileHover={{ y: -10, scale: 1.05 }}
                        >
                            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                                <Home className="w-8 h-8 text-white" />
                            </div>
                            <h5 className="text-xl font-bold text-white mb-4">
                                Premium Properties
                            </h5>
                            <p className="text-white/90 leading-relaxed">
                                Curated selection of verified properties ensuring quality, authenticity, and the best value for your investment.
                            </p>
                        </motion.div>

                        <motion.div 
                            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all hover:-translate-y-2"
                            variants={{
                                hidden: { opacity: 0, scale: 0.9 },
                                visible: { opacity: 1, scale: 1 }
                            }}
                            whileHover={{ y: -10, scale: 1.05 }}
                        >
                            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                                <Users className="w-8 h-8 text-white" />
                            </div>
                            <h5 className="text-xl font-bold text-white mb-4">
                                Expert Guidance
                            </h5>
                            <p className="text-white/90 leading-relaxed">
                                Our experienced agents provide personalized support throughout your buying, selling, or renting journey.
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
                    className="bg-gradient-to-br from-[#001730] to-[#07315f] rounded-3xl p-12 md:p-16 text-center shadow-2xl relative overflow-hidden"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                >
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    </div>
                    
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Ready to Find Your Perfect Property?
                        </h2>
                        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                            Join thousands of satisfied clients who found their dream homes through DEGMAK ESTATES
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link
                                href="/properties"
                                className="inline-flex items-center gap-2 bg-white text-[#ef0d50] px-8 py-4 rounded-full font-semibold hover:bg-[#e5bace] transition-all shadow-xl transform hover:scale-105"
                            >
                                <span>Browse Properties</span>
                                <span>→</span>
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#ef0d50] transition-all"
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
                <div className="max-w-4xl mx-auto">
                    <motion.div 
                        className="bg-gradient-to-br from-[#e5bace]/20 to-[#4ad7d1]/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/30 shadow-2xl"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="text-center mb-8">
                            <div className="inline-block p-3 bg-[#ef0d50] rounded-2xl mb-4">
                                <Mail className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold text-[#001730] mb-3">
                                Stay Updated with New Listings
                            </h3>
                            <p className="text-gray-600 text-base max-w-2xl mx-auto">
                                Subscribe to our newsletter and be the first to know about new properties, price drops, and exclusive deals
                            </p>
                        </div>

                        <form onSubmit={handleNewsletterSubmit} className="max-w-xl mx-auto">
                            <div className="flex flex-col sm:flex-row gap-3">
                                <div className="flex-1 relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email address"
                                        required
                                        className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]/20 outline-none transition-all"
                                        disabled={newsletterStatus === 'loading'}
                                    />
                                </div>
                                <motion.button
                                    type="submit"
                                    disabled={newsletterStatus === 'loading'}
                                    className={`px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all shadow-lg ${
                                        newsletterStatus === 'loading'
                                            ? 'bg-gray-400 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-[#ef0d50] to-[#ff1744] text-white hover:shadow-xl'
                                    }`}
                                    whileHover={newsletterStatus !== 'loading' ? { scale: 1.05 } : {}}
                                    whileTap={newsletterStatus !== 'loading' ? { scale: 0.95 } : {}}
                                >
                                    {newsletterStatus === 'loading' ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            <span>Subscribing...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5" />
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
                                        className="mt-4 p-4 bg-green-100 border border-green-300 rounded-lg text-green-800 text-center"
                                    >
                                        ✓ Successfully subscribed! Check your email for confirmation.
                                    </motion.div>
                                )}
                                {newsletterStatus === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="mt-4 p-4 bg-red-100 border border-red-300 rounded-lg text-red-800 text-center"
                                    >
                                        ✗ Something went wrong. Please try again.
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
