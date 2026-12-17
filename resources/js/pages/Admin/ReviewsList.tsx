import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Eye, MessageSquare, Search, Star, Trash2 } from 'lucide-react';
import { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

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
        if (
            confirm(
                'Are you sure you want to delete this review? This action cannot be undone.',
            )
        ) {
            router.delete(`/admin/reviews/${reviewId}`);
        }
    };

    const filteredReviews = reviews.filter(
        (review) =>
            review.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            review.boarding_house
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            review.content.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    const averageRating =
        reviews.length > 0
            ? (
                  reviews.reduce((sum, r) => sum + r.overall_rating, 0) /
                  reviews.length
              ).toFixed(1)
            : '0.0';

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }).map((_, i) => (
            <Star
                key={i}
                size={16}
                className={
                    i < rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-500'
                }
            />
        ));
    };

    return (
        <AdminLayout>
            <Head title="Reviews Moderation" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 flex items-center justify-between"
            >
                <div>
                    <h3 className="text-3xl font-bold text-white">
                        Reviews Moderation
                    </h3>
                    <p className="mt-1 text-gray-400">
                        Monitor and moderate user reviews
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search
                            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                            size={18}
                        />
                        <input
                            type="text"
                            placeholder="Search reviews..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-white placeholder-gray-400 focus:ring-2 focus:ring-[#0a4d68] focus:outline-none"
                        />
                    </div>
                </div>
            </motion.div>

            {/* Stats Cards */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/20 to-blue-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-blue-500 p-3">
                            <MessageSquare className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {reviews.length}
                            </p>
                            <p className="text-sm text-gray-300">
                                Total Reviews
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-yellow-500/30 bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-yellow-500 p-3">
                            <Star className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {averageRating}
                            </p>
                            <p className="text-sm text-gray-300">
                                Average Rating
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-green-500/30 bg-gradient-to-br from-green-500/20 to-green-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-green-500 p-3">
                            <MessageSquare className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {
                                    reviews.filter(
                                        (r) =>
                                            new Date(r.created_at) >
                                            new Date(
                                                Date.now() -
                                                    7 * 24 * 60 * 60 * 1000,
                                            ),
                                    ).length
                                }
                            </p>
                            <p className="text-sm text-gray-300">This Week</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Reviews Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="overflow-hidden rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 shadow-2xl backdrop-blur-xl"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#0a4d68] to-[#001730]">
                            <tr>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    ID
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    User
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Boarding House
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Rating
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Review
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Date
                                </th>
                                <th className="px-6 py-4 text-center font-semibold text-white">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredReviews.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-6 py-12 text-center text-gray-400"
                                    >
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
                                        className="cursor-pointer transition-colors hover:bg-white/5"
                                        onClick={() =>
                                            setSelectedReview(review)
                                        }
                                    >
                                        <td className="px-6 py-4 text-gray-300">
                                            #{review.id}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-medium text-white">
                                                    {review.user_name}
                                                </span>
                                                <span className="text-sm text-gray-400">
                                                    {review.user_email}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-white">
                                            {review.boarding_house}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex">
                                                    {renderStars(
                                                        review.overall_rating,
                                                    )}
                                                </div>
                                                <span className="font-semibold text-white">
                                                    {review.overall_rating}.0
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="max-w-xs truncate text-gray-300">
                                                {review.content}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-300">
                                            {review.created_at}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedReview(
                                                                review,
                                                            );
                                                        }}
                                                        className="rounded-lg bg-blue-600 p-2 text-white shadow-lg transition-colors hover:bg-blue-500 hover:shadow-blue-500/50"
                                                        title="View Details"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                </motion.div>
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDelete(
                                                                review.id,
                                                            );
                                                        }}
                                                        className="rounded-lg bg-red-600 p-2 text-white shadow-lg transition-colors hover:bg-red-500 hover:shadow-red-500/50"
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
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedReview(null)}
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730] to-[#002347] p-8 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="mb-6 flex items-start justify-between">
                            <div>
                                <h3 className="mb-2 text-2xl font-bold text-white">
                                    {selectedReview.boarding_house}
                                </h3>
                                <p className="text-sm text-gray-400">
                                    {selectedReview.created_at}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedReview(null)}
                                className="text-gray-400 transition-colors hover:text-white"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <p className="mb-1 text-sm text-gray-400">
                                    Reviewer:
                                </p>
                                <p className="font-medium text-white">
                                    {selectedReview.user_name}
                                </p>
                                <p className="text-sm text-gray-400">
                                    {selectedReview.user_email}
                                </p>
                            </div>

                            <div>
                                <p className="mb-2 text-sm text-gray-400">
                                    Overall Rating:
                                </p>
                                <div className="flex items-center gap-3">
                                    <div className="flex">
                                        {renderStars(
                                            selectedReview.overall_rating,
                                        )}
                                    </div>
                                    <span className="text-2xl font-bold text-white">
                                        {selectedReview.overall_rating}.0
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                                    <p className="mb-2 text-xs text-gray-400">
                                        Cleanliness
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {renderStars(
                                                selectedReview.cleanliness_rating,
                                            )}
                                        </div>
                                        <span className="font-semibold text-white">
                                            {selectedReview.cleanliness_rating}
                                        </span>
                                    </div>
                                </div>
                                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                                    <p className="mb-2 text-xs text-gray-400">
                                        Safety
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {renderStars(
                                                selectedReview.safety_rating,
                                            )}
                                        </div>
                                        <span className="font-semibold text-white">
                                            {selectedReview.safety_rating}
                                        </span>
                                    </div>
                                </div>
                                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                                    <p className="mb-2 text-xs text-gray-400">
                                        Location
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {renderStars(
                                                selectedReview.location_rating,
                                            )}
                                        </div>
                                        <span className="font-semibold text-white">
                                            {selectedReview.location_rating}
                                        </span>
                                    </div>
                                </div>
                                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                                    <p className="mb-2 text-xs text-gray-400">
                                        Value
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {renderStars(
                                                selectedReview.value_rating,
                                            )}
                                        </div>
                                        <span className="font-semibold text-white">
                                            {selectedReview.value_rating}
                                        </span>
                                    </div>
                                </div>
                                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                                    <p className="mb-2 text-xs text-gray-400">
                                        Landlord
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {renderStars(
                                                selectedReview.landlord_rating,
                                            )}
                                        </div>
                                        <span className="font-semibold text-white">
                                            {selectedReview.landlord_rating}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <p className="mb-2 text-sm text-gray-400">
                                    Review:
                                </p>
                                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                                    <p className="whitespace-pre-wrap text-white">
                                        {selectedReview.content}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => {
                                    handleDelete(selectedReview.id);
                                    setSelectedReview(null);
                                }}
                                className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-500"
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
