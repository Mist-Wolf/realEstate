import { Link, usePage } from '@inertiajs/react';
import { Menu, Home, Users, Building, LogOut, ChevronRight, LayoutDashboard, UserCog, TrendingUp, ChevronDown, X, Bell, Settings, HomeIcon, PlusCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AdminLayoutProps {
    children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    const page = usePage();
    const auth = page.props.auth as { user: { id: number; name: string; email: string; role: 'admin' | 'agent' | 'student' } };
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
        closed: { x: -256, opacity: 0 }
    };

    const menuItemVariants = {
        open: { opacity: 1, y: 0 },
        closed: { opacity: 0, y: -10 }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#001730] via-[#002347] to-[#001730]">
            {/* Mobile Overlay */}
            <AnimatePresence>
                {sidebarOpen && window.innerWidth < 1024 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                variants={sidebarVariants}
                initial="closed"
                animate={sidebarOpen ? "open" : "closed"}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="fixed top-0 left-0 h-screen w-64 bg-gradient-to-b from-[#001730] to-[#000a1a] text-white border-r border-[#ef0d50]/20 backdrop-blur-lg z-50 shadow-2xl overflow-y-auto scrollbar-thin scrollbar-thumb-[#ef0d50]/30 scrollbar-track-transparent"
            >
                {/* Header */}
                <div className="p-6 border-b border-[#ef0d50]/20 sticky top-0 bg-[#001730]/90 backdrop-blur-xl z-10">
                    <div className="flex items-center justify-between">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="relative flex-1"
                        >
                            <h2 className="text-xl font-bold mb-1 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] bg-clip-text text-transparent">DEGMAK ESTATES</h2>
                            <p className="text-xs text-gray-400 flex items-center gap-2">
                                <LayoutDashboard size={12} />
                                Admin Panel
                            </p>
                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#ef0d50]/10 rounded-full blur-2xl"></div>
                        </motion.div>
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="lg:hidden p-2 hover:bg-white/5 rounded-lg transition-colors"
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
                    className="mx-3 my-4 p-4 bg-gradient-to-br from-[#ef0d50]/10 to-[#eb3a70]/5 rounded-xl border border-[#ef0d50]/20"
                >
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] flex items-center justify-center text-white font-bold text-lg">
                                {auth.user.name.charAt(0)}
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-[#001730] rounded-full"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-white truncate">{auth.user.name}</p>
                            <p className="text-xs text-gray-400 truncate">{auth.user.email}</p>
                        </div>
                    </div>
                </motion.div>

                <nav className="px-3 pb-6 space-y-1">
                    {/* Dashboard */}
                    <motion.div
                        variants={menuItemVariants}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Link
                            href="/admin/dashboard"
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                                isActive('/admin/dashboard')
                                    ? 'bg-gradient-to-r from-[#ef0d50]/30 to-[#eb3a70]/20 border border-[#ef0d50]/50'
                                    : 'hover:bg-gradient-to-r hover:from-[#ef0d50]/20 hover:to-[#eb3a70]/10'
                            }`}
                        >
                            <Home size={20} className={`relative z-10 transition-colors ${isActive('/admin/dashboard') ? 'text-[#ef0d50]' : 'group-hover:text-[#ef0d50]'}`} />
                            <span className="relative z-10 flex-1">Dashboard</span>
                            {isActive('/admin/dashboard') && (
                                <motion.div
                                    layoutId="activeIndicator"
                                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ef0d50] to-[#eb3a70] rounded-r-full"
                                />
                            )}
                            <ChevronRight size={16} className={`ml-auto transition-opacity ${isActive('/admin/dashboard') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                        </Link>
                    </motion.div>

                    {/* Users Management Section */}
                    <div className="mt-4">
                        <button
                            onClick={() => setUsersMenuOpen(!usersMenuOpen)}
                            className="w-full px-4 py-2 text-xs text-gray-400 uppercase tracking-wider flex items-center justify-between hover:text-gray-300 transition-colors group"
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
                                    className="overflow-hidden space-y-1 mt-1"
                                >
                                    <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                                        <Link
                                            href="/admin/users"
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                                                isActive('/admin/users')
                                                    ? 'bg-gradient-to-r from-[#ef0d50]/30 to-[#eb3a70]/20 border border-[#ef0d50]/50'
                                                    : 'hover:bg-gradient-to-r hover:from-[#ef0d50]/20 hover:to-[#eb3a70]/10'
                                            }`}
                                        >
                                            <UserCog size={18} className={`relative z-10 transition-colors ${isActive('/admin/users') ? 'text-[#ef0d50]' : 'group-hover:text-[#ef0d50]'}`} />
                                            <span className="relative z-10 flex-1 text-sm">All Users</span>
                                            {isActive('/admin/users') && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ef0d50] to-[#eb3a70] rounded-r-full"
                                                />
                                            )}
                                            <ChevronRight size={14} className={`ml-auto transition-opacity ${isActive('/admin/users') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                                        </Link>
                                    </motion.div>
                                    <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                                        <Link
                                            href="/admin/agents"
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                                                isActive('/admin/agents')
                                                    ? 'bg-gradient-to-r from-[#ef0d50]/30 to-[#eb3a70]/20 border border-[#ef0d50]/50'
                                                    : 'hover:bg-gradient-to-r hover:from-[#ef0d50]/20 hover:to-[#eb3a70]/10'
                                            }`}
                                        >
                                            <TrendingUp size={18} className={`relative z-10 transition-colors ${isActive('/admin/agents') ? 'text-[#ef0d50]' : 'group-hover:text-[#ef0d50]'}`} />
                                            <span className="relative z-10 flex-1 text-sm">Agents</span>
                                            {isActive('/admin/agents') && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ef0d50] to-[#eb3a70] rounded-r-full"
                                                />
                                            )}
                                            <ChevronRight size={14} className={`ml-auto transition-opacity ${isActive('/admin/agents') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Properties Section */}
                    <div className="mt-4">
                        <button
                            onClick={() => setPropertiesMenuOpen(!propertiesMenuOpen)}
                            className="w-full px-4 py-2 text-xs text-gray-400 uppercase tracking-wider flex items-center justify-between hover:text-gray-300 transition-colors group"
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
                                    className="overflow-hidden space-y-1 mt-1"
                                >
                                    <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                                        <Link
                                            href="/admin/properties"
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                                                isActive('/admin/properties') && !url.includes('/add')
                                                    ? 'bg-gradient-to-r from-[#ef0d50]/30 to-[#eb3a70]/20 border border-[#ef0d50]/50'
                                                    : 'hover:bg-gradient-to-r hover:from-[#ef0d50]/20 hover:to-[#eb3a70]/10'
                                            }`}
                                        >
                                            <Building size={18} className={`relative z-10 transition-colors ${isActive('/admin/properties') && !url.includes('/add') ? 'text-[#ef0d50]' : 'group-hover:text-[#ef0d50]'}`} />
                                            <span className="relative z-10 flex-1 text-sm">All Properties</span>
                                            {isActive('/admin/properties') && !url.includes('/add') && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ef0d50] to-[#eb3a70] rounded-r-full"
                                                />
                                            )}
                                            <ChevronRight size={14} className={`ml-auto transition-opacity ${isActive('/admin/properties') && !url.includes('/add') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                                        </Link>
                                    </motion.div>
                                    <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                                        <Link
                                            href="/admin/properties/create"
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                                                url.includes('/admin/properties/create')
                                                    ? 'bg-gradient-to-r from-[#ef0d50]/30 to-[#eb3a70]/20 border border-[#ef0d50]/50'
                                                    : 'hover:bg-gradient-to-r hover:from-[#ef0d50]/20 hover:to-[#eb3a70]/10'
                                            }`}
                                        >
                                            <PlusCircle size={18} className={`relative z-10 transition-colors ${url.includes('/admin/properties/create') ? 'text-[#ef0d50]' : 'group-hover:text-[#ef0d50]'}`} />
                                            <span className="relative z-10 flex-1 text-sm">Create Property</span>
                                            {url.includes('/admin/properties/create') && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ef0d50] to-[#eb3a70] rounded-r-full"
                                                />
                                            )}
                                            <ChevronRight size={14} className={`ml-auto transition-opacity ${url.includes('/admin/properties/create') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Universities Section */}
                    <div className="mt-4">
                        <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                            <Link
                                href="/admin/universities"
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                                    url === '/admin/universities'
                                        ? 'bg-gradient-to-r from-[#ef0d50]/30 to-[#eb3a70]/20 border border-[#ef0d50]/50'
                                        : 'hover:bg-gradient-to-r hover:from-[#ef0d50]/20 hover:to-[#eb3a70]/10'
                                }`}
                            >
                                <Building size={18} className={`relative z-10 transition-colors ${url === '/admin/universities' ? 'text-[#ef0d50]' : 'group-hover:text-[#ef0d50]'}`} />
                                <span className="relative z-10 flex-1">Universities</span>
                                {url === '/admin/universities' && (
                                    <motion.div
                                        layoutId="activeIndicator"
                                        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ef0d50] to-[#eb3a70] rounded-r-full"
                                    />
                                )}
                                <ChevronRight size={14} className={`ml-auto transition-opacity ${url === '/admin/universities' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Boarding Houses Section */}
                    <div className="mt-4">
                        <button
                            onClick={() => setBoardingHousesMenuOpen(!boardingHousesMenuOpen)}
                            className="w-full px-4 py-2 text-xs text-gray-400 uppercase tracking-wider flex items-center justify-between hover:text-gray-300 transition-colors group"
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
                                    className="overflow-hidden space-y-1 mt-1"
                                >
                                    <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                                        <Link
                                            href="/admin/boarding-houses"
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                                                url === '/admin/boarding-houses'
                                                    ? 'bg-gradient-to-r from-[#ef0d50]/30 to-[#eb3a70]/20 border border-[#ef0d50]/50'
                                                    : 'hover:bg-gradient-to-r hover:from-[#ef0d50]/20 hover:to-[#eb3a70]/10'
                                            }`}
                                        >
                                            <HomeIcon size={18} className={`relative z-10 transition-colors ${url === '/admin/boarding-houses' ? 'text-[#ef0d50]' : 'group-hover:text-[#ef0d50]'}`} />
                                            <span className="relative z-10 flex-1 text-sm">All Boarding Houses</span>
                                            {url === '/admin/boarding-houses' && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ef0d50] to-[#eb3a70] rounded-r-full"
                                                />
                                            )}
                                            <ChevronRight size={14} className={`ml-auto transition-opacity ${url === '/admin/boarding-houses' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                                        </Link>
                                    </motion.div>
                                    <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                                        <Link
                                            href="/admin/boarding-houses/create"
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                                                url.includes('/admin/boarding-houses/create')
                                                    ? 'bg-gradient-to-r from-[#ef0d50]/30 to-[#eb3a70]/20 border border-[#ef0d50]/50'
                                                    : 'hover:bg-gradient-to-r hover:from-[#ef0d50]/20 hover:to-[#eb3a70]/10'
                                            }`}
                                        >
                                            <PlusCircle size={18} className={`relative z-10 transition-colors ${url.includes('/admin/boarding-houses/create') ? 'text-[#ef0d50]' : 'group-hover:text-[#ef0d50]'}`} />
                                            <span className="relative z-10 flex-1 text-sm">Create Boarding House</span>
                                            {url.includes('/admin/boarding-houses/create') && (
                                                <motion.div
                                                    layoutId="activeIndicator"
                                                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ef0d50] to-[#eb3a70] rounded-r-full"
                                                />
                                            )}
                                            <ChevronRight size={14} className={`ml-auto transition-opacity ${url.includes('/admin/boarding-houses/create') ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Logout */}
                    <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }} className="mt-8">
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-red-600/20 to-red-500/10 hover:from-red-600 hover:to-red-500 transition-all duration-200 w-full text-left group border border-red-500/30"
                        >
                            <LogOut size={20} className="group-hover:rotate-12 transition-transform" />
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
                <nav className="bg-[#001730]/80 backdrop-blur-xl shadow-xl px-4 lg:px-6 py-4 flex justify-between items-center border-b border-[#ef0d50]/20 sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="text-white hover:text-[#ef0d50] transition-colors p-2 rounded-lg hover:bg-white/5"
                        >
                            <Menu size={24} />
                        </motion.button>

                        {/* Breadcrumb / Page Title - Hidden on mobile */}
                        <div className="hidden md:block">
                            <h2 className="text-lg font-semibold text-white">
                                {url.includes('/dashboard') && 'Dashboard'}
                                {url.includes('/users') && !url.includes('/agents') && 'Users Management'}
                                {url.includes('/agents') && 'Agents'}
                                {url.includes('/properties') && !url.includes('/add') && 'Properties'}
                                {url.includes('/properties/add') && 'Add Property'}
                            </h2>
                            <p className="text-xs text-gray-400">
                                {new Date().toLocaleDateString('en-US', { 
                                    weekday: 'long', 
                                    year: 'numeric', 
                                    month: 'long', 
                                    day: 'numeric' 
                                })}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 lg:gap-4">
                        {/* Notifications */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="relative p-2 text-gray-300 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                        >
                            <Bell size={20} />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-[#ef0d50] rounded-full animate-pulse"></span>
                        </motion.button>

                        {/* Settings */}
                        <motion.button
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            whileTap={{ scale: 0.95 }}
                            className="hidden sm:block p-2 text-gray-300 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                        >
                            <Settings size={20} />
                        </motion.button>

                        {/* Admin Profile Badge */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 lg:gap-3 bg-gradient-to-r from-[#ef0d50]/10 to-[#eb3a70]/10 px-3 lg:px-6 py-2 rounded-full border border-[#ef0d50]/30"
                        >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] flex items-center justify-center text-white font-bold text-sm">
                                {auth.user.name.charAt(0)}
                            </div>
                            <span className="hidden sm:inline text-white font-medium text-sm">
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
