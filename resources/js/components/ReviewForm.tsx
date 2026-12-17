import { useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Minus, Plus, Star, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import { useState } from 'react';

interface Props {
    boardingHouseId: number;
    bookingId?: number;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function ReviewForm({
    boardingHouseId,
    bookingId,
    onSuccess,
    onCancel,
}: Props) {
    const [pros, setPros] = useState<string[]>(['']);
    const [cons, setCons] = useState<string[]>(['']);

    const { data, setData, post, processing, errors, reset } = useForm({
        boarding_house_id: boardingHouseId,
        booking_id: bookingId,
        overall_rating: 0,
        cleanliness_rating: 0,
        safety_rating: 0,
        value_rating: 0,
        location_rating: 0,
        landlord_rating: 0,
        title: '',
        content: '',
        pros: [] as string[],
        cons: [] as string[],
        is_anonymous: false,
    });

    const ratingCategories = [
        {
            key: 'overall_rating',
            label: 'Overall Experience',
            description: 'Your general impression',
        },
        {
            key: 'cleanliness_rating',
            label: 'Cleanliness',
            description: 'How clean and well-maintained',
        },
        {
            key: 'safety_rating',
            label: 'Safety & Security',
            description: 'How safe you felt',
        },
        {
            key: 'value_rating',
            label: 'Value for Money',
            description: 'Worth the price',
        },
        {
            key: 'location_rating',
            label: 'Location',
            description: 'Proximity to university',
        },
        {
            key: 'landlord_rating',
            label: 'Landlord',
            description: 'Responsiveness and helpfulness',
        },
    ];

    const StarRating = ({
        value,
        onChange,
        label,
        description,
    }: {
        value: number;
        onChange: (rating: number) => void;
        label: string;
        description: string;
    }) => (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-semibold text-gray-800">{label}</p>
                    <p className="text-xs text-gray-500">{description}</p>
                </div>
                <span className="text-2xl font-bold text-gray-700">
                    {value.toFixed(1)}
                </span>
            </div>
            <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        onClick={() => onChange(star)}
                        className="transition hover:scale-110"
                    >
                        <Star
                            size={36}
                            className={`${
                                star <= value
                                    ? 'fill-yellow-500 text-yellow-500'
                                    : 'text-gray-300 hover:text-yellow-200'
                            }`}
                        />
                    </button>
                ))}
            </div>
        </div>
    );

    const addPro = () => setPros([...pros, '']);
    const removePro = (index: number) =>
        setPros(pros.filter((_, i) => i !== index));
    const updatePro = (index: number, value: string) => {
        const newPros = [...pros];
        newPros[index] = value;
        setPros(newPros);
    };

    const addCon = () => setCons([...cons, '']);
    const removeCon = (index: number) =>
        setCons(cons.filter((_, i) => i !== index));
    const updateCon = (index: number, value: string) => {
        const newCons = [...cons];
        newCons[index] = value;
        setCons(newCons);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Filter out empty pros and cons
        const filteredPros = pros.filter((p) => p.trim() !== '');
        const filteredCons = cons.filter((c) => c.trim() !== '');

        setData('pros', filteredPros);
        setData('cons', filteredCons);
        post('/reviews', {
            onSuccess: () => {
                reset();
                setPros(['']);
                setCons(['']);
                if (onSuccess) onSuccess();
            },
        });
    };

    const allRatingsGiven = ratingCategories.every((cat) => {
        if (cat.key === 'overall_rating') return data.overall_rating > 0;
        if (cat.key === 'cleanliness_rating')
            return data.cleanliness_rating > 0;
        if (cat.key === 'safety_rating') return data.safety_rating > 0;
        if (cat.key === 'value_rating') return data.value_rating > 0;
        if (cat.key === 'location_rating') return data.location_rating > 0;
        return data.landlord_rating > 0;
    });

    return (
        <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6 rounded-xl bg-white p-6 shadow-lg"
        >
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">
                    Write a Review
                </h2>
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
                    >
                        <X size={24} />
                    </button>
                )}
            </div>

            {/* Rating Categories */}
            <div className="space-y-6">
                {ratingCategories.map((category) => (
                    <StarRating
                        key={category.key}
                        value={
                            data[category.key as keyof typeof data] as number
                        }
                        onChange={(rating) =>
                            setData(category.key as any, rating)
                        }
                        label={category.label}
                        description={category.description}
                    />
                ))}
            </div>

            {errors.overall_rating && (
                <p className="text-sm text-red-500">
                    Please provide all ratings
                </p>
            )}

            {/* Review Title */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Review Title *
                </label>
                <input
                    type="text"
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                    placeholder="Sum up your experience in one sentence"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                />
                {errors.title && (
                    <p className="mt-1 text-sm text-red-500">{errors.title}</p>
                )}
            </div>

            {/* Review Content */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Your Review *
                </label>
                <textarea
                    value={data.content}
                    onChange={(e) => setData('content', e.target.value)}
                    rows={6}
                    placeholder="Share your experience with future tenants. What did you like? What could be improved?"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                />
                {errors.content && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.content}
                    </p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                    Minimum 50 characters
                </p>
            </div>

            {/* Pros */}
            <div>
                <div className="mb-2 flex items-center justify-between">
                    <label className="block text-sm font-semibold text-gray-700">
                        <ThumbsUp
                            size={16}
                            className="mr-2 inline text-green-600"
                        />
                        What did you like? (Optional)
                    </label>
                    <button
                        type="button"
                        onClick={addPro}
                        className="flex items-center gap-1 text-sm font-semibold text-[#ef0d50] hover:text-[#d00b45]"
                    >
                        <Plus size={16} />
                        Add Pro
                    </button>
                </div>
                <div className="space-y-2">
                    {pros.map((pro, index) => (
                        <div key={index} className="flex gap-2">
                            <input
                                type="text"
                                value={pro}
                                onChange={(e) =>
                                    updatePro(index, e.target.value)
                                }
                                placeholder={`Pro #${index + 1}`}
                                className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-500"
                            />
                            {pros.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removePro(index)}
                                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                                >
                                    <Minus size={20} />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Cons */}
            <div>
                <div className="mb-2 flex items-center justify-between">
                    <label className="block text-sm font-semibold text-gray-700">
                        <ThumbsDown
                            size={16}
                            className="mr-2 inline text-red-600"
                        />
                        What could be improved? (Optional)
                    </label>
                    <button
                        type="button"
                        onClick={addCon}
                        className="flex items-center gap-1 text-sm font-semibold text-[#ef0d50] hover:text-[#d00b45]"
                    >
                        <Plus size={16} />
                        Add Con
                    </button>
                </div>
                <div className="space-y-2">
                    {cons.map((con, index) => (
                        <div key={index} className="flex gap-2">
                            <input
                                type="text"
                                value={con}
                                onChange={(e) =>
                                    updateCon(index, e.target.value)
                                }
                                placeholder={`Con #${index + 1}`}
                                className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                            />
                            {cons.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeCon(index)}
                                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                                >
                                    <Minus size={20} />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Anonymous Option */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4">
                <input
                    type="checkbox"
                    id="anonymous"
                    checked={data.is_anonymous}
                    onChange={(e) => setData('is_anonymous', e.target.checked)}
                    className="h-5 w-5 rounded text-[#ef0d50] focus:ring-[#ef0d50]"
                />
                <label
                    htmlFor="anonymous"
                    className="cursor-pointer text-sm text-gray-700"
                >
                    <span className="font-semibold">Post anonymously</span>
                    <p className="text-xs text-gray-500">
                        Your name will not be shown publicly
                    </p>
                </label>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 border-t pt-6">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg bg-gray-200 px-8 py-3 font-semibold text-gray-700 transition hover:bg-gray-300"
                    >
                        Cancel
                    </button>
                )}
                <button
                    type="submit"
                    disabled={
                        processing ||
                        !allRatingsGiven ||
                        !data.title ||
                        !data.content
                    }
                    className="flex-1 rounded-lg bg-[#ef0d50] px-8 py-3 font-semibold text-white transition hover:bg-[#d00b45] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {processing ? 'Submitting...' : 'Submit Review'}
                </button>
            </div>

            {!allRatingsGiven && (
                <p className="text-center text-sm text-yellow-600">
                    Please provide ratings for all categories before submitting
                </p>
            )}
        </motion.form>
    );
}
