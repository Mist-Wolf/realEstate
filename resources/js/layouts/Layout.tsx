import { Link, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { LogIn, Menu, User, X } from 'lucide-react';
import { useState } from 'react';
import AuthModal from '../components/AuthModal';

interface LayoutProps {
    children: React.ReactNode;
    auth?: {
        user?: {
            id: number;
            name: string;
            email: string;
            role: 'admin' | 'agent' | 'student';
        };
    };
    user?: {
        id: number;
        name: string;
        email: string;
        role: 'admin' | 'agent' | 'student';
    };
}

export default function Layout({
    children,
    user,
    auth: authProp,
}: LayoutProps) {
    const page = usePage();
    const auth = (authProp ?? page.props.auth) as {
        user?: {
            id: number;
            name: string;
            email: string;
            role: 'admin' | 'agent' | 'student';
        };
    };

    // Use prop user if provided, otherwise use shared auth.user
    const currentUser = user || auth?.user;

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [authModalOpen, setAuthModalOpen] = useState(false);
    const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>(
        'login',
    );

    return (
        <div className="min-h-screen bg-[#e1f2f7]">
            {/* Top Bar */}
            <div className="bg-black py-1 text-white">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-end gap-4 text-sm">
                        {currentUser ? (
                            <>
                                <span className="text-gray-200">
                                    Welcome, {currentUser.name}
                                </span>
                                <div className="group relative">
                                    <button className="flex items-center gap-2 hover:text-gray-200">
                                        <User size={16} />
                                        My Account
                                    </button>
                                    <div className="absolute right-0 z-50 mt-2 hidden w-48 rounded-md bg-white shadow-lg group-hover:block">
                                        <Link
                                            href="/profile"
                                            className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                                        >
                                            Profile
                                        </Link>
                                        {(currentUser.role === 'agent' ||
                                            currentUser.role === 'admin') && (
                                            <Link
                                                href={
                                                    currentUser.role === 'admin'
                                                        ? '/admin/dashboard'
                                                        : '/agent/dashboard'
                                                }
                                                className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                                            >
                                                Dashboard
                                            </Link>
                                        )}
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="block w-full px-4 py-2 text-left text-gray-800 hover:bg-gray-100"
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
                                className="flex items-center gap-1 transition-colors hover:text-gray-200"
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
                    <div className="flex h-16 items-center justify-between">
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
                        <div className="hidden items-center space-x-8 md:flex">
                            <Link
                                href="/"
                                className="hover:text-opacity-80 group relative text-gray-300"
                            >
                                Home
                                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gray-300 transition-all group-hover:w-full"></span>
                            </Link>
                            <Link
                                href="/properties"
                                className="hover:text-opacity-80 group relative text-gray-300"
                            >
                                Properties
                                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gray-300 transition-all group-hover:w-full"></span>
                            </Link>
                            <Link
                                href="/properties/map"
                                className="hover:text-opacity-80 group relative text-gray-300"
                            >
                                Map Search
                                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gray-300 transition-all group-hover:w-full"></span>
                            </Link>
                            <Link
                                href="/boarding-houses"
                                className="hover:text-opacity-80 group relative text-gray-300"
                            >
                                Boarding Houses
                                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gray-300 transition-all group-hover:w-full"></span>
                            </Link>
                            {currentUser && (
                                <Link
                                    href={
                                        currentUser.role === 'agent' ||
                                        currentUser.role === 'admin'
                                            ? '/agent/messages'
                                            : '/conversations'
                                    }
                                    className="hover:text-opacity-80 group relative text-gray-300"
                                >
                                    Messages
                                    <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gray-300 transition-all group-hover:w-full"></span>
                                </Link>
                            )}
                            {currentUser &&
                                (currentUser.role === 'agent' ||
                                    currentUser.role === 'admin') && (
                                    <Link
                                        href={
                                            currentUser.role === 'admin'
                                                ? '/admin/dashboard'
                                                : '/agent/dashboard'
                                        }
                                        className="hover:text-opacity-80 group relative text-gray-300"
                                    >
                                        Dashboard
                                        <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gray-300 transition-all group-hover:w-full"></span>
                                    </Link>
                                )}
                            <Link
                                href="/about"
                                className="hover:text-opacity-80 group relative text-gray-300"
                            >
                                About
                                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gray-300 transition-all group-hover:w-full"></span>
                            </Link>
                            <Link
                                href="/contact"
                                className="hover:text-opacity-80 group relative text-gray-300"
                            >
                                Contact
                                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gray-300 transition-all group-hover:w-full"></span>
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden">
                            <button
                                onClick={() =>
                                    setMobileMenuOpen(!mobileMenuOpen)
                                }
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
                                className="pb-4 md:hidden"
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
                                {currentUser &&
                                    (currentUser.role === 'agent' ||
                                        currentUser.role === 'admin') && (
                                        <Link
                                            href={
                                                currentUser.role === 'admin'
                                                    ? '/admin/dashboard'
                                                    : '/agent/dashboard'
                                            }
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
                        )}
                        \n{' '}
                    </AnimatePresence>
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
            <footer className="mt-12 bg-[#001730] py-8 text-gray-300">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        <div>
                            <h3 className="mb-4 text-xl font-bold">
                                DEGMAK ESTATES
                            </h3>
                            <p className="text-gray-400">
                                Your trusted real estate partner
                            </p>
                        </div>
                        <div>
                            <h3 className="mb-4 text-xl font-bold">
                                Quick Links
                            </h3>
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
                            <h3 className="mb-4 text-xl font-bold">Contact</h3>
                            <p className="text-gray-400">
                                Email: info@degmakestates.com
                            </p>
                            <p className="text-gray-400">
                                Phone: +260 XXX XXX XXX
                            </p>
                        </div>
                    </div>
                    <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
                        <p>&copy; 2025 DEGMAK ESTATES. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
