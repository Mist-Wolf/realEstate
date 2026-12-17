import { Head, Link, useForm } from '@inertiajs/react';
import { Lock, Mail, Phone, User } from 'lucide-react';
import { FormEvent } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
        role: 'student',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <>
            <Head title="Register" />

            <div className="min-h-screen bg-gray-50 px-4 py-12">
                <div className="mx-auto max-w-2xl">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h1 className="mb-2 text-3xl font-bold text-[#ef0d50]">
                            DEGMAK ESTATES
                        </h1>
                        <h2 className="mb-2 text-2xl font-semibold text-gray-800">
                            Create Account
                        </h2>
                        <p className="text-gray-600">Join us today</p>
                    </div>

                    {/* Registration Form */}
                    <div className="rounded-lg bg-white p-8 shadow-lg">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Full Name */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block font-medium text-gray-700"
                                >
                                    Full Name *
                                </label>
                                <div className="relative">
                                    <User
                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                        size={20}
                                    />
                                    <input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block font-medium text-gray-700"
                                >
                                    Email Address *
                                </label>
                                <div className="relative">
                                    <Mail
                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                        size={20}
                                    />
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                        placeholder="your@email.com"
                                        required
                                    />
                                </div>
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Phone */}
                            <div>
                                <label
                                    htmlFor="phone"
                                    className="mb-2 block font-medium text-gray-700"
                                >
                                    Phone Number *
                                </label>
                                <div className="relative">
                                    <Phone
                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                        size={20}
                                    />
                                    <input
                                        id="phone"
                                        type="tel"
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData('phone', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                        placeholder="1234567890"
                                        required
                                    />
                                </div>
                                {errors.phone && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.phone}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label
                                    htmlFor="password"
                                    className="mb-2 block font-medium text-gray-700"
                                >
                                    Password *
                                </label>
                                <div className="relative">
                                    <Lock
                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                        size={20}
                                    />
                                    <input
                                        id="password"
                                        type="password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                        placeholder="Create a strong password"
                                        required
                                    />
                                </div>
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label
                                    htmlFor="password_confirmation"
                                    className="mb-2 block font-medium text-gray-700"
                                >
                                    Confirm Password *
                                </label>
                                <div className="relative">
                                    <Lock
                                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                        size={20}
                                    />
                                    <input
                                        id="password_confirmation"
                                        type="password"
                                        value={data.password_confirmation}
                                        onChange={(e) =>
                                            setData(
                                                'password_confirmation',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                        placeholder="Confirm your password"
                                        required
                                    />
                                </div>
                                {errors.password_confirmation && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.password_confirmation}
                                    </p>
                                )}
                            </div>

                            {/* Account Type */}
                            <div>
                                <label
                                    htmlFor="role"
                                    className="mb-2 block font-medium text-gray-700"
                                >
                                    Account Type *
                                </label>
                                <select
                                    id="role"
                                    value={data.role}
                                    onChange={(e) =>
                                        setData('role', e.target.value)
                                    }
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                    required
                                >
                                    <option value="student">
                                        Student - Looking for properties
                                    </option>
                                    <option value="agent">
                                        Agent - Listing properties
                                    </option>
                                </select>
                                {errors.role && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.role}
                                    </p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-lg bg-[#ef0d50] py-3 font-medium text-white transition hover:bg-[#eb3a70] disabled:opacity-50"
                            >
                                {processing
                                    ? 'Creating Account...'
                                    : 'Create Account'}
                            </button>
                        </form>

                        {/* Login Link */}
                        <div className="mt-6 text-center">
                            <p className="text-gray-600">
                                Already have an account?{' '}
                                <Link
                                    href="/login"
                                    className="font-medium text-[#ef0d50] hover:underline"
                                >
                                    Sign in here
                                </Link>
                            </p>
                        </div>
                    </div>

                    {/* Back to Home */}
                    <div className="mt-6 text-center">
                        <Link
                            href="/"
                            className="text-sm text-gray-600 hover:text-[#ef0d50]"
                        >
                            ← Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
