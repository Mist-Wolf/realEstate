import { Head, useForm } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    ArrowRight,
    Building,
    CheckCircle,
    Clock,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Send,
    Star,
    Users,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import Layout from '../layouts/Layout';

interface ContactProps {
    auth?: {
        user?: any;
    };
}

export default function Contact({ auth }: ContactProps) {
    const [showSuccess, setShowSuccess] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        c_name: '',
        c_email: '',
        c_phone: '',
        c_subject: '',
        c_message: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => {
                reset();
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 5000);
            },
        });
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: 'Visit Us',
            primary: 'Lusaka, Zambia',
            secondary: 'Chinsali 20114',
            color: 'from-blue-500 to-blue-600',
        },
        {
            icon: Mail,
            title: 'Email Us',
            primary: 'info@degmakestates.com',
            secondary: 'support@degmakestates.com',
            color: 'from-purple-500 to-purple-600',
        },
        {
            icon: Phone,
            title: 'Call Us',
            primary: '+260 XXX XXX XXX',
            secondary: '+260 XXX XXX XXX',
            color: 'from-green-500 to-green-600',
        },
        {
            icon: Clock,
            title: 'Office Hours',
            primary: 'Mon-Fri: 9:00 AM - 5:00 PM',
            secondary: 'Sat: 10:00 AM - 2:00 PM',
            color: 'from-orange-500 to-orange-600',
        },
    ];

    const stats = [
        { icon: Building, value: '500+', label: 'Properties Listed' },
        { icon: Users, value: '2,000+', label: 'Happy Clients' },
        { icon: Star, value: '4.9', label: 'Average Rating' },
        { icon: CheckCircle, value: '1,500+', label: 'Successful Deals' },
    ];

    return (
        <Layout auth={auth}>
            <Head title="Contact Us" />

            {/* Hero Section with Animation */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-[400px] overflow-hidden bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] sm:h-[450px] md:h-[500px]"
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
                        className="absolute top-20 left-10 h-64 w-64 rounded-full bg-[#4ad7d1]/20 blur-3xl"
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
                </div>

                <div className="relative container mx-auto flex h-full items-center justify-center px-4">
                    <motion.div
                        className="text-center"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        <motion.span
                            className="mb-4 inline-block rounded-full border-2 border-white/30 bg-white/20 px-4 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md sm:px-5 sm:text-sm"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <MessageCircle className="mr-2 inline h-4 w-4" />
                            We're Here to Help
                        </motion.span>
                        <h1 className="mb-4 text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
                            Get in Touch with Us
                        </h1>
                        <p className="mx-auto max-w-2xl text-xs text-gray-200 sm:text-sm md:text-base">
                            Have questions? We'd love to hear from you. Send us
                            a message and we'll respond as soon as possible.
                        </p>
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

            {/* Stats Section */}
            <section className="relative z-10 -mt-1 bg-white py-8">
                <div className="container mx-auto px-4">
                    <motion.div
                        className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4"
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
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl sm:p-6"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <stat.icon className="mx-auto mb-2 h-8 w-8 text-[#ef0d50] sm:mb-3 sm:h-10 sm:w-10" />
                                <div className="mb-1 text-2xl font-bold text-gray-800 sm:text-3xl">
                                    {stat.value}
                                </div>
                                <div className="text-xs text-gray-600 sm:text-sm">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <section className="bg-gray-50 py-12 sm:py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <div className="grid gap-8 md:gap-12 lg:grid-cols-2">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl sm:p-8 md:p-10"
                        >
                            {/* Decorative Corner */}
                            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-br from-[#ef0d50]/20 to-[#4ad7d1]/20 blur-3xl"></div>

                            <h2 className="relative mb-2 text-2xl font-bold sm:text-3xl">
                                Send us a Message
                            </h2>
                            <p className="mb-6 text-xs text-gray-600 sm:mb-8 sm:text-sm">
                                Fill out the form and we'll get back to you
                                within 24 hours
                            </p>

                            <AnimatePresence>
                                {showSuccess && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="mb-6 rounded-lg border-l-4 border-green-500 bg-green-50 p-4"
                                    >
                                        <div className="flex items-center">
                                            <CheckCircle className="mr-3 h-5 w-5 text-green-500" />
                                            <p className="text-sm font-medium text-green-700">
                                                Message sent successfully! We'll
                                                be in touch soon.
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <motion.div whileTap={{ scale: 0.995 }}>
                                    <label className="mb-2 block text-xs font-bold text-gray-700 sm:text-sm">
                                        Your Name *
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={data.c_name}
                                            onChange={(e) =>
                                                setData(
                                                    'c_name',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm transition-all focus:border-transparent focus:ring-2 focus:ring-[#ef0d50] focus:outline-none"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                    {errors.c_name && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.c_name}
                                        </p>
                                    )}
                                </motion.div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <motion.div whileTap={{ scale: 0.995 }}>
                                        <label className="mb-2 block text-xs font-bold text-gray-700 sm:text-sm">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            value={data.c_email}
                                            onChange={(e) =>
                                                setData(
                                                    'c_email',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm transition-all focus:border-transparent focus:ring-2 focus:ring-[#ef0d50] focus:outline-none"
                                            placeholder="john@example.com"
                                            required
                                        />
                                        {errors.c_email && (
                                            <p className="mt-1 text-xs text-red-500">
                                                {errors.c_email}
                                            </p>
                                        )}
                                    </motion.div>

                                    <motion.div whileTap={{ scale: 0.995 }}>
                                        <label className="mb-2 block text-xs font-bold text-gray-700 sm:text-sm">
                                            Phone *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.c_phone}
                                            onChange={(e) =>
                                                setData(
                                                    'c_phone',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm transition-all focus:border-transparent focus:ring-2 focus:ring-[#ef0d50] focus:outline-none"
                                            placeholder="+260 XXX XXX XXX"
                                            required
                                        />
                                        {errors.c_phone && (
                                            <p className="mt-1 text-xs text-red-500">
                                                {errors.c_phone}
                                            </p>
                                        )}
                                    </motion.div>
                                </div>

                                <motion.div whileTap={{ scale: 0.995 }}>
                                    <label className="mb-2 block text-xs font-bold text-gray-700 sm:text-sm">
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.c_subject}
                                        onChange={(e) =>
                                            setData('c_subject', e.target.value)
                                        }
                                        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm transition-all focus:border-transparent focus:ring-2 focus:ring-[#ef0d50] focus:outline-none"
                                        placeholder="How can we help you?"
                                        required
                                    />
                                    {errors.c_subject && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.c_subject}
                                        </p>
                                    )}
                                </motion.div>

                                <motion.div whileTap={{ scale: 0.995 }}>
                                    <label className="mb-2 block text-xs font-bold text-gray-700 sm:text-sm">
                                        Message *
                                    </label>
                                    <textarea
                                        value={data.c_message}
                                        onChange={(e) =>
                                            setData('c_message', e.target.value)
                                        }
                                        className="w-full resize-none rounded-xl border-2 border-gray-200 px-4 py-3 text-sm transition-all focus:border-transparent focus:ring-2 focus:ring-[#ef0d50] focus:outline-none"
                                        rows={5}
                                        maxLength={250}
                                        placeholder="Tell us about your inquiry..."
                                        required
                                    ></textarea>
                                    <div className="mt-2 flex items-center justify-between">
                                        <p className="text-xs text-gray-500">
                                            {data.c_message.length}/250
                                            characters
                                        </p>
                                        {errors.c_message && (
                                            <p className="text-xs text-red-500">
                                                {errors.c_message}
                                            </p>
                                        )}
                                    </div>
                                </motion.div>

                                <motion.button
                                    type="submit"
                                    disabled={processing}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="group flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-6 py-4 font-bold text-white shadow-lg transition-all hover:from-[#eb3a70] hover:to-[#ef0d50] hover:shadow-2xl disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing ? (
                                        <span className="flex items-center">
                                            <svg
                                                className="mr-3 -ml-1 h-5 w-5 animate-spin text-white"
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                ></circle>
                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                ></path>
                                            </svg>
                                            Sending...
                                        </span>
                                    ) : (
                                        <>
                                            Send Message
                                            <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                        </>
                                    )}
                                </motion.button>
                            </form>
                        </motion.div>

                        {/* Contact Information */}
                        <div className="space-y-6">
                            {/* Contact Cards */}
                            <motion.div
                                className="grid gap-4 sm:grid-cols-2 md:gap-6"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={{
                                    hidden: {},
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.1,
                                        },
                                    },
                                }}
                            >
                                {contactInfo.map((info, index) => (
                                    <motion.div
                                        key={index}
                                        variants={{
                                            hidden: { opacity: 0, y: 30 },
                                            visible: { opacity: 1, y: 0 },
                                        }}
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-lg transition-all hover:shadow-2xl sm:p-6"
                                    >
                                        <div
                                            className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${info.color}`}
                                        ></div>
                                        <div
                                            className={`inline-flex rounded-xl bg-gradient-to-br p-3 ${info.color} mb-4 transition-transform group-hover:scale-110`}
                                        >
                                            <info.icon className="h-6 w-6 text-white" />
                                        </div>
                                        <h3 className="mb-2 text-lg font-bold text-gray-800 sm:text-xl">
                                            {info.title}
                                        </h3>
                                        <p className="text-xs font-medium text-gray-600 sm:text-sm">
                                            {info.primary}
                                        </p>
                                        <p className="text-xs text-gray-500 sm:text-sm">
                                            {info.secondary}
                                        </p>
                                    </motion.div>
                                ))}
                            </motion.div>

                            {/* CTA Card */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] p-6 text-white shadow-xl sm:p-8"
                            >
                                <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
                                <div className="relative">
                                    <h3 className="mb-3 text-xl font-bold sm:text-2xl">
                                        Ready to Find Your Dream Property?
                                    </h3>
                                    <p className="mb-6 text-xs text-gray-200 sm:text-sm">
                                        Explore our extensive collection of
                                        properties or list your own today.
                                    </p>
                                    <div className="space-y-3">
                                        <motion.a
                                            href="/properties"
                                            whileHover={{ scale: 1.03, x: 5 }}
                                            whileTap={{ scale: 0.97 }}
                                            className="group flex w-full items-center justify-between rounded-xl bg-white px-6 py-3 font-bold text-[#ef0d50] transition-colors hover:bg-gray-100"
                                        >
                                            <span className="text-sm">
                                                View Properties
                                            </span>
                                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                                        </motion.a>
                                        <motion.a
                                            href="/submit-property"
                                            whileHover={{ scale: 1.03, x: 5 }}
                                            whileTap={{ scale: 0.97 }}
                                            className="group flex w-full items-center justify-between rounded-xl border-2 border-white bg-transparent px-6 py-3 font-bold text-white transition-all hover:bg-white hover:text-[#ef0d50]"
                                        >
                                            <span className="text-sm">
                                                List Your Property
                                            </span>
                                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                                        </motion.a>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
