import { Head, router } from '@inertiajs/react';
import { Trash2, Star, MessageSquare, Search, Eye } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface Review {
    id: number;
    user_name: string;
    user_email: string;
    boarding_house: string;
    overall_rating: number;
    cleanliness_rating: number;
    safety_rating: number;
    location_rating: number;
    value_rating: number;
    landlord_rating: number;
    title: string;
    content: string;
    status: string;
    is_verified_tenant: boolean;
    created_at: string;
}

interface ReviewsListProps {
    reviews: Review[];
}

export default function ReviewsList({ reviews }: ReviewsListProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedReview, setSelectedReview] = useState<Review | null>(null);

    const handleDelete = (reviewId: number) => {
        if (confirm('Are you sure you want to delete this review? This action cannot be undone.')) {
            router.delete(`/admin/reviews/${reviewId}`);
        }
    };

    const filteredReviews = reviews.filter(
        (review) =>
            review.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            review.boarding_house.toLowerCase().includes(searchTerm.toLowerCase()) ||
            review.content.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const averageRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.overall_rating, 0) / reviews.length).toFixed(1) : '0.0';

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }).map((_, i) => (
            <Star
                key={i}
                size={16}
                className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-500'}
            />
        ));
    };

    return (
        <AdminLayout>
            <Head title="Reviews Moderation" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 flex justify-between items-center"
            >
                <div>
                    <h3 className="text-3xl font-bold text-white">Reviews Moderation</h3>
                    <p className="text-gray-400 mt-1">Monitor and moderate user reviews</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search reviews..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0a4d68]"
                        />
                    </div>
                </div>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-500 rounded-xl">
                            <MessageSquare className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">{reviews.length}</p>
                            <p className="text-gray-300 text-sm">Total Reviews</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 backdrop-blur-xl rounded-2xl p-6 border border-yellow-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-yellow-500 rounded-xl">
                            <Star className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">{averageRating}</p>
                            <p className="text-gray-300 text-sm">Average Rating</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-xl rounded-2xl p-6 border border-green-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-500 rounded-xl">
                            <MessageSquare className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {reviews.filter((r) => new Date(r.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
                            </p>
                            <p className="text-gray-300 text-sm">This Week</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Reviews Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-[#0a4d68]/30"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#0a4d68] to-[#001730]">
                            <tr>
                                <th className="px-6 py-4 text-left text-white font-semibold">ID</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">User</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Boarding House</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Rating</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Review</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Date</th>
                                <th className="px-6 py-4 text-center text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredReviews.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                                        No reviews found
                                    </td>
                                </tr>
                            ) : (
                                filteredReviews.map((review, index) => (
                                    <motion.tr
                                        key={review.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="hover:bg-white/5 transition-colors cursor-pointer"
                                        onClick={() => setSelectedReview(review)}
                                    >
                                        <td className="px-6 py-4 text-gray-300">#{review.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-white font-medium">{review.user_name}</span>
                                                <span className="text-sm text-gray-400">{review.user_email}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-white">{review.boarding_house}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex">{renderStars(review.overall_rating)}</div>
                                                <span className="text-white font-semibold">{review.overall_rating}.0</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-gray-300 max-w-xs truncate">{review.content}</p>
                                        </td>
                                        <td className="px-6 py-4 text-gray-300 text-sm">{review.created_at}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedReview(review);
                                                        }}
                                                        className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors shadow-lg hover:shadow-blue-500/50"
                                                        title="View Details"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                </motion.div>
                                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDelete(review.id);
                                                        }}
                                                        className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors shadow-lg hover:shadow-red-500/50"
                                                        title="Delete Review"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </motion.div>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {/* Review Detail Modal */}
            {selectedReview && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={() => setSelectedReview(null)}
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        className="bg-gradient-to-br from-[#001730] to-[#002347] rounded-2xl p-8 max-w-2xl w-full border border-[#0a4d68]/30 shadow-2xl max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">{selectedReview.boarding_house}</h3>
                                <p className="text-gray-400 text-sm">{selectedReview.created_at}</p>
                            </div>
                            <button
                                onClick={() => setSelectedReview(null)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <p className="text-gray-400 text-sm mb-1">Reviewer:</p>
                                <p className="text-white font-medium">{selectedReview.user_name}</p>
                                <p className="text-gray-400 text-sm">{selectedReview.user_email}</p>
                            </div>

                            <div>
                                <p className="text-gray-400 text-sm mb-2">Overall Rating:</p>
                                <div className="flex items-center gap-3">
                                    <div className="flex">{renderStars(selectedReview.overall_rating)}</div>
                                    <span className="text-2xl font-bold text-white">{selectedReview.overall_rating}.0</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                                    <p className="text-gray-400 text-xs mb-2">Cleanliness</p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">{renderStars(selectedReview.cleanliness_rating)}</div>
                                        <span className="text-white font-semibold">{selectedReview.cleanliness_rating}</span>
                                    </div>
                                </div>
                                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                                    <p className="text-gray-400 text-xs mb-2">Safety</p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">{renderStars(selectedReview.safety_rating)}</div>
                                        <span className="text-white font-semibold">{selectedReview.safety_rating}</span>
                                    </div>
                                </div>
                                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                                    <p className="text-gray-400 text-xs mb-2">Location</p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">{renderStars(selectedReview.location_rating)}</div>
                                        <span className="text-white font-semibold">{selectedReview.location_rating}</span>
                                    </div>
                                </div>
                                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                                    <p className="text-gray-400 text-xs mb-2">Value</p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">{renderStars(selectedReview.value_rating)}</div>
                                        <span className="text-white font-semibold">{selectedReview.value_rating}</span>
                                    </div>
                                </div>
                                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                                    <p className="text-gray-400 text-xs mb-2">Landlord</p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">{renderStars(selectedReview.landlord_rating)}</div>
                                        <span className="text-white font-semibold">{selectedReview.landlord_rating}</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <p className="text-gray-400 text-sm mb-2">Review:</p>
                                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                                    <p className="text-white whitespace-pre-wrap">{selectedReview.content}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => {
                                    handleDelete(selectedReview.id);
                                    setSelectedReview(null);
                                }}
                                className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors font-semibold"
                            >
                                Delete Review
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AdminLayout>
    );
}
