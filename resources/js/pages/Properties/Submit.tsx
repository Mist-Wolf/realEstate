import { Head, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import Layout from '../../layouts/Layout';
import { Home, MapPin, DollarSign, Bed, Bath, Image as ImageIcon, X } from 'lucide-react';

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
            newImages.forEach(file => {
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

            <div className="min-h-screen bg-gradient-to-br from-[#e1f2f7] to-white py-12 px-4">
                <div className="max-w-5xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-[#001730] mb-4">
                            List Your Property
                        </h1>
                        <p className="text-lg text-gray-600">
                            Fill out the form below to list your property for rent or sale
                        </p>
                    </div>

                    {/* Form */}
                    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Basic Information */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#001730] mb-6 flex items-center gap-2">
                                    <Home className="text-[#ef0d50]" size={28} />
                                    Basic Information
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-gray-700 font-medium mb-2">
                                            Property Title *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                            placeholder="e.g., Luxury 3BR Apartment in Downtown"
                                            required
                                        />
                                        {errors.title && (
                                            <p className="text-red-500 text-sm mt-1">{errors.title}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-medium mb-2">
                                            Description *
                                        </label>
                                        <textarea
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                            rows={6}
                                            placeholder="Describe your property in detail..."
                                            required
                                        />
                                        {errors.description && (
                                            <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-gray-700 font-medium mb-2">
                                                Listing Type *
                                            </label>
                                            <select
                                                value={data.type}
                                                onChange={(e) => setData('type', e.target.value)}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                                required
                                            >
                                                <option value="">Select Type</option>
                                                <option value="rent">For Rent</option>
                                                <option value="sale">For Sale</option>
                                            </select>
                                            {errors.type && (
                                                <p className="text-red-500 text-sm mt-1">{errors.type}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-gray-700 font-medium mb-2">
                                                Status *
                                            </label>
                                            <select
                                                value={data.status}
                                                onChange={(e) => setData('status', e.target.value)}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                                required
                                            >
                                                <option value="available">Available</option>
                                                <option value="sold">Sold</option>
                                                <option value="rented">Rented</option>
                                            </select>
                                            {errors.status && (
                                                <p className="text-red-500 text-sm mt-1">{errors.status}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Property Details */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#001730] mb-6 flex items-center gap-2">
                                    <Bed className="text-[#ef0d50]" size={28} />
                                    Property Details
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-medium mb-2">
                                            Bedrooms *
                                        </label>
                                        <input
                                            type="number"
                                            value={data.bedrooms}
                                            onChange={(e) => setData('bedrooms', e.target.value)}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                            placeholder="0"
                                            min="1"
                                            max="10"
                                            required
                                        />
                                        {errors.bedrooms && (
                                            <p className="text-red-500 text-sm mt-1">{errors.bedrooms}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-medium mb-2">
                                            Bathrooms *
                                        </label>
                                        <input
                                            type="number"
                                            value={data.bathrooms}
                                            onChange={(e) => setData('bathrooms', e.target.value)}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                            placeholder="0"
                                            min="1"
                                            max="10"
                                            required
                                        />
                                        {errors.bathrooms && (
                                            <p className="text-red-500 text-sm mt-1">{errors.bathrooms}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-medium mb-2">
                                            Furnished
                                        </label>
                                        <div className="flex items-center h-[50px] px-4 border-2 border-gray-200 rounded-xl">
                                            <input
                                                type="checkbox"
                                                checked={data.furnished}
                                                onChange={(e) => setData('furnished', e.target.checked)}
                                                className="w-5 h-5 text-[#ef0d50] bg-gray-100 border-gray-300 rounded focus:ring-[#ef0d50] focus:ring-2"
                                            />
                                            <label className="ml-3 text-gray-700 font-medium">
                                                Fully Furnished
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Price & Location */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#001730] mb-6 flex items-center gap-2">
                                    <DollarSign className="text-[#ef0d50]" size={28} />
                                    Price & Location
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-gray-700 font-medium mb-2">
                                            Price * {data.type === 'rent' ? '(per month)' : ''}
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">
                                                $
                                            </span>
                                            <input
                                                type="number"
                                                value={data.price}
                                                onChange={(e) => setData('price', e.target.value)}
                                                className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                                placeholder="Enter price"
                                                min="0"
                                                required
                                            />
                                        </div>
                                        {errors.price && (
                                            <p className="text-red-500 text-sm mt-1">{errors.price}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-medium mb-2">
                                            Full Address *
                                        </label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                            <input
                                                type="text"
                                                value={data.address}
                                                onChange={(e) => setData('address', e.target.value)}
                                                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                                placeholder="123 Main St, City, State, ZIP"
                                                required
                                            />
                                        </div>
                                        {errors.address && (
                                            <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-medium mb-2">
                                            Location/Area (Optional)
                                        </label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                            <input
                                                type="text"
                                                value={data.location}
                                                onChange={(e) => setData('location', e.target.value)}
                                                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                                placeholder="e.g., Downtown, Suburb Area"
                                            />
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1">The neighborhood or area name</p>
                                        {errors.location && (
                                            <p className="text-red-500 text-sm mt-1">{errors.location}</p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-gray-700 font-medium mb-2">
                                                Latitude (Optional)
                                            </label>
                                            <input
                                                type="number"
                                                step="any"
                                                value={data.latitude}
                                                onChange={(e) => setData('latitude', e.target.value)}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                                placeholder="e.g., 40.7128"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-gray-700 font-medium mb-2">
                                                Longitude (Optional)
                                            </label>
                                            <input
                                                type="number"
                                                step="any"
                                                value={data.longitude}
                                                onChange={(e) => setData('longitude', e.target.value)}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent transition"
                                                placeholder="e.g., -74.0060"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Images */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#001730] mb-6 flex items-center gap-2">
                                    <ImageIcon className="text-[#ef0d50]" size={28} />
                                    Property Images *
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-gray-700 font-medium mb-2">
                                            Upload Images (Min: 1, Max: 5)
                                        </label>
                                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#ef0d50] transition cursor-pointer">
                                            <input
                                                type="file"
                                                onChange={handleImageChange}
                                                accept="image/*"
                                                multiple
                                                className="hidden"
                                                id="image-upload"
                                                disabled={data.images.length >= 5}
                                            />
                                            <label htmlFor="image-upload" className="cursor-pointer">
                                                <ImageIcon className="mx-auto mb-4 text-gray-400" size={48} />
                                                <p className="text-gray-600 mb-2">
                                                    Click to upload or drag and drop
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    PNG, JPG, JPEG, WEBP up to 5MB
                                                </p>
                                                <p className="text-sm text-gray-500 mt-2">
                                                    {data.images.length} of 5 images uploaded
                                                </p>
                                            </label>
                                        </div>
                                        {errors.images && (
                                            <p className="text-red-500 text-sm mt-1">{errors.images}</p>
                                        )}
                                    </div>

                                    {/* Image Previews */}
                                    {imagePreviews.length > 0 && (
                                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                            {imagePreviews.map((preview, index) => (
                                                <div key={index} className="relative group">
                                                    <img
                                                        src={preview}
                                                        alt={`Preview ${index + 1}`}
                                                        className="w-full h-32 object-cover rounded-lg"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeImage(index)}
                                                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={processing || data.images.length === 0}
                                    className="w-full md:w-auto px-12 py-4 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white text-lg font-semibold rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 shadow-lg"
                                >
                                    {processing ? 'Submitting...' : 'Submit Property'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
