import { router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Eye,
    EyeOff,
    Lock,
    LogIn,
    Mail,
    User,
    UserPlus,
    X,
} from 'lucide-react';
import { useState } from 'react';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultTab?: 'login' | 'register';
}

export default function AuthModal({
    isOpen,
    onClose,
    defaultTab = 'login',
}: AuthModalProps) {
    const [activeTab, setActiveTab] = useState<'login' | 'register'>(
        defaultTab,
    );
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Login form state
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [loginErrors, setLoginErrors] = useState<any>({});
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    // Register form state
    const [registerName, setRegisterName] = useState('');
    const [registerEmail, setRegisterEmail] = useState('');
    const [registerPassword, setRegisterPassword] = useState('');
    const [registerPasswordConfirmation, setRegisterPasswordConfirmation] =
        useState('');
    const [registerRole, setRegisterRole] = useState('student');
    const [registerErrors, setRegisterErrors] = useState<any>({});
    const [isRegistering, setIsRegistering] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoggingIn(true);
        setLoginErrors({});

        router.post(
            '/login',
            {
                email: loginEmail,
                password: loginPassword,
            },
            {
                onError: (errors) => {
                    setLoginErrors(errors);
                    setIsLoggingIn(false);
                },
                onSuccess: () => {
                    onClose();
                    setLoginEmail('');
                    setLoginPassword('');
                    setIsLoggingIn(false);
                },
            },
        );
    };

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        setIsRegistering(true);
        setRegisterErrors({});

        router.post(
            '/register',
            {
                name: registerName,
                email: registerEmail,
                password: registerPassword,
                password_confirmation: registerPasswordConfirmation,
                role: registerRole,
            },
            {
                onError: (errors) => {
                    setRegisterErrors(errors);
                    setIsRegistering(false);
                },
                onSuccess: () => {
                    onClose();
                    setRegisterName('');
                    setRegisterEmail('');
                    setRegisterPassword('');
                    setRegisterPasswordConfirmation('');
                    setRegisterRole('student');
                    setIsRegistering(false);
                },
            },
        );
    };

    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    };

    const modalVariants = {
        hidden: {
            opacity: 0,
            scale: 0.8,
            y: -50,
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: 'spring' as const,
                damping: 25,
                stiffness: 300,
            },
        },
        exit: {
            opacity: 0,
            scale: 0.8,
            y: -50,
            transition: {
                duration: 0.2,
            },
        },
    };

    const tabContentVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.3,
            },
        },
        exit: {
            opacity: 0,
            x: 20,
            transition: {
                duration: 0.2,
            },
        },
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        variants={backdropVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        onClick={onClose}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    >
                        {/* Modal */}
                        <motion.div
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 z-10 rounded-full p-2 transition-colors hover:bg-gray-100"
                            >
                                <X size={24} className="text-gray-600" />
                            </button>

                            {/* Header with Gradient */}
                            <div className="bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] p-8 text-white">
                                <motion.h2
                                    initial={{ y: -20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    className="mb-2 text-3xl font-bold"
                                >
                                    Welcome Back!
                                </motion.h2>
                                <motion.p
                                    initial={{ y: -10, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-gray-200"
                                >
                                    {activeTab === 'login'
                                        ? 'Sign in to access your account'
                                        : 'Create an account to get started'}
                                </motion.p>
                            </div>

                            {/* Tab Buttons */}
                            <div className="flex border-b border-gray-200 bg-gray-50">
                                <button
                                    onClick={() => setActiveTab('login')}
                                    className={`relative flex-1 py-4 text-center font-semibold transition-all ${
                                        activeTab === 'login'
                                            ? 'text-[#ef0d50]'
                                            : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                >
                                    <span className="flex items-center justify-center gap-2">
                                        <LogIn size={20} />
                                        Sign In
                                    </span>
                                    {activeTab === 'login' && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute right-0 bottom-0 left-0 h-1 bg-[#ef0d50]"
                                            transition={{
                                                type: 'spring',
                                                damping: 30,
                                                stiffness: 300,
                                            }}
                                        />
                                    )}
                                </button>
                                <button
                                    onClick={() => setActiveTab('register')}
                                    className={`relative flex-1 py-4 text-center font-semibold transition-all ${
                                        activeTab === 'register'
                                            ? 'text-[#ef0d50]'
                                            : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                >
                                    <span className="flex items-center justify-center gap-2">
                                        <UserPlus size={20} />
                                        Sign Up
                                    </span>
                                    {activeTab === 'register' && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute right-0 bottom-0 left-0 h-1 bg-[#ef0d50]"
                                            transition={{
                                                type: 'spring',
                                                damping: 30,
                                                stiffness: 300,
                                            }}
                                        />
                                    )}
                                </button>
                            </div>

                            {/* Form Content */}
                            <div className="p-8">
                                <AnimatePresence mode="wait">
                                    {activeTab === 'login' ? (
                                        <motion.form
                                            key="login"
                                            variants={tabContentVariants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="exit"
                                            onSubmit={handleLogin}
                                            className="space-y-5"
                                        >
                                            {/* Email Field */}
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Email Address
                                                </label>
                                                <div className="relative">
                                                    <Mail
                                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                                        size={20}
                                                    />
                                                    <input
                                                        type="email"
                                                        value={loginEmail}
                                                        onChange={(e) =>
                                                            setLoginEmail(
                                                                e.target.value,
                                                            )
                                                        }
                                                        className="w-full rounded-xl border-2 border-gray-200 py-3 pr-4 pl-11 text-gray-900 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                        placeholder="your@email.com"
                                                        required
                                                    />
                                                </div>
                                                {loginErrors.email && (
                                                    <p className="mt-1 text-sm text-red-600">
                                                        {loginErrors.email}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Password Field */}
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Password
                                                </label>
                                                <div className="relative">
                                                    <Lock
                                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                                        size={20}
                                                    />
                                                    <input
                                                        type={
                                                            showPassword
                                                                ? 'text'
                                                                : 'password'
                                                        }
                                                        value={loginPassword}
                                                        onChange={(e) =>
                                                            setLoginPassword(
                                                                e.target.value,
                                                            )
                                                        }
                                                        className="w-full rounded-xl border-2 border-gray-200 py-3 pr-12 pl-11 text-gray-900 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                        placeholder="••••••••"
                                                        required
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setShowPassword(
                                                                !showPassword,
                                                            )
                                                        }
                                                        className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                                    >
                                                        {showPassword ? (
                                                            <EyeOff size={20} />
                                                        ) : (
                                                            <Eye size={20} />
                                                        )}
                                                    </button>
                                                </div>
                                                {loginErrors.password && (
                                                    <p className="mt-1 text-sm text-red-600">
                                                        {loginErrors.password}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Submit Button */}
                                            <button
                                                type="submit"
                                                disabled={isLoggingIn}
                                                className="w-full rounded-xl bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] py-3.5 font-bold text-white transition-all hover:scale-105 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                                            >
                                                {isLoggingIn ? (
                                                    <span className="flex items-center justify-center gap-2">
                                                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                                        Signing in...
                                                    </span>
                                                ) : (
                                                    'Sign In'
                                                )}
                                            </button>
                                        </motion.form>
                                    ) : (
                                        <motion.form
                                            key="register"
                                            variants={tabContentVariants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="exit"
                                            onSubmit={handleRegister}
                                            className="space-y-5"
                                        >
                                            {/* Name Field */}
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Full Name
                                                </label>
                                                <div className="relative">
                                                    <User
                                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                                        size={20}
                                                    />
                                                    <input
                                                        type="text"
                                                        value={registerName}
                                                        onChange={(e) =>
                                                            setRegisterName(
                                                                e.target.value,
                                                            )
                                                        }
                                                        className="w-full rounded-xl border-2 border-gray-200 py-3 pr-4 pl-11 text-gray-900 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                        placeholder="John Doe"
                                                        required
                                                    />
                                                </div>
                                                {registerErrors.name && (
                                                    <p className="mt-1 text-sm text-red-600">
                                                        {registerErrors.name}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Email Field */}
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Email Address
                                                </label>
                                                <div className="relative">
                                                    <Mail
                                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                                        size={20}
                                                    />
                                                    <input
                                                        type="email"
                                                        value={registerEmail}
                                                        onChange={(e) =>
                                                            setRegisterEmail(
                                                                e.target.value,
                                                            )
                                                        }
                                                        className="w-full rounded-xl border-2 border-gray-200 py-3 pr-4 pl-11 text-gray-900 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                        placeholder="your@email.com"
                                                        required
                                                    />
                                                </div>
                                                {registerErrors.email && (
                                                    <p className="mt-1 text-sm text-red-600">
                                                        {registerErrors.email}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Password Field */}
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Password
                                                </label>
                                                <div className="relative">
                                                    <Lock
                                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                                        size={20}
                                                    />
                                                    <input
                                                        type={
                                                            showPassword
                                                                ? 'text'
                                                                : 'password'
                                                        }
                                                        value={registerPassword}
                                                        onChange={(e) =>
                                                            setRegisterPassword(
                                                                e.target.value,
                                                            )
                                                        }
                                                        className="w-full rounded-xl border-2 border-gray-200 py-3 pr-12 pl-11 text-gray-900 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                        placeholder="••••••••"
                                                        required
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setShowPassword(
                                                                !showPassword,
                                                            )
                                                        }
                                                        className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                                    >
                                                        {showPassword ? (
                                                            <EyeOff size={20} />
                                                        ) : (
                                                            <Eye size={20} />
                                                        )}
                                                    </button>
                                                </div>
                                                {registerErrors.password && (
                                                    <p className="mt-1 text-sm text-red-600">
                                                        {
                                                            registerErrors.password
                                                        }
                                                    </p>
                                                )}
                                            </div>

                                            {/* Role Selection */}
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Account Type
                                                </label>
                                                <select
                                                    value={registerRole}
                                                    onChange={(e) =>
                                                        setRegisterRole(
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                >
                                                    <option value="student">
                                                        Student - Looking for
                                                        properties
                                                    </option>
                                                    <option value="agent">
                                                        Agent - Listing
                                                        properties
                                                    </option>
                                                </select>
                                            </div>

                                            {/* Confirm Password Field */}
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Confirm Password
                                                </label>
                                                <div className="relative">
                                                    <Lock
                                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                                        size={20}
                                                    />
                                                    <input
                                                        type={
                                                            showConfirmPassword
                                                                ? 'text'
                                                                : 'password'
                                                        }
                                                        value={
                                                            registerPasswordConfirmation
                                                        }
                                                        onChange={(e) =>
                                                            setRegisterPasswordConfirmation(
                                                                e.target.value,
                                                            )
                                                        }
                                                        className="w-full rounded-xl border-2 border-gray-200 py-3 pr-12 pl-11 text-gray-900 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                        placeholder="••••••••"
                                                        required
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setShowConfirmPassword(
                                                                !showConfirmPassword,
                                                            )
                                                        }
                                                        className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                                    >
                                                        {showConfirmPassword ? (
                                                            <EyeOff size={20} />
                                                        ) : (
                                                            <Eye size={20} />
                                                        )}
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Submit Button */}
                                            <button
                                                type="submit"
                                                disabled={isRegistering}
                                                className="w-full rounded-xl bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] py-3.5 font-bold text-white transition-all hover:scale-105 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                                            >
                                                {isRegistering ? (
                                                    <span className="flex items-center justify-center gap-2">
                                                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                                        Creating account...
                                                    </span>
                                                ) : (
                                                    'Create Account'
                                                )}
                                            </button>
                                        </motion.form>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
