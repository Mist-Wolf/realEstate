import { Head, useForm } from '@inertiajs/react';
import {
    Bed,
    DollarSign,
    Home,
    Image as ImageIcon,
    MapPin,
    X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import Layout from '../../layouts/Layout';

interface SubmitPropertyProps {
    auth?: {
        user?: any;
    };
}

export default function SubmitProperty({ auth }: SubmitPropertyProps) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        type: '',
        bedrooms: '',
        bathrooms: '',
        price: '',
        address: '',
        location: '',
        latitude: '',
        longitude: '',
        furnished: false,
        status: 'available',
        images: [] as File[],
    });

    const [imagePreviews, setImagePreviews] = useState<string[]>([]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            const newImages = [...data.images, ...files].slice(0, 5); // Max 5 images
            setData('images', newImages);

            // Create previews
            const previews: string[] = [];
            newImages.forEach((file) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    previews.push(reader.result as string);
                    if (previews.length === newImages.length) {
                        setImagePreviews(previews);
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeImage = (index: number) => {
        const newImages = data.images.filter((_, i) => i !== index);
        setData('images', newImages);
        setImagePreviews(imagePreviews.filter((_, i) => i !== index));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/submit-property');
    };

    return (
        <Layout auth={auth}>
            <Head title="Submit Property" />

            <div className="min-h-screen bg-gradient-to-br from-[#e1f2f7] to-white px-4 py-12">
                <div className="mx-auto max-w-5xl">
                    {/* Header */}
                    <div className="mb-12 text-center">
                        <h1 className="mb-4 text-4xl font-bold text-[#001730] md:text-5xl">
                            List Your Property
                        </h1>
                        <p className="text-lg text-gray-600">
                            Fill out the form below to list your property for
                            rent or sale
                        </p>
                    </div>

                    {/* Form */}
                    <div className="rounded-3xl bg-white p-8 shadow-2xl md:p-12">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Basic Information */}
                            <div>
                                <h3 className="mb-6 flex items-center gap-2 text-2xl font-bold text-[#001730]">
                                    <Home
                                        className="text-[#ef0d50]"
                                        size={28}
                                    />
                                    Basic Information
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="mb-2 block font-medium text-gray-700">
                                            Property Title *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.title}
                                            onChange={(e) =>
                                                setData('title', e.target.value)
                                            }
                                            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            placeholder="e.g., Luxury 3BR Apartment in Downtown"
                                            required
                                        />
                                        {errors.title && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.title}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="mb-2 block font-medium text-gray-700">
                                            Description *
                                        </label>
                                        <textarea
                                            value={data.description}
                                            onChange={(e) =>
                                                setData(
                                                    'description',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            rows={6}
                                            placeholder="Describe your property in detail..."
                                            required
                                        />
                                        {errors.description && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.description}
                                            </p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block font-medium text-gray-700">
                                                Listing Type *
                                            </label>
                                            <select
                                                value={data.type}
                                                onChange={(e) =>
                                                    setData(
                                                        'type',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                required
                                            >
                                                <option value="">
                                                    Select Type
                                                </option>
                                                <option value="rent">
                                                    For Rent
                                                </option>
                                                <option value="sale">
                                                    For Sale
                                                </option>
                                            </select>
                                            {errors.type && (
                                                <p className="mt-1 text-sm text-red-500">
                                                    {errors.type}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-2 block font-medium text-gray-700">
                                                Status *
                                            </label>
                                            <select
                                                value={data.status}
                                                onChange={(e) =>
                                                    setData(
                                                        'status',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                required
                                            >
                                                <option value="available">
                                                    Available
                                                </option>
                                                <option value="sold">
                                                    Sold
                                                </option>
                                                <option value="rented">
                                                    Rented
                                                </option>
                                            </select>
                                            {errors.status && (
                                                <p className="mt-1 text-sm text-red-500">
                                                    {errors.status}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Property Details */}
                            <div>
                                <h3 className="mb-6 flex items-center gap-2 text-2xl font-bold text-[#001730]">
                                    <Bed className="text-[#ef0d50]" size={28} />
                                    Property Details
                                </h3>
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                    <div>
                                        <label className="mb-2 block font-medium text-gray-700">
                                            Bedrooms *
                                        </label>
                                        <input
                                            type="number"
                                            value={data.bedrooms}
                                            onChange={(e) =>
                                                setData(
                                                    'bedrooms',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            placeholder="0"
                                            min="1"
                                            max="10"
                                            required
                                        />
                                        {errors.bedrooms && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.bedrooms}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="mb-2 block font-medium text-gray-700">
                                            Bathrooms *
                                        </label>
                                        <input
                                            type="number"
                                            value={data.bathrooms}
                                            onChange={(e) =>
                                                setData(
                                                    'bathrooms',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            placeholder="0"
                                            min="1"
                                            max="10"
                                            required
                                        />
                                        {errors.bathrooms && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.bathrooms}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="mb-2 block font-medium text-gray-700">
                                            Furnished
                                        </label>
                                        <div className="flex h-[50px] items-center rounded-xl border-2 border-gray-200 px-4">
                                            <input
                                                type="checkbox"
                                                checked={data.furnished}
                                                onChange={(e) =>
                                                    setData(
                                                        'furnished',
                                                        e.target.checked,
                                                    )
                                                }
                                                className="h-5 w-5 rounded border-gray-300 bg-gray-100 text-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                            />
                                            <label className="ml-3 font-medium text-gray-700">
                                                Fully Furnished
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Price & Location */}
                            <div>
                                <h3 className="mb-6 flex items-center gap-2 text-2xl font-bold text-[#001730]">
                                    <DollarSign
                                        className="text-[#ef0d50]"
                                        size={28}
                                    />
                                    Price & Location
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="mb-2 block font-medium text-gray-700">
                                            Price *{' '}
                                            {data.type === 'rent'
                                                ? '(per month)'
                                                : ''}
                                        </label>
                                        <div className="relative">
                                            <span className="absolute top-1/2 left-4 -translate-y-1/2 font-bold text-gray-500">
                                                $
                                            </span>
                                            <input
                                                type="number"
                                                value={data.price}
                                                onChange={(e) =>
                                                    setData(
                                                        'price',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 py-3 pr-4 pl-8 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                placeholder="Enter price"
                                                min="0"
                                                required
                                            />
                                        </div>
                                        {errors.price && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.price}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="mb-2 block font-medium text-gray-700">
                                            Full Address *
                                        </label>
                                        <div className="relative">
                                            <MapPin
                                                className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                                size={20}
                                            />
                                            <input
                                                type="text"
                                                value={data.address}
                                                onChange={(e) =>
                                                    setData(
                                                        'address',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 py-3 pr-4 pl-11 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                placeholder="123 Main St, City, State, ZIP"
                                                required
                                            />
                                        </div>
                                        {errors.address && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.address}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="mb-2 block font-medium text-gray-700">
                                            Location/Area (Optional)
                                        </label>
                                        <div className="relative">
                                            <MapPin
                                                className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                                size={20}
                                            />
                                            <input
                                                type="text"
                                                value={data.location}
                                                onChange={(e) =>
                                                    setData(
                                                        'location',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 py-3 pr-4 pl-11 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                placeholder="e.g., Downtown, Suburb Area"
                                            />
                                        </div>
                                        <p className="mt-1 text-xs text-gray-500">
                                            The neighborhood or area name
                                        </p>
                                        {errors.location && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.location}
                                            </p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block font-medium text-gray-700">
                                                Latitude (Optional)
                                            </label>
                                            <input
                                                type="number"
                                                step="any"
                                                value={data.latitude}
                                                onChange={(e) =>
                                                    setData(
                                                        'latitude',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                placeholder="e.g., 40.7128"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block font-medium text-gray-700">
                                                Longitude (Optional)
                                            </label>
                                            <input
                                                type="number"
                                                step="any"
                                                value={data.longitude}
                                                onChange={(e) =>
                                                    setData(
                                                        'longitude',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 transition focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                placeholder="e.g., -74.0060"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Images */}
                            <div>
                                <h3 className="mb-6 flex items-center gap-2 text-2xl font-bold text-[#001730]">
                                    <ImageIcon
                                        className="text-[#ef0d50]"
                                        size={28}
                                    />
                                    Property Images *
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="mb-2 block font-medium text-gray-700">
                                            Upload Images (Min: 1, Max: 5)
                                        </label>
                                        <div className="cursor-pointer rounded-xl border-2 border-dashed border-gray-300 p-8 text-center transition hover:border-[#ef0d50]">
                                            <input
                                                type="file"
                                                onChange={handleImageChange}
                                                accept="image/*"
                                                multiple
                                                className="hidden"
                                                id="image-upload"
                                                disabled={
                                                    data.images.length >= 5
                                                }
                                            />
                                            <label
                                                htmlFor="image-upload"
                                                className="cursor-pointer"
                                            >
                                                <ImageIcon
                                                    className="mx-auto mb-4 text-gray-400"
                                                    size={48}
                                                />
                                                <p className="mb-2 text-gray-600">
                                                    Click to upload or drag and
                                                    drop
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    PNG, JPG, JPEG, WEBP up to
                                                    5MB
                                                </p>
                                                <p className="mt-2 text-sm text-gray-500">
                                                    {data.images.length} of 5
                                                    images uploaded
                                                </p>
                                            </label>
                                        </div>
                                        {errors.images && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.images}
                                            </p>
                                        )}
                                    </div>

                                    {/* Image Previews */}
                                    {imagePreviews.length > 0 && (
                                        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
                                            {imagePreviews.map(
                                                (preview, index) => (
                                                    <div
                                                        key={index}
                                                        className="group relative"
                                                    >
                                                        <img
                                                            src={preview}
                                                            alt={`Preview ${index + 1}`}
                                                            className="h-32 w-full rounded-lg object-cover"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                removeImage(
                                                                    index,
                                                                )
                                                            }
                                                            className="absolute top-2 right-2 rounded-full bg-red-500 p-1 text-white opacity-0 transition group-hover:opacity-100"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={
                                        processing || data.images.length === 0
                                    }
                                    className="w-full rounded-xl bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] px-12 py-4 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 md:w-auto"
                                >
                                    {processing
                                        ? 'Submitting...'
                                        : 'Submit Property'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
