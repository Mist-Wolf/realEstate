import { Head, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import Layout from '../layouts/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Send, MessageCircle, CheckCircle, Building, Users, Star, ArrowRight } from 'lucide-react';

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
            color: 'from-blue-500 to-blue-600'
        },
        {
            icon: Mail,
            title: 'Email Us',
            primary: 'info@degmakestates.com',
            secondary: 'support@degmakestates.com',
            color: 'from-purple-500 to-purple-600'
        },
        {
            icon: Phone,
            title: 'Call Us',
            primary: '+260 XXX XXX XXX',
            secondary: '+260 XXX XXX XXX',
            color: 'from-green-500 to-green-600'
        },
        {
            icon: Clock,
            title: 'Office Hours',
            primary: 'Mon-Fri: 9:00 AM - 5:00 PM',
            secondary: 'Sat: 10:00 AM - 2:00 PM',
            color: 'from-orange-500 to-orange-600'
        }
    ];

    const stats = [
        { icon: Building, value: '500+', label: 'Properties Listed' },
        { icon: Users, value: '2,000+', label: 'Happy Clients' },
        { icon: Star, value: '4.9', label: 'Average Rating' },
        { icon: CheckCircle, value: '1,500+', label: 'Successful Deals' }
    ];

    return (
        <Layout auth={auth}>
            <Head title="Contact Us" />

            {/* Hero Section with Animation */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-[400px] sm:h-[450px] md:h-[500px] bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] overflow-hidden"
            >
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>

                {/* Floating Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div 
                        className="absolute top-20 left-10 w-64 h-64 bg-[#4ad7d1]/20 rounded-full blur-3xl"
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
                </div>

                <div className="relative h-full flex items-center justify-center container mx-auto px-4">
                    <motion.div 
                        className="text-center"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        <motion.span 
                            className="inline-block bg-white/20 backdrop-blur-md text-white px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold border-2 border-white/30 shadow-xl mb-4"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <MessageCircle className="inline w-4 h-4 mr-2" />
                            We're Here to Help
                        </motion.span>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                            Get in Touch with Us
                        </h1>
                        <p className="text-xs sm:text-sm md:text-base text-gray-200 max-w-2xl mx-auto">
                            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>
                    </motion.div>
                </div>

                {/* Wave Divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
                    </svg>
                </div>
            </motion.div>

            {/* Stats Section */}
            <section className="py-8 bg-white relative z-10 -mt-1">
                <div className="container mx-auto px-4">
                    <motion.div 
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto"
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
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 text-center hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 text-[#ef0d50] mx-auto mb-2 sm:mb-3" />
                                <div className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
                                <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 relative overflow-hidden"
                        >
                            {/* Decorative Corner */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#ef0d50]/20 to-[#4ad7d1]/20 rounded-full blur-3xl"></div>

                            <h2 className="text-2xl sm:text-3xl font-bold mb-2 relative">Send us a Message</h2>
                            <p className="text-xs sm:text-sm text-gray-600 mb-6 sm:mb-8">Fill out the form and we'll get back to you within 24 hours</p>

                            <AnimatePresence>
                                {showSuccess && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-lg"
                                    >
                                        <div className="flex items-center">
                                            <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                                            <p className="text-sm text-green-700 font-medium">Message sent successfully! We'll be in touch soon.</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <motion.div whileTap={{ scale: 0.995 }}>
                                    <label className="block text-gray-700 mb-2 font-bold text-xs sm:text-sm">
                                        Your Name *
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={data.c_name}
                                            onChange={(e) => setData('c_name', e.target.value)}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition-all text-sm"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                    {errors.c_name && (
                                        <p className="text-red-500 text-xs mt-1">{errors.c_name}</p>
                                    )}
                                </motion.div>

                                <div className="grid sm:grid-cols-2 gap-5">
                                    <motion.div whileTap={{ scale: 0.995 }}>
                                        <label className="block text-gray-700 mb-2 font-bold text-xs sm:text-sm">Email *</label>
                                        <input
                                            type="email"
                                            value={data.c_email}
                                            onChange={(e) => setData('c_email', e.target.value)}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition-all text-sm"
                                            placeholder="john@example.com"
                                            required
                                        />
                                        {errors.c_email && (
                                            <p className="text-red-500 text-xs mt-1">{errors.c_email}</p>
                                        )}
                                    </motion.div>

                                    <motion.div whileTap={{ scale: 0.995 }}>
                                        <label className="block text-gray-700 mb-2 font-bold text-xs sm:text-sm">Phone *</label>
                                        <input
                                            type="text"
                                            value={data.c_phone}
                                            onChange={(e) => setData('c_phone', e.target.value)}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition-all text-sm"
                                            placeholder="+260 XXX XXX XXX"
                                            required
                                        />
                                        {errors.c_phone && (
                                            <p className="text-red-500 text-xs mt-1">{errors.c_phone}</p>
                                        )}
                                    </motion.div>
                                </div>

                                <motion.div whileTap={{ scale: 0.995 }}>
                                    <label className="block text-gray-700 mb-2 font-bold text-xs sm:text-sm">Subject *</label>
                                    <input
                                        type="text"
                                        value={data.c_subject}
                                        onChange={(e) => setData('c_subject', e.target.value)}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition-all text-sm"
                                        placeholder="How can we help you?"
                                        required
                                    />
                                    {errors.c_subject && (
                                        <p className="text-red-500 text-xs mt-1">{errors.c_subject}</p>
                                    )}
                                </motion.div>

                                <motion.div whileTap={{ scale: 0.995 }}>
                                    <label className="block text-gray-700 mb-2 font-bold text-xs sm:text-sm">Message *</label>
                                    <textarea
                                        value={data.c_message}
                                        onChange={(e) => setData('c_message', e.target.value)}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition-all resize-none text-sm"
                                        rows={5}
                                        maxLength={250}
                                        placeholder="Tell us about your inquiry..."
                                        required
                                    ></textarea>
                                    <div className="flex justify-between items-center mt-2">
                                        <p className="text-xs text-gray-500">
                                            {data.c_message.length}/250 characters
                                        </p>
                                        {errors.c_message && (
                                            <p className="text-red-500 text-xs">{errors.c_message}</p>
                                        )}
                                    </div>
                                </motion.div>

                                <motion.button
                                    type="submit"
                                    disabled={processing}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white px-6 py-4 rounded-xl hover:from-[#eb3a70] hover:to-[#ef0d50] transition-all shadow-lg hover:shadow-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center group"
                                >
                                    {processing ? (
                                        <span className="flex items-center">
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Sending...
                                        </span>
                                    ) : (
                                        <>
                                            Send Message
                                            <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </motion.button>
                            </form>
                        </motion.div>

                        {/* Contact Information */}
                        <div className="space-y-6">
                            {/* Contact Cards */}
                            <motion.div
                                className="grid sm:grid-cols-2 gap-4 md:gap-6"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={{
                                    hidden: {},
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.1
                                        }
                                    }
                                }}
                            >
                                {contactInfo.map((info, index) => (
                                    <motion.div
                                        key={index}
                                        variants={{
                                            hidden: { opacity: 0, y: 30 },
                                            visible: { opacity: 1, y: 0 }
                                        }}
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 hover:shadow-2xl transition-all relative overflow-hidden group"
                                    >
                                        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${info.color}`}></div>
                                        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${info.color} mb-4 group-hover:scale-110 transition-transform`}>
                                            <info.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="font-bold text-lg sm:text-xl mb-2 text-gray-800">{info.title}</h3>
                                        <p className="text-xs sm:text-sm text-gray-600 font-medium">{info.primary}</p>
                                        <p className="text-xs sm:text-sm text-gray-500">{info.secondary}</p>
                                    </motion.div>
                                ))}
                            </motion.div>

                            {/* CTA Card */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] rounded-2xl shadow-xl p-6 sm:p-8 text-white relative overflow-hidden"
                            >
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                                <div className="relative">
                                    <h3 className="text-xl sm:text-2xl font-bold mb-3">Ready to Find Your Dream Property?</h3>
                                    <p className="text-xs sm:text-sm mb-6 text-gray-200">
                                        Explore our extensive collection of properties or list your own today.
                                    </p>
                                    <div className="space-y-3">
                                        <motion.a
                                            href="/properties"
                                            whileHover={{ scale: 1.03, x: 5 }}
                                            whileTap={{ scale: 0.97 }}
                                            className="flex items-center justify-between w-full bg-white text-[#ef0d50] px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors font-bold group"
                                        >
                                            <span className="text-sm">View Properties</span>
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                        </motion.a>
                                        <motion.a
                                            href="/submit-property"
                                            whileHover={{ scale: 1.03, x: 5 }}
                                            whileTap={{ scale: 0.97 }}
                                            className="flex items-center justify-between w-full bg-transparent border-2 border-white text-white px-6 py-3 rounded-xl hover:bg-white hover:text-[#ef0d50] transition-all font-bold group"
                                        >
                                            <span className="text-sm">List Your Property</span>
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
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
