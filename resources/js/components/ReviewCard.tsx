import { motion } from 'framer-motion';
import {
    Calendar,
    ShieldCheck,
    Star,
    ThumbsDown,
    ThumbsUp,
    User,
} from 'lucide-react';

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

    const StarRating = ({
        rating,
        label,
    }: {
        rating: number;
        label: string;
    }) => (
        <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">{label}</span>
            <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        size={12}
                        className={
                            star <= rating
                                ? 'fill-yellow-500 text-yellow-500'
                                : 'text-gray-300'
                        }
                    />
                ))}
                <span className="ml-1 text-xs font-semibold text-gray-700">
                    {rating.toFixed(1)}
                </span>
            </div>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl bg-white p-6 shadow-lg transition hover:shadow-xl"
        >
            {/* Header */}
            <div className="mb-4 flex items-start justify-between">
                <div className="flex-1">
                    <div className="mb-2 flex items-center gap-3">
                        <div
                            className={`flex items-center gap-1 rounded-full px-4 py-2 ${
                                review.overall_rating >= 4
                                    ? 'bg-green-100'
                                    : review.overall_rating >= 3
                                      ? 'bg-blue-100'
                                      : 'bg-yellow-100'
                            }`}
                        >
                            <Star
                                size={24}
                                className={`${getRatingColor(review.overall_rating)} fill-current`}
                            />
                            <span
                                className={`text-2xl font-bold ${getRatingColor(review.overall_rating)}`}
                            >
                                {review.overall_rating.toFixed(1)}
                            </span>
                        </div>
                        {review.is_verified_tenant && (
                            <span className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                <ShieldCheck size={14} />
                                Verified Tenant
                            </span>
                        )}
                    </div>
                    <h3 className="mb-1 text-xl font-bold text-gray-800">
                        {review.title}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                            <User size={14} />
                            <span>
                                {review.is_anonymous
                                    ? 'Anonymous'
                                    : review.user?.name || 'Unknown'}
                            </span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>
                                {new Date(
                                    review.created_at,
                                ).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Review Content */}
            <div className="mb-4">
                <p className="leading-relaxed text-gray-700">
                    {review.content}
                </p>
            </div>

            {/* Pros & Cons */}
            {((review.pros && review.pros.length > 0) ||
                (review.cons && review.cons.length > 0)) && (
                <div className="mb-4 grid gap-4 md:grid-cols-2">
                    {review.pros && review.pros.length > 0 && (
                        <div className="rounded-lg border border-green-200 bg-green-50 p-3">
                            <p className="mb-2 flex items-center gap-2 font-semibold text-green-800">
                                <ThumbsUp size={16} />
                                Pros
                            </p>
                            <ul className="space-y-1 text-sm text-gray-700">
                                {review.pros.map((pro, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-2"
                                    >
                                        <span className="mt-0.5 text-green-600">
                                            •
                                        </span>
                                        <span>{pro}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {review.cons && review.cons.length > 0 && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-3">
                            <p className="mb-2 flex items-center gap-2 font-semibold text-red-800">
                                <ThumbsDown size={16} />
                                Cons
                            </p>
                            <ul className="space-y-1 text-sm text-gray-700">
                                {review.cons.map((con, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-2"
                                    >
                                        <span className="mt-0.5 text-red-600">
                                            •
                                        </span>
                                        <span>{con}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}

            {/* Detailed Ratings */}
            <div className="mb-4 grid gap-3 rounded-lg bg-gray-50 p-4 md:grid-cols-2 lg:grid-cols-3">
                <StarRating
                    rating={review.cleanliness_rating}
                    label="Cleanliness"
                />
                <StarRating rating={review.safety_rating} label="Safety" />
                <StarRating rating={review.value_rating} label="Value" />
                <StarRating rating={review.location_rating} label="Location" />
                <StarRating rating={review.landlord_rating} label="Landlord" />
            </div>

            {/* Owner Response */}
            {review.owner_response && (
                <div className="mb-4 rounded border-l-4 border-blue-400 bg-blue-50 p-4">
                    <div className="mb-2 flex items-center gap-2">
                        <ShieldCheck size={16} className="text-blue-600" />
                        <span className="font-semibold text-blue-800">
                            Owner's Response
                        </span>
                        {review.owner_responded_at && (
                            <span className="text-xs text-gray-600">
                                •{' '}
                                {new Date(
                                    review.owner_responded_at,
                                ).toLocaleDateString()}
                            </span>
                        )}
                    </div>
                    <p className="text-sm text-gray-700">
                        {review.owner_response}
                    </p>
                </div>
            )}

            {/* Helpful Section */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Was this review helpful?</span>
                    <div className="flex items-center gap-2">
                        <span className="font-semibold text-green-600">
                            {review.helpful_count}
                        </span>
                        <span className="text-gray-400">|</span>
                        <span className="font-semibold text-red-600">
                            {review.not_helpful_count}
                        </span>
                    </div>
                </div>
                {(onHelpful || onNotHelpful) && (
                    <div className="flex gap-2">
                        {onHelpful && (
                            <button
                                onClick={() => onHelpful(review.id)}
                                className="flex items-center gap-1 rounded-lg px-3 py-1 text-sm font-semibold text-green-600 transition hover:bg-green-50"
                            >
                                <ThumbsUp size={16} />
                                Helpful
                            </button>
                        )}
                        {onNotHelpful && (
                            <button
                                onClick={() => onNotHelpful(review.id)}
                                className="flex items-center gap-1 rounded-lg px-3 py-1 text-sm font-semibold text-red-600 transition hover:bg-red-50"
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
