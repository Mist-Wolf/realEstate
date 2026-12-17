import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    Award,
    Building2,
    Clock,
    Handshake,
    Heart,
    Home,
    Quote,
    Shield,
    Star,
    Target,
    Users,
} from 'lucide-react';
import Layout from '../layouts/Layout';

interface AboutProps {
    auth?: {
        user?: any;
    };
}

export default function About({ auth }: AboutProps) {
    const services = [
        {
            icon: Home,
            title: 'Property Sales',
            description: 'Expert guidance for buying and selling properties',
        },
        {
            icon: Building2,
            title: 'Rentals',
            description: 'Find perfect rental homes and manage leases',
        },
        {
            icon: Shield,
            title: 'Property Management',
            description: 'Comprehensive management solutions',
        },
        {
            icon: Handshake,
            title: 'Consultation',
            description: 'Professional real estate advice',
        },
    ];

    const values = [
        {
            icon: Award,
            title: 'Top Rated Service',
            description: 'Consistently rated 4.9/5 by our clients',
            color: 'from-yellow-500 to-orange-500',
        },
        {
            icon: Clock,
            title: 'Quick Response',
            description: '24-hour response time guarantee',
            color: 'from-blue-500 to-cyan-500',
        },
        {
            icon: Users,
            title: 'Expert Team',
            description: 'Certified professionals with 10+ years experience',
            color: 'from-purple-500 to-pink-500',
        },
    ];

    const stats = [
        {
            icon: Building2,
            value: '500+',
            label: 'Properties Listed',
            suffix: '',
        },
        { icon: Users, value: '2,000+', label: 'Happy Clients', suffix: '' },
        { icon: Star, value: '4.9', label: 'Average Rating', suffix: '/5' },
        { icon: Target, value: '98', label: 'Success Rate', suffix: '%' },
    ];

    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Property Buyer',
            image: '👤',
            rating: 5,
            text: 'Exceptional service! They helped me find my dream home within my budget. The team was professional, responsive, and went above and beyond.',
        },
        {
            name: 'Michael Chen',
            role: 'Property Seller',
            image: '👤',
            rating: 5,
            text: 'Sold my property in record time at a great price. Their marketing strategy and negotiation skills are outstanding.',
        },
        {
            name: 'Emily Roberts',
            role: 'First-Time Buyer',
            image: '👤',
            rating: 5,
            text: 'As a first-time buyer, I was nervous, but they made the process smooth and stress-free. Highly recommended!',
        },
    ];

    return (
        <Layout auth={auth}>
            <Head title="About Us" />

            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-[450px] overflow-hidden bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] sm:h-[500px] md:h-[550px]"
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
                        className="absolute top-20 left-10 h-72 w-72 rounded-full bg-[#4ad7d1]/20 blur-3xl"
                        animate={{
                            y: [0, -40, 0],
                            x: [0, 20, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    ></motion.div>
                    <motion.div
                        className="absolute right-10 bottom-20 h-96 w-96 rounded-full bg-[#e5bace]/20 blur-3xl"
                        animate={{
                            y: [0, 40, 0],
                            x: [0, -20, 0],
                            scale: [1, 1.3, 1],
                        }}
                        transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 2,
                        }}
                    ></motion.div>
                </div>

                <div className="relative container mx-auto flex h-full items-center justify-center px-4">
                    <motion.div
                        className="max-w-4xl text-center"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        <motion.span
                            className="mb-6 inline-block rounded-full border-2 border-white/30 bg-white/20 px-4 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md sm:px-5 sm:text-sm"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <Heart className="mr-2 inline h-4 w-4" />
                            Your Trusted Real Estate Partner
                        </motion.span>
                        <h1 className="mb-6 text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
                            Building{' '}
                            <span className="text-[#4ad7d1]">Dreams</span>,
                            Creating{' '}
                            <span className="text-[#e5bace]">Homes</span>
                        </h1>
                        <p className="mx-auto max-w-3xl text-xs leading-relaxed text-gray-200 sm:text-sm md:text-base">
                            We are passionate about connecting people with their
                            perfect properties. With years of experience and a
                            dedicated team, we make real estate simple,
                            transparent, and rewarding.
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
            <section className="relative -mt-1 bg-white py-12 sm:py-16">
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
                                className="rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-4 text-center shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl sm:p-6"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <stat.icon className="mx-auto mb-2 h-8 w-8 text-[#ef0d50] sm:mb-3 sm:h-10 sm:w-10" />
                                <div className="mb-1 text-2xl font-bold text-gray-800 sm:text-3xl">
                                    {stat.value}
                                    {stat.suffix}
                                </div>
                                <div className="text-xs text-gray-600 sm:text-sm">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Who We Are Section */}
            <section className="bg-gray-50 py-12 sm:py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        className="mx-auto mb-12 max-w-4xl text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="mb-4 inline-block rounded-full bg-[#ef0d50]/10 px-4 py-2 text-xs font-bold text-[#ef0d50] sm:text-sm">
                            WHO WE ARE
                        </span>
                        <h2 className="mb-4 text-2xl font-bold sm:mb-6 sm:text-3xl md:text-4xl">
                            Welcome to{' '}
                            <span className="bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] bg-clip-text text-transparent">
                                DEGMAK ESTATES
                            </span>
                        </h2>
                        <p className="text-xs leading-relaxed text-gray-600 sm:text-sm md:text-base">
                            DEGMAK ESTATES is your trusted partner in finding
                            your dream home or investment property. With years
                            of experience in the real estate industry, we pride
                            ourselves on providing exceptional service to both
                            buyers and sellers.
                        </p>
                    </motion.div>

                    {/* Mission */}
                    <motion.div
                        className="mx-auto mb-12 max-w-5xl rounded-2xl bg-white p-6 shadow-xl sm:p-8 md:p-10"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="flex items-start gap-4 sm:gap-6">
                            <div className="flex-shrink-0">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] sm:h-16 sm:w-16">
                                    <Target className="h-6 w-6 text-white sm:h-8 sm:w-8" />
                                </div>
                            </div>
                            <div>
                                <h3 className="mb-3 text-xl font-bold text-gray-800 sm:text-2xl">
                                    Our Mission
                                </h3>
                                <p className="text-xs leading-relaxed text-gray-600 sm:text-sm md:text-base">
                                    Our mission is to simplify the property
                                    buying and selling process while ensuring
                                    transparency, professionalism, and customer
                                    satisfaction at every step of the journey.
                                    We believe that everyone deserves access to
                                    quality real estate services and a seamless
                                    experience.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services Section */}
            <section className="bg-white py-12 sm:py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        className="mb-12 text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl">
                            Our <span className="text-[#ef0d50]">Services</span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-xs text-gray-600 sm:text-sm md:text-base">
                            We offer comprehensive real estate services to meet
                            all your property needs
                        </p>
                    </motion.div>

                    <motion.div
                        className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4"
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
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                className="group rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-6 shadow-lg transition-all hover:shadow-2xl"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                                whileHover={{ y: -10, scale: 1.02 }}
                            >
                                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] transition-transform group-hover:scale-110">
                                    <service.icon className="h-7 w-7 text-white" />
                                </div>
                                <h3 className="mb-2 text-lg font-bold text-gray-800 sm:text-xl">
                                    {service.title}
                                </h3>
                                <p className="text-xs text-gray-600 sm:text-sm">
                                    {service.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="bg-gray-50 py-12 sm:py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        className="mb-12 text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl">
                            Why Choose{' '}
                            <span className="text-[#ef0d50]">Us?</span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-xs text-gray-600 sm:text-sm md:text-base">
                            We stand out from the competition with our
                            commitment to excellence
                        </p>
                    </motion.div>

                    <motion.div
                        className="mx-auto grid max-w-6xl gap-6 sm:gap-8 md:grid-cols-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15,
                                },
                            },
                        }}
                    >
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all hover:shadow-2xl sm:p-8"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                                whileHover={{ y: -10, scale: 1.02 }}
                            >
                                <div
                                    className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${value.color}`}
                                ></div>
                                <div
                                    className={`h-16 w-16 bg-gradient-to-br ${value.color} mb-6 flex items-center justify-center rounded-xl transition-all group-hover:scale-110 group-hover:rotate-6`}
                                >
                                    <value.icon className="h-8 w-8 text-white" />
                                </div>
                                <h3 className="mb-3 text-xl font-bold text-gray-800 sm:text-2xl">
                                    {value.title}
                                </h3>
                                <p className="text-xs text-gray-600 sm:text-sm">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="bg-white py-12 sm:py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        className="mb-12 text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl">
                            What Our{' '}
                            <span className="text-[#ef0d50]">Clients Say</span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-xs text-gray-600 sm:text-sm md:text-base">
                            Don't just take our word for it - hear from our
                            satisfied clients
                        </p>
                    </motion.div>

                    <motion.div
                        className="mx-auto grid max-w-6xl gap-6 sm:gap-8 md:grid-cols-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15,
                                },
                            },
                        }}
                    >
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                className="relative rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-6 shadow-lg transition-all hover:shadow-2xl sm:p-8"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                                whileHover={{ y: -5 }}
                            >
                                <Quote className="absolute top-4 right-4 h-12 w-12 text-[#ef0d50]/10" />
                                <div className="relative">
                                    <div className="mb-4 flex gap-1">
                                        {[...Array(testimonial.rating)].map(
                                            (_, i) => (
                                                <Star
                                                    key={i}
                                                    className="h-4 w-4 fill-yellow-400 text-yellow-400 sm:h-5 sm:w-5"
                                                />
                                            ),
                                        )}
                                    </div>
                                    <p className="mb-6 text-xs leading-relaxed text-gray-600 italic sm:text-sm">
                                        "{testimonial.text}"
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] text-2xl">
                                            {testimonial.image}
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-800 sm:text-base">
                                                {testimonial.name}
                                            </h4>
                                            <p className="text-xs text-gray-500">
                                                {testimonial.role}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] py-12 sm:py-16 md:py-20">
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                        }}
                    ></div>
                </div>

                <div className="relative container mx-auto px-4">
                    <motion.div
                        className="mx-auto max-w-4xl text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="mb-6 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                            Ready to Find Your Dream Property?
                        </h2>
                        <p className="mx-auto mb-8 max-w-2xl text-xs text-gray-200 sm:text-sm md:text-base">
                            Join thousands of satisfied clients who found their
                            perfect homes with us. Let's make your real estate
                            dreams a reality.
                        </p>
                        <div className="flex flex-col justify-center gap-4 sm:flex-row">
                            <motion.a
                                href="/properties"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 font-bold text-[#ef0d50] shadow-xl transition-all hover:bg-gray-100 sm:px-8 sm:py-4"
                            >
                                <span>Browse Properties</span>
                                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
                            </motion.a>
                            <motion.a
                                href="/contact"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group inline-flex items-center justify-center rounded-xl border-2 border-white bg-transparent px-6 py-3 font-bold text-white transition-all hover:bg-white hover:text-[#ef0d50] sm:px-8 sm:py-4"
                            >
                                <span>Contact Us</span>
                                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </Layout>
    );
}
