import { Head, router, useForm } from '@inertiajs/react';
import Layout from '../../layouts/Layout';
import { motion } from 'framer-motion';
import { Star, MessageCircle, ThumbsUp, ThumbsDown, Home, User, Calendar, Filter } from 'lucide-react';
import { useState } from 'react';

interface Review {
    id: number;
    user: {
        id: number;
        name: string;
    } | null;
    boarding_house: {
        id: number;
        name: string;
    };
    overall_rating: number;
    cleanliness_rating: number;
    safety_rating: number;
    value_rating: number;
    location_rating: number;
    landlord_rating: number;
    title: string;
    content: string;
    pros: string[] | null;
    cons: string[] | null;
    is_anonymous: boolean;
    is_verified_tenant: boolean;
    owner_response: string | null;
    owner_responded_at: string | null;
    helpful_count: number;
    not_helpful_count: number;
    status: 'pending' | 'approved' | 'rejected' | 'flagged';
    created_at: string;
}

interface Props {
    auth: {
        user: any;
    };
    reviews: Review[];
}

export default function AgentReviewsManagement({ auth, reviews }: Props) {
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [respondingToId, setRespondingToId] = useState<number | null>(null);

    const { data: responseData, setData: setResponseData, post: postResponse, processing, reset } = useForm({
        response: '',
    });

    const statusCounts = {
        all: reviews.length,
        approved: reviews.filter(r => r.status === 'approved').length,
        pending: reviews.filter(r => r.status === 'pending').length,
        unanswered: reviews.filter(r => r.status === 'approved' && !r.owner_response).length,
    };

    const filteredReviews = statusFilter === 'all'
        ? reviews
        : statusFilter === 'unanswered'
        ? reviews.filter(r => r.status === 'approved' && !r.owner_response)
        : reviews.filter(r => r.status === statusFilter);

    const getRatingColor = (rating: number) => {
        if (rating >= 4.5) return 'text-green-600';
        if (rating >= 3.5) return 'text-blue-600';
        if (rating >= 2.5) return 'text-yellow-600';
        return 'text-red-600';
    };

    const StarRating = ({ rating, label }: { rating: number; label: string }) => (
        <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">{label}</span>
            <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        size={14}
                        className={star <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                    />
                ))}
                <span className="ml-1 font-semibold text-gray-700">{rating.toFixed(1)}</span>
            </div>
        </div>
    );

    const handleSubmitResponse = (reviewId: number) => {
        postResponse(`/reviews/${reviewId}/response`, {
            onSuccess: () => {
                reset();
                setRespondingToId(null);
                router.reload({ only: ['reviews'] });
            }
        });
    };

    return (
        <Layout user={auth.user}>
            <Head title="Manage Reviews" />

            <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-8 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="text-4xl font-bold text-gray-800 mb-2">Reviews Management</h1>
                        <p className="text-gray-600">
                            View and respond to reviews for your boarding houses
                        </p>
                    </motion.div>

                    {/* Status Filter */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 bg-white rounded-xl shadow-lg p-4"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <Filter size={20} className="text-gray-600" />
                            <span className="font-semibold text-gray-700">Filter Reviews:</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {[
                                { value: 'all', label: 'All Reviews', count: statusCounts.all },
                                { value: 'approved', label: 'Approved', count: statusCounts.approved },
                                { value: 'unanswered', label: 'Needs Response', count: statusCounts.unanswered },
                                { value: 'pending', label: 'Pending', count: statusCounts.pending },
                            ].map((filter) => (
                                <button
                                    key={filter.value}
                                    onClick={() => setStatusFilter(filter.value)}
                                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                                        statusFilter === filter.value
                                            ? 'bg-[#ef0d50] text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {filter.label}
                                    <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                                        {filter.count}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Reviews List */}
                    {filteredReviews.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-xl shadow-lg p-12 text-center"
                        >
                            <Star size={64} className="mx-auto text-gray-300 mb-4" />
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                No reviews found
                            </h2>
                            <p className="text-gray-600">
                                {statusFilter === 'unanswered' 
                                    ? "Great! You've responded to all reviews."
                                    : "No reviews match this filter."}
                            </p>
                        </motion.div>
                    ) : (
                        <div className="space-y-6">
                            {filteredReviews.map((review, index) => (
                                <motion.div
                                    key={review.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
                                >
                                    {/* Header */}
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className={`flex items-center gap-1 px-4 py-2 rounded-full ${
                                                    review.overall_rating >= 4 ? 'bg-green-100' :
                                                    review.overall_rating >= 3 ? 'bg-blue-100' :
                                                    'bg-yellow-100'
                                                }`}>
                                                    <Star 
                                                        size={24} 
                                                        className={`${getRatingColor(review.overall_rating)} fill-current`}
                                                    />
                                                    <span className={`text-2xl font-bold ${getRatingColor(review.overall_rating)}`}>
                                                        {review.overall_rating.toFixed(1)}
                                                    </span>
                                                </div>
                                                {review.is_verified_tenant && (
                                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                                                        ✓ Verified Tenant
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-800 mb-1">{review.title}</h3>
                                            <div className="flex items-center gap-4 text-sm text-gray-600">
                                                <div className="flex items-center gap-1">
                                                    <User size={14} />
                                                    <span>
                                                        {review.is_anonymous ? 'Anonymous' : review.user?.name || 'Unknown'}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Home size={14} />
                                                    <span>{review.boarding_house.name}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Calendar size={14} />
                                                    <span>{new Date(review.created_at).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Review Content */}
                                    <div className="mb-4">
                                        <p className="text-gray-700 leading-relaxed">{review.content}</p>
                                    </div>

                                    {/* Pros & Cons */}
                                    {(review.pros && review.pros.length > 0) || (review.cons && review.cons.length > 0) ? (
                                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                                            {review.pros && review.pros.length > 0 && (
                                                <div className="p-3 bg-green-50 rounded-lg">
                                                    <p className="font-semibold text-green-800 mb-2">👍 Pros</p>
                                                    <ul className="text-sm text-gray-700 space-y-1">
                                                        {review.pros.map((pro, i) => (
                                                            <li key={i}>• {pro}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                            {review.cons && review.cons.length > 0 && (
                                                <div className="p-3 bg-red-50 rounded-lg">
                                                    <p className="font-semibold text-red-800 mb-2">👎 Cons</p>
                                                    <ul className="text-sm text-gray-700 space-y-1">
                                                        {review.cons.map((con, i) => (
                                                            <li key={i}>• {con}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    ) : null}

                                    {/* Detailed Ratings */}
                                    <div className="grid md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                                        <StarRating rating={review.cleanliness_rating} label="Cleanliness" />
                                        <StarRating rating={review.safety_rating} label="Safety" />
                                        <StarRating rating={review.value_rating} label="Value" />
                                        <StarRating rating={review.location_rating} label="Location" />
                                        <StarRating rating={review.landlord_rating} label="Landlord" />
                                    </div>

                                    {/* Helpful Stats */}
                                    <div className="flex items-center gap-4 mb-4 text-sm">
                                        <div className="flex items-center gap-1 text-green-600">
                                            <ThumbsUp size={16} />
                                            <span>{review.helpful_count} helpful</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-red-600">
                                            <ThumbsDown size={16} />
                                            <span>{review.not_helpful_count} not helpful</span>
                                        </div>
                                    </div>

                                    {/* Owner Response Section */}
                                    {review.owner_response ? (
                                        <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
                                            <div className="flex items-center gap-2 mb-2">
                                                <MessageCircle size={18} className="text-blue-600" />
                                                <span className="font-semibold text-blue-800">Your Response</span>
                                                {review.owner_responded_at && (
                                                    <span className="text-xs text-gray-600">
                                                        • {new Date(review.owner_responded_at).toLocaleDateString()}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-gray-700">{review.owner_response}</p>
                                        </div>
                                    ) : review.status === 'approved' && (
                                        <div>
                                            {respondingToId === review.id ? (
                                                <div className="p-4 bg-gray-50 rounded-lg">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Write Your Response
                                                    </label>
                                                    <textarea
                                                        value={responseData.response}
                                                        onChange={e => setResponseData('response', e.target.value)}
                                                        rows={4}
                                                        placeholder="Thank the reviewer and address any concerns professionally..."
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-[#ef0d50] mb-3"
                                                        required
                                                    />
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => {
                                                                setRespondingToId(null);
                                                                reset();
                                                            }}
                                                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                                                        >
                                                            Cancel
                                                        </button>
                                                        <button
                                                            onClick={() => handleSubmitResponse(review.id)}
                                                            disabled={processing || !responseData.response.trim()}
                                                            className="px-6 py-2 bg-[#ef0d50] text-white rounded-lg hover:bg-[#d00b45] transition font-semibold disabled:opacity-50"
                                                        >
                                                            {processing ? 'Submitting...' : 'Submit Response'}
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => setRespondingToId(review.id)}
                                                    className="w-full px-4 py-3 bg-[#ef0d50] text-white rounded-lg hover:bg-[#d00b45] transition font-semibold flex items-center justify-center gap-2"
                                                >
                                                    <MessageCircle size={18} />
                                                    Respond to Review
                                                </button>
                                            )}
                                        </div>
                                    )}

                                    {review.status === 'pending' && (
                                        <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded text-sm text-yellow-800">
                                            ⏳ This review is pending admin approval
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
