import { Head } from '@inertiajs/react';
import Layout from '../layouts/Layout';
import { motion } from 'framer-motion';
import { 
    Home, Award, Users, TrendingUp, CheckCircle, Shield, 
    Clock, Star, Target, Heart, Building2, Handshake,
    Zap, Globe, ArrowRight, Quote
} from 'lucide-react';

interface AboutProps {
    auth?: {
        user?: any;
    };
}

export default function About({ auth }: AboutProps) {
    const services = [
        { icon: Home, title: 'Property Sales', description: 'Expert guidance for buying and selling properties' },
        { icon: Building2, title: 'Rentals', description: 'Find perfect rental homes and manage leases' },
        { icon: Shield, title: 'Property Management', description: 'Comprehensive management solutions' },
        { icon: Handshake, title: 'Consultation', description: 'Professional real estate advice' }
    ];

    const values = [
        { 
            icon: Award, 
            title: 'Top Rated Service',
            description: 'Consistently rated 4.9/5 by our clients',
            color: 'from-yellow-500 to-orange-500'
        },
        { 
            icon: Clock, 
            title: 'Quick Response',
            description: '24-hour response time guarantee',
            color: 'from-blue-500 to-cyan-500'
        },
        { 
            icon: Users, 
            title: 'Expert Team',
            description: 'Certified professionals with 10+ years experience',
            color: 'from-purple-500 to-pink-500'
        }
    ];

    const stats = [
        { icon: Building2, value: '500+', label: 'Properties Listed', suffix: '' },
        { icon: Users, value: '2,000+', label: 'Happy Clients', suffix: '' },
        { icon: Star, value: '4.9', label: 'Average Rating', suffix: '/5' },
        { icon: Target, value: '98', label: 'Success Rate', suffix: '%' }
    ];

    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Property Buyer',
            image: '👤',
            rating: 5,
            text: 'Exceptional service! They helped me find my dream home within my budget. The team was professional, responsive, and went above and beyond.'
        },
        {
            name: 'Michael Chen',
            role: 'Property Seller',
            image: '👤',
            rating: 5,
            text: 'Sold my property in record time at a great price. Their marketing strategy and negotiation skills are outstanding.'
        },
        {
            name: 'Emily Roberts',
            role: 'First-Time Buyer',
            image: '👤',
            rating: 5,
            text: 'As a first-time buyer, I was nervous, but they made the process smooth and stress-free. Highly recommended!'
        }
    ];

    return (
        <Layout auth={auth}>
            <Head title="About Us" />

            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-[450px] sm:h-[500px] md:h-[550px] bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] overflow-hidden"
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
                        className="absolute top-20 left-10 w-72 h-72 bg-[#4ad7d1]/20 rounded-full blur-3xl"
                        animate={{
                            y: [0, -40, 0],
                            x: [0, 20, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    ></motion.div>
                    <motion.div 
                        className="absolute bottom-20 right-10 w-96 h-96 bg-[#e5bace]/20 rounded-full blur-3xl"
                        animate={{
                            y: [0, 40, 0],
                            x: [0, -20, 0],
                            scale: [1, 1.3, 1],
                        }}
                        transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 2
                        }}
                    ></motion.div>
                </div>

                <div className="relative h-full flex items-center justify-center container mx-auto px-4">
                    <motion.div 
                        className="text-center max-w-4xl"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        <motion.span 
                            className="inline-block bg-white/20 backdrop-blur-md text-white px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold border-2 border-white/30 shadow-xl mb-6"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <Heart className="inline w-4 h-4 mr-2" />
                            Your Trusted Real Estate Partner
                        </motion.span>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                            Building <span className="text-[#4ad7d1]">Dreams</span>, Creating <span className="text-[#e5bace]">Homes</span>
                        </h1>
                        <p className="text-xs sm:text-sm md:text-base text-gray-200 max-w-3xl mx-auto leading-relaxed">
                            We are passionate about connecting people with their perfect properties. With years of experience and a dedicated team, 
                            we make real estate simple, transparent, and rewarding.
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
            <section className="py-12 sm:py-16 bg-white relative -mt-1">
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
                                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg p-4 sm:p-6 text-center hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 text-[#ef0d50] mx-auto mb-2 sm:mb-3" />
                                <div className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1">
                                    {stat.value}{stat.suffix}
                                </div>
                                <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Who We Are Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <motion.div
                        className="max-w-4xl mx-auto text-center mb-12"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block bg-[#ef0d50]/10 text-[#ef0d50] px-4 py-2 rounded-full text-xs sm:text-sm font-bold mb-4">
                            WHO WE ARE
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                            Welcome to <span className="bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] bg-clip-text text-transparent">DEGMAK ESTATES</span>
                        </h2>
                        <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                            DEGMAK ESTATES is your trusted partner in finding your dream home or investment property. 
                            With years of experience in the real estate industry, we pride ourselves on providing exceptional 
                            service to both buyers and sellers.
                        </p>
                    </motion.div>

                    {/* Mission */}
                    <motion.div
                        className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 mb-12"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="flex items-start gap-4 sm:gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] rounded-xl flex items-center justify-center">
                                    <Target className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl sm:text-2xl font-bold mb-3 text-gray-800">Our Mission</h3>
                                <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                                    Our mission is to simplify the property buying and selling process while ensuring transparency, 
                                    professionalism, and customer satisfaction at every step of the journey. We believe that everyone 
                                    deserves access to quality real estate services and a seamless experience.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                            Our <span className="text-[#ef0d50]">Services</span>
                        </h2>
                        <p className="text-xs sm:text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
                            We offer comprehensive real estate services to meet all your property needs
                        </p>
                    </motion.div>

                    <motion.div 
                        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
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
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 group"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                                whileHover={{ y: -10, scale: 1.02 }}
                            >
                                <div className="w-14 h-14 bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <service.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-800">{service.title}</h3>
                                <p className="text-xs sm:text-sm text-gray-600">{service.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                            Why Choose <span className="text-[#ef0d50]">Us?</span>
                        </h2>
                        <p className="text-xs sm:text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
                            We stand out from the competition with our commitment to excellence
                        </p>
                    </motion.div>

                    <motion.div 
                        className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15
                                }
                            }
                        }}
                    >
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all group overflow-hidden"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                                whileHover={{ y: -10, scale: 1.02 }}
                            >
                                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${value.color}`}></div>
                                <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                                    <value.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl sm:text-2xl font-bold mb-3 text-gray-800">{value.title}</h3>
                                <p className="text-xs sm:text-sm text-gray-600">{value.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                            What Our <span className="text-[#ef0d50]">Clients Say</span>
                        </h2>
                        <p className="text-xs sm:text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
                            Don't just take our word for it - hear from our satisfied clients
                        </p>
                    </motion.div>

                    <motion.div 
                        className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15
                                }
                            }
                        }}
                    >
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 relative"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                                whileHover={{ y: -5 }}
                            >
                                <Quote className="absolute top-4 right-4 w-12 h-12 text-[#ef0d50]/10" />
                                <div className="relative">
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed italic">
                                        "{testimonial.text}"
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] rounded-full flex items-center justify-center text-2xl">
                                            {testimonial.image}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm sm:text-base text-gray-800">{testimonial.name}</h4>
                                            <p className="text-xs text-gray-500">{testimonial.role}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-[#001730] via-[#002347] to-[#ef0d50] relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>
                
                <div className="container mx-auto px-4 relative">
                    <motion.div
                        className="max-w-4xl mx-auto text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">
                            Ready to Find Your Dream Property?
                        </h2>
                        <p className="text-xs sm:text-sm md:text-base text-gray-200 mb-8 max-w-2xl mx-auto">
                            Join thousands of satisfied clients who found their perfect homes with us. Let's make your real estate dreams a reality.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.a
                                href="/properties"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center justify-center bg-white text-[#ef0d50] px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-gray-100 transition-all font-bold shadow-xl group"
                            >
                                <span>Browse Properties</span>
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                            </motion.a>
                            <motion.a
                                href="/contact"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-white hover:text-[#ef0d50] transition-all font-bold group"
                            >
                                <span>Contact Us</span>
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </Layout>
    );
}
