import { Link, usePage } from '@inertiajs/react';
import { Menu, X, LogIn, UserPlus, User } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AuthModal from '../components/AuthModal';

interface LayoutProps {
    children: React.ReactNode;
    user?: {
        id: number;
        name: string;
        email: string;
        role: 'admin' | 'agent' | 'student';
    };
}

export default function Layout({ children, user }: LayoutProps) {
    const page = usePage();
    const auth = page.props.auth as { user?: { id: number; name: string; email: string; role: 'admin' | 'agent' | 'student' } };
    
    // Use prop user if provided, otherwise use shared auth.user
    const currentUser = user || auth?.user;
    
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [authModalOpen, setAuthModalOpen] = useState(false);
    const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');

    return (
        <div className="min-h-screen bg-[#e1f2f7]">
            {/* Top Bar */}
            <div className="bg-black text-white py-1">
                <div className="container mx-auto px-4">
                    <div className="flex justify-end items-center gap-4 text-sm">
                        {currentUser ? (
                            <>
                                <span className="text-gray-200">
                                    Welcome, {currentUser.name}
                                </span>
                                <div className="relative group">
                                    <button className="hover:text-gray-200 flex items-center gap-2">
                                        <User size={16} />
                                        My Account
                                    </button>
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg hidden group-hover:block z-50">
                                        <Link
                                            href="/profile"
                                            className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                                        >
                                            Profile
                                        </Link>
                                        {(currentUser.role === 'agent' || currentUser.role === 'admin') && (
                                            <Link
                                                href={currentUser.role === 'admin' ? '/admin/dashboard' : '/agent/dashboard'}
                                                className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                                            >
                                                Dashboard
                                            </Link>
                                        )}
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
                                        >
                                            Logout
                                        </Link>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <button
                                onClick={() => {
                                    setAuthModalTab('login');
                                    setAuthModalOpen(true);
                                }}
                                className="hover:text-gray-200 flex items-center gap-1 transition-colors"
                            >
                                <LogIn size={16} />
                                Login
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="bg-[#001730] shadow-md">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <Link href="/" className="flex items-center">
                                <img
                                    src="/images/logo.png"
                                    alt="Logo"
                                    className="h-12 w-auto"
                                />
                                <span className="ml-2 text-xl font-bold text-[#4ad7d1]">
                                    DEGMAK ESTATES
                                </span>
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            <Link
                                href="/"
                                className="text-gray-300 hover:text-opacity-80 relative group"
                            >
                                Home
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all"></span>
                            </Link>
                            <Link
                                href="/properties"
                                className="text-gray-300 hover:text-opacity-80 relative group"
                            >
                                Properties
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all"></span>
                            </Link>
                            <Link
                                href="/properties/map"
                                className="text-gray-300 hover:text-opacity-80 relative group"
                            >
                                Map Search
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all"></span>
                            </Link>
                            <Link
                                href="/boarding-houses"
                                className="text-gray-300 hover:text-opacity-80 relative group"
                            >
                                Boarding Houses
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all"></span>
                            </Link>
                            {currentUser && (
                                <Link
                                    href={
                                        currentUser.role === 'agent' || currentUser.role === 'admin'
                                            ? '/agent/messages'
                                            : '/conversations'
                                    }
                                    className="text-gray-300 hover:text-opacity-80 relative group"
                                >
                                    Messages
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all"></span>
                                </Link>
                            )}
                            {currentUser && (currentUser.role === 'agent' || currentUser.role === 'admin') && (
                                <Link
                                    href={currentUser.role === 'admin' ? '/admin/dashboard' : '/agent/dashboard'}
                                    className="text-gray-300 hover:text-opacity-80 relative group"
                                >
                                    Dashboard
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all"></span>
                                </Link>
                            )}
                            <Link
                                href="/about"
                                className="text-gray-300 hover:text-opacity-80 relative group"
                            >
                                About
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all"></span>
                            </Link>
                            <Link
                                href="/contact"
                                className="text-gray-300 hover:text-opacity-80 relative group"
                            >
                                Contact
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all"></span>
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="text-gray-300"
                            >
                                {mobileMenuOpen ? (
                                    <X size={24} />
                                ) : (
                                    <Menu size={24} />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    <AnimatePresence>
                        {mobileMenuOpen && (
                            <motion.div 
                                className="md:hidden pb-4"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                            <Link
                                href="/"
                                className="block py-2 text-gray-300 hover:bg-[#e5bace]"
                            >
                                Home
                            </Link>
                            <Link
                                href="/properties"
                                className="block py-2 text-gray-300 hover:bg-[#e5bace]"
                            >
                                Properties
                            </Link>
                            <Link
                                href="/properties/map"
                                className="block py-2 text-gray-300 hover:bg-[#e5bace]"
                            >
                                Map Search
                            </Link>
                            <Link
                                href="/boarding-houses"
                                className="block py-2 text-gray-300 hover:bg-[#e5bace]"
                            >
                                Boarding Houses
                            </Link>
                            {currentUser && (
                                <Link
                                    href="/conversations"
                                    className="block py-2 text-gray-300 hover:bg-[#e5bace]"
                                >
                                    Messages
                                </Link>
                            )}
                            {currentUser && (currentUser.role === 'agent' || currentUser.role === 'admin') && (
                                <Link
                                    href={currentUser.role === 'admin' ? '/admin/dashboard' : '/agent/dashboard'}
                                    className="block py-2 text-gray-300 hover:bg-[#e5bace]"
                                >
                                    Dashboard
                                </Link>
                            )}
                            <Link
                                href="/about"
                                className="block py-2 text-gray-300 hover:bg-[#e5bace]"
                            >
                                About
                            </Link>
                            <Link
                                href="/contact"
                                className="block py-2 text-gray-300 hover:bg-[#e5bace]"
                            >
                                Contact
                            </Link>
                        </motion.div>
                        )}\n                    </AnimatePresence>
                </div>
            </nav>

            {/* Main Content */}
            <main>{children}</main>

            {/* Auth Modal */}
            <AuthModal
                isOpen={authModalOpen}
                onClose={() => setAuthModalOpen(false)}
                defaultTab={authModalTab}
            />

            {/* Footer */}
            <footer className="bg-[#001730] text-gray-300 py-8 mt-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4">
                                DEGMAK ESTATES
                            </h3>
                            <p className="text-gray-400">
                                Your trusted real estate partner
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                            <ul className="space-y-2">
                                <li>
                                    <Link
                                        href="/"
                                        className="text-gray-400 hover:text-gray-300"
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/properties"
                                        className="text-gray-400 hover:text-gray-300"
                                    >
                                        Properties
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/about"
                                        className="text-gray-400 hover:text-gray-300"
                                    >
                                        About
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-4">Contact</h3>
                            <p className="text-gray-400">
                                Email: info@degmakestates.com
                            </p>
                            <p className="text-gray-400">Phone: +260 XXX XXX XXX</p>
                        </div>
                    </div>
                    <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                        <p>&copy; 2025 DEGMAK ESTATES. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
