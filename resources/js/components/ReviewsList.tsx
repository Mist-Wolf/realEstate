import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import ReviewCard from './ReviewCard';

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
    reviews: Review[];
    averageRating: number;
    totalReviews: number;
    ratingsBreakdown?: {
        overall: number;
        cleanliness: number;
        safety: number;
        value: number;
        location: number;
        landlord: number;
    };
    onHelpful?: (reviewId: number) => void;
    onNotHelpful?: (reviewId: number) => void;
}

export default function ReviewsList({
    reviews,
    averageRating,
    totalReviews,
    ratingsBreakdown,
    onHelpful,
    onNotHelpful,
}: Props) {
    const RatingBar = ({
        rating,
        label,
    }: {
        rating: number;
        label: string;
    }) => (
        <div className="flex items-center gap-3">
            <span className="w-24 text-sm text-gray-600">{label}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                <div
                    className="h-full rounded-full bg-yellow-500 transition-all duration-500"
                    style={{ width: `${(rating / 5) * 100}%` }}
                />
            </div>
            <span className="w-8 text-sm font-semibold text-gray-700">
                {rating.toFixed(1)}
            </span>
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Overall Rating Summary */}
            {totalReviews > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl bg-white p-6 shadow-lg"
                >
                    <h3 className="mb-6 text-2xl font-bold text-gray-800">
                        Rating Summary
                    </h3>

                    <div className="grid gap-8 md:grid-cols-2">
                        {/* Overall Score */}
                        <div className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-yellow-50 to-orange-50 p-6">
                            <div className="mb-2 text-6xl font-bold text-gray-800">
                                {averageRating.toFixed(1)}
                            </div>
                            <div className="mb-2 flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        size={24}
                                        className={
                                            star <= Math.round(averageRating)
                                                ? 'fill-yellow-500 text-yellow-500'
                                                : 'text-gray-300'
                                        }
                                    />
                                ))}
                            </div>
                            <p className="font-medium text-gray-600">
                                Based on {totalReviews}{' '}
                                {totalReviews === 1 ? 'review' : 'reviews'}
                            </p>
                        </div>

                        {/* Category Breakdown */}
                        {ratingsBreakdown && (
                            <div className="space-y-3">
                                <RatingBar
                                    rating={ratingsBreakdown.cleanliness}
                                    label="Cleanliness"
                                />
                                <RatingBar
                                    rating={ratingsBreakdown.safety}
                                    label="Safety"
                                />
                                <RatingBar
                                    rating={ratingsBreakdown.value}
                                    label="Value"
                                />
                                <RatingBar
                                    rating={ratingsBreakdown.location}
                                    label="Location"
                                />
                                <RatingBar
                                    rating={ratingsBreakdown.landlord}
                                    label="Landlord"
                                />
                            </div>
                        )}
                    </div>
                </motion.div>
            )}

            {/* Reviews List */}
            {reviews.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-xl bg-white p-12 text-center shadow-lg"
                >
                    <Star size={64} className="mx-auto mb-4 text-gray-300" />
                    <h3 className="mb-2 text-2xl font-bold text-gray-800">
                        No Reviews Yet
                    </h3>
                    <p className="text-gray-600">
                        Be the first to share your experience!
                    </p>
                </motion.div>
            ) : (
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-gray-800">
                        Reviews ({totalReviews})
                    </h3>
                    {reviews.map((review, index) => (
                        <div
                            key={review.id}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <ReviewCard
                                review={review}
                                onHelpful={onHelpful}
                                onNotHelpful={onNotHelpful}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
