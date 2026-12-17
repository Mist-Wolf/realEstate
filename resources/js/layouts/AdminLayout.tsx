import { Link, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Bell,
    Building,
    ChevronDown,
    ChevronRight,
    Home,
    HomeIcon,
    LayoutDashboard,
    LogOut,
    Menu,
    PlusCircle,
    Settings,
    TrendingUp,
    UserCog,
    Users,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

interface AdminLayoutProps {
    children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    const page = usePage();
    const auth = page.props.auth as {
        user: {
            id: number;
            name: string;
            email: string;
            role: 'admin' | 'agent' | 'student';
        };
    };
    const url = page.url;

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [usersMenuOpen, setUsersMenuOpen] = useState(false);
    const [propertiesMenuOpen, setPropertiesMenuOpen] = useState(false);
    const [boardingHousesMenuOpen, setBoardingHousesMenuOpen] = useState(false);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [url]);

    // Responsive sidebar - close on mobile by default
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setSidebarOpen(false);
            } else {
                setSidebarOpen(true);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const isActive = (path: string) => url.startsWith(path);

    const sidebarVariants = {
        open: { x: 0, opacity: 1 },
        closed: { x: -256, opacity: 0 },
    };

    const menuItemVariants = {
        open: { opacity: 1, y: 0 },
        closed: { opacity: 0, y: -10 },
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Mobile Overlay */}
            <AnimatePresence>
                {sidebarOpen && window.innerWidth < 1024 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                variants={sidebarVariants}
                initial="closed"
                animate={sidebarOpen ? 'open' : 'closed'}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent fixed top-0 left-0 z-50 h-screen w-64 overflow-y-auto border-r border-white/10 bg-gradient-to-b from-[#001730] to-[#002347] shadow-xl"
            >
                {/* Header */}
                <div className="sticky top-0 z-10 border-b border-white/10 bg-[#001730] p-6">
                    <div className="flex items-center justify-between">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="relative flex-1"
                        >
                            <h2 className="mb-1 text-xl font-bold text-white">
                                DEGMAK ESTATES
                            </h2>
                            <p className="flex items-center gap-2 text-xs text-gray-400">
                                <LayoutDashboard size={12} />
                                Admin Panel
                            </p>
                        </motion.div>
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Admin Profile Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mx-3 my-4 rounded-xl border border-white/10 bg-white/5 p-4"
                >
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#0a4d68] to-[#0a4d68] text-lg font-bold text-white">
                                {auth.user.name.charAt(0)}
                            </div>
                            <div className="absolute -right-1 -bottom-1 h-4 w-4 rounded-full border-2 border-[#001730] bg-green-500"></div>
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-white">
                                {auth.user.name}
                            </p>
                            <p className="truncate text-xs text-gray-400">
                                {auth.user.email}
                            </p>
                        </div>
                    </div>
                </motion.div>

                <nav className="space-y-1 px-3 pb-6">
                    {/* Dashboard */}
                    <motion.div
                        variants={menuItemVariants}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Link
                            href="/admin/dashboard"
                            className={`group relative flex items-center gap-3 overflow-hidden rounded-lg px-4 py-3 transition-all duration-200 ${
                                isActive('/admin/dashboard')
                                    ? 'border border-white/20 bg-white/10 text-white'
                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            <Home
                                size={20}
                                className={`relative z-10 transition-colors ${isActive('/admin/dashboard') ? 'text-white' : 'group-hover:text-white'}`}
                            />
                            <span className="relative z-10 flex-1">
                                Dashboard
                            </span>
                            {isActive('/admin/dashboard') && (
                                <motion.div
                                    layoutId="activeIndicator"
                                    className="absolute top-0 bottom-0 left-0 w-1 rounded-r-full bg-white"
                                />
                            )}
                            <ChevronRight
                                size={16}
                                className={`ml-auto transition-opacity ${isActive('/admin/dashboard') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                            />
                        </Link>
                    </motion.div>

                    {/* Users Management Section */}
                    <div className="mt-4">
                        <button
                            onClick={() => setUsersMenuOpen(!usersMenuOpen)}
                            className="group flex w-full items-center justify-between px-4 py-2 text-xs tracking-wider text-gray-400 uppercase transition-colors hover:text-white"
                        >
                            <span className="flex items-center gap-2">
                                <Users size={12} />
                                Users Management
                            </span>
                            <ChevronDown
                                size={14}
                                className={`transition-transform duration-200 ${usersMenuOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        <AnimatePresence>
                            {usersMenuOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="mt-1 space-y-1 overflow-hidden"
                                >
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Link
                                            href="/admin/users"
                                            className={`group relative flex items-center gap-3 overflow-hidden rounded-lg px-4 py-3 transition-all duration-200 ${
                                                isActive('/admin/users')
                                                    ? 'border border-white/20 bg-white/10 text-white'
                                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                            }`}
                                        >
                                            <UserCog
                                                size={18}
                                                className={`relative z-10 transition-colors ${isActive('/admin/users') ? 'text-white' : 'group-hover:text-white'}`}
                                            />
                                            <span className="relative z-10 flex-1 text-sm">
                                                All Users
                                            </span>
                                            {isActive('/admin/users') && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute top-0 bottom-0 left-0 w-1 rounded-r-full bg-white"
                                                />
                                            )}
                                            <ChevronRight
                                                size={14}
                                                className={`ml-auto transition-opacity ${isActive('/admin/users') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                                            />
                                        </Link>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Link
                                            href="/admin/agents"
                                            className={`group relative flex items-center gap-3 overflow-hidden rounded-lg px-4 py-3 transition-all duration-200 ${
                                                isActive('/admin/agents')
                                                    ? 'border border-white/20 bg-white/10 text-white'
                                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                            }`}
                                        >
                                            <TrendingUp
                                                size={18}
                                                className={`relative z-10 transition-colors ${isActive('/admin/agents') ? 'text-white' : 'group-hover:text-white'}`}
                                            />
                                            <span className="relative z-10 flex-1 text-sm">
                                                Agents
                                            </span>
                                            {isActive('/admin/agents') && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute top-0 bottom-0 left-0 w-1 rounded-r-full bg-white"
                                                />
                                            )}
                                            <ChevronRight
                                                size={14}
                                                className={`ml-auto transition-opacity ${isActive('/admin/agents') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                                            />
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Properties Section */}
                    <div className="mt-4">
                        <button
                            onClick={() =>
                                setPropertiesMenuOpen(!propertiesMenuOpen)
                            }
                            className="group flex w-full items-center justify-between px-4 py-2 text-xs tracking-wider text-gray-400 uppercase transition-colors hover:text-white"
                        >
                            <span className="flex items-center gap-2">
                                <Building size={12} />
                                Properties
                            </span>
                            <ChevronDown
                                size={14}
                                className={`transition-transform duration-200 ${propertiesMenuOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        <AnimatePresence>
                            {propertiesMenuOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="mt-1 space-y-1 overflow-hidden"
                                >
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Link
                                            href="/admin/properties"
                                            className={`group relative flex items-center gap-3 overflow-hidden rounded-lg px-4 py-3 transition-all duration-200 ${
                                                isActive('/admin/properties') &&
                                                !url.includes('/add')
                                                    ? 'border border-white/20 bg-white/10 text-white'
                                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                            }`}
                                        >
                                            <Building
                                                size={18}
                                                className={`relative z-10 transition-colors ${isActive('/admin/properties') && !url.includes('/add') ? 'text-white' : 'group-hover:text-white'}`}
                                            />
                                            <span className="relative z-10 flex-1 text-sm">
                                                All Properties
                                            </span>
                                            {isActive('/admin/properties') &&
                                                !url.includes('/add') && (
                                                    <motion.div
                                                        layoutId="activeIndicator"
                                                        className="absolute top-0 bottom-0 left-0 w-1 rounded-r-full bg-white"
                                                    />
                                                )}
                                            <ChevronRight
                                                size={14}
                                                className={`ml-auto transition-opacity ${isActive('/admin/properties') && !url.includes('/add') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                                            />
                                        </Link>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Link
                                            href="/admin/properties/create"
                                            className={`group relative flex items-center gap-3 overflow-hidden rounded-lg px-4 py-3 transition-all duration-200 ${
                                                url.includes(
                                                    '/admin/properties/create',
                                                )
                                                    ? 'border border-white/20 bg-white/10 text-white'
                                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                            }`}
                                        >
                                            <PlusCircle
                                                size={18}
                                                className={`relative z-10 transition-colors ${url.includes('/admin/properties/create') ? 'text-white' : 'group-hover:text-white'}`}
                                            />
                                            <span className="relative z-10 flex-1 text-sm">
                                                Create Property
                                            </span>
                                            {url.includes(
                                                '/admin/properties/create',
                                            ) && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute top-0 bottom-0 left-0 w-1 rounded-r-full bg-white"
                                                />
                                            )}
                                            <ChevronRight
                                                size={14}
                                                className={`ml-auto transition-opacity ${url.includes('/admin/properties/create') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                                            />
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Universities Section */}
                    <div className="mt-4">
                        <motion.div
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Link
                                href="/admin/universities"
                                className={`group relative flex items-center gap-3 overflow-hidden rounded-lg px-4 py-3 transition-all duration-200 ${
                                    url === '/admin/universities'
                                        ? 'border border-white/20 bg-white/10 text-white'
                                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                <Building
                                    size={18}
                                    className={`relative z-10 transition-colors ${url === '/admin/universities' ? 'text-white' : 'group-hover:text-white'}`}
                                />
                                <span className="relative z-10 flex-1">
                                    Universities
                                </span>
                                {url === '/admin/universities' && (
                                    <motion.div
                                        layoutId="activeIndicator"
                                        className="absolute top-0 bottom-0 left-0 w-1 rounded-r-full bg-white"
                                    />
                                )}
                                <ChevronRight
                                    size={14}
                                    className={`ml-auto transition-opacity ${url === '/admin/universities' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                                />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Boarding Houses Section */}
                    <div className="mt-4">
                        <button
                            onClick={() =>
                                setBoardingHousesMenuOpen(
                                    !boardingHousesMenuOpen,
                                )
                            }
                            className="group flex w-full items-center justify-between px-4 py-2 text-xs tracking-wider text-gray-400 uppercase transition-colors hover:text-white"
                        >
                            <span className="flex items-center gap-2">
                                <HomeIcon size={12} />
                                Boarding Houses
                            </span>
                            <ChevronDown
                                size={14}
                                className={`transition-transform duration-200 ${boardingHousesMenuOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        <AnimatePresence>
                            {boardingHousesMenuOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="mt-1 space-y-1 overflow-hidden"
                                >
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Link
                                            href="/admin/boarding-houses"
                                            className={`group relative flex items-center gap-3 overflow-hidden rounded-lg px-4 py-3 transition-all duration-200 ${
                                                url === '/admin/boarding-houses'
                                                    ? 'border border-white/20 bg-white/10 text-white'
                                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                            }`}
                                        >
                                            <HomeIcon
                                                size={18}
                                                className={`relative z-10 transition-colors ${url === '/admin/boarding-houses' ? 'text-white' : 'group-hover:text-white'}`}
                                            />
                                            <span className="relative z-10 flex-1 text-sm">
                                                All Boarding Houses
                                            </span>
                                            {url ===
                                                '/admin/boarding-houses' && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute top-0 bottom-0 left-0 w-1 rounded-r-full bg-white"
                                                />
                                            )}
                                            <ChevronRight
                                                size={14}
                                                className={`ml-auto transition-opacity ${url === '/admin/boarding-houses' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                                            />
                                        </Link>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Link
                                            href="/admin/boarding-houses/create"
                                            className={`group relative flex items-center gap-3 overflow-hidden rounded-lg px-4 py-3 transition-all duration-200 ${
                                                url.includes(
                                                    '/admin/boarding-houses/create',
                                                )
                                                    ? 'border border-white/20 bg-white/10 text-white'
                                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                            }`}
                                        >
                                            <PlusCircle
                                                size={18}
                                                className={`relative z-10 transition-colors ${url.includes('/admin/boarding-houses/create') ? 'text-white' : 'group-hover:text-white'}`}
                                            />
                                            <span className="relative z-10 flex-1 text-sm">
                                                Create Boarding House
                                            </span>
                                            {url.includes(
                                                '/admin/boarding-houses/create',
                                            ) && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute top-0 bottom-0 left-0 w-1 rounded-r-full bg-white"
                                                />
                                            )}
                                            <ChevronRight
                                                size={14}
                                                className={`ml-auto transition-opacity ${url.includes('/admin/boarding-houses/create') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                                            />
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Logout */}
                    <motion.div
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className="mt-8"
                    >
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="group flex w-full items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-left text-red-600 transition-all duration-200 hover:bg-red-500 hover:text-white"
                        >
                            <LogOut
                                size={20}
                                className="transition-transform group-hover:rotate-12"
                            />
                            <span>Logout</span>
                        </Link>
                    </motion.div>
                </nav>
            </motion.aside>

            {/* Main Content */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className={`transition-all duration-300 ${
                    sidebarOpen ? 'lg:ml-64' : 'ml-0'
                }`}
            >
                {/* Top Navbar */}
                <nav className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#001730] to-[#002347] px-4 py-4 shadow-lg lg:px-6">
                    <div className="flex items-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 hover:text-gray-200"
                        >
                            <Menu size={24} />
                        </motion.button>

                        {/* Breadcrumb / Page Title - Hidden on mobile */}
                        <div className="hidden md:block">
                            <h2 className="text-lg font-semibold text-white">
                                {url.includes('/dashboard') && 'Dashboard'}
                                {url.includes('/users') &&
                                    !url.includes('/agents') &&
                                    'Users Management'}
                                {url.includes('/agents') && 'Agents'}
                                {url.includes('/properties') &&
                                    !url.includes('/add') &&
                                    'Properties'}
                                {url.includes('/properties/add') &&
                                    'Add Property'}
                            </h2>
                            <p className="text-xs text-white/70">
                                {new Date().toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 lg:gap-4">
                        {/* Notifications */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="relative rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                        >
                            <Bell size={20} />
                            <span className="absolute top-1 right-1 h-2 w-2 animate-pulse rounded-full bg-[#0a4d68]"></span>
                        </motion.button>

                        {/* Settings */}
                        <motion.button
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            whileTap={{ scale: 0.95 }}
                            className="hidden rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white sm:block"
                        >
                            <Settings size={20} />
                        </motion.button>

                        {/* Admin Profile Badge */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 lg:gap-3 lg:px-6"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-[#0a4d68]">
                                {auth.user.name.charAt(0)}
                            </div>
                            <span className="hidden text-sm font-medium text-white sm:inline">
                                {auth.user.name}
                            </span>
                        </motion.div>
                    </div>
                </nav>

                {/* Content */}
                <main className="p-4 lg:p-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {children}
                    </motion.div>
                </main>
            </motion.div>
        </div>
    );
}
