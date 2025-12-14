import { motion } from 'framer-motion';
import { Star, ThumbsUp, ThumbsDown, User, Calendar, ShieldCheck } from 'lucide-react';

interface Review {
    id: number;
    user: {
        id: number;
        name: string;
    } | null;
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
    created_at: string;
}

interface Props {
    review: Review;
    onHelpful?: (reviewId: number) => void;
    onNotHelpful?: (reviewId: number) => void;
}

export default function ReviewCard({ review, onHelpful, onNotHelpful }: Props) {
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
                        size={12}
                        className={star <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                    />
                ))}
                <span className="ml-1 font-semibold text-gray-700 text-xs">{rating.toFixed(1)}</span>
            </div>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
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
                            <span className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                                <ShieldCheck size={14} />
                                Verified Tenant
                            </span>
                        )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{review.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                            <User size={14} />
                            <span>
                                {review.is_anonymous ? 'Anonymous' : review.user?.name || 'Unknown'}
                            </span>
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
            {((review.pros && review.pros.length > 0) || (review.cons && review.cons.length > 0)) && (
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                    {review.pros && review.pros.length > 0 && (
                        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                            <p className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                                <ThumbsUp size={16} />
                                Pros
                            </p>
                            <ul className="text-sm text-gray-700 space-y-1">
                                {review.pros.map((pro, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="text-green-600 mt-0.5">•</span>
                                        <span>{pro}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {review.cons && review.cons.length > 0 && (
                        <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                            <p className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                                <ThumbsDown size={16} />
                                Cons
                            </p>
                            <ul className="text-sm text-gray-700 space-y-1">
                                {review.cons.map((con, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="text-red-600 mt-0.5">•</span>
                                        <span>{con}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}

            {/* Detailed Ratings */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4 p-4 bg-gray-50 rounded-lg">
                <StarRating rating={review.cleanliness_rating} label="Cleanliness" />
                <StarRating rating={review.safety_rating} label="Safety" />
                <StarRating rating={review.value_rating} label="Value" />
                <StarRating rating={review.location_rating} label="Location" />
                <StarRating rating={review.landlord_rating} label="Landlord" />
            </div>

            {/* Owner Response */}
            {review.owner_response && (
                <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded mb-4">
                    <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck size={16} className="text-blue-600" />
                        <span className="font-semibold text-blue-800">Owner's Response</span>
                        {review.owner_responded_at && (
                            <span className="text-xs text-gray-600">
                                • {new Date(review.owner_responded_at).toLocaleDateString()}
                            </span>
                        )}
                    </div>
                    <p className="text-gray-700 text-sm">{review.owner_response}</p>
                </div>
            )}

            {/* Helpful Section */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Was this review helpful?</span>
                    <div className="flex items-center gap-2">
                        <span className="text-green-600 font-semibold">{review.helpful_count}</span>
                        <span className="text-gray-400">|</span>
                        <span className="text-red-600 font-semibold">{review.not_helpful_count}</span>
                    </div>
                </div>
                {(onHelpful || onNotHelpful) && (
                    <div className="flex gap-2">
                        {onHelpful && (
                            <button
                                onClick={() => onHelpful(review.id)}
                                className="flex items-center gap-1 px-3 py-1 text-green-600 hover:bg-green-50 rounded-lg transition text-sm font-semibold"
                            >
                                <ThumbsUp size={16} />
                                Helpful
                            </button>
                        )}
                        {onNotHelpful && (
                            <button
                                onClick={() => onNotHelpful(review.id)}
                                className="flex items-center gap-1 px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition text-sm font-semibold"
                            >
                                <ThumbsDown size={16} />
                                Not Helpful
                            </button>
                        )}
                    </div>
                )}
            </div>
        </motion.div>
    );
}
