import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    Home, MapPin, DollarSign, Bed, Bath, Image as ImageIcon, 
    X, Upload, Check, AlertCircle, Navigation 
} from 'lucide-react';
import Layout from '../../layouts/Layout';

interface PropertyCreateProps {
    auth: {
        user: any;
    };
    errors: any;
}

export default function PropertyCreate({ auth, errors }: PropertyCreateProps) {
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const [geocoding, setGeocoding] = useState(false);
    
    const { data, setData, post, processing, reset } = useForm({
        title: '',
        description: '',
        type: 'rent' as 'rent' | 'sale',
        price: '',
        bedrooms: 1,
        bathrooms: 1,
        furnished: false,
        latitude: '',
        longitude: '',
        address: '',
        location: '',
        images: [] as File[],
    });

    // Geocode address to get coordinates
    const geocodeAddress = async () => {
        if (!data.address) {
            alert('Please enter an address first');
            return;
        }

        setGeocoding(true);
        try {
            // Using Nominatim (OpenStreetMap) - free geocoding service
            const query = `${data.address}, ${data.location || 'Zambia'}`;
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`
            );
            const results = await response.json();

            if (results && results.length > 0) {
                setData({
                    ...data,
                    latitude: results[0].lat,
                    longitude: results[0].lon,
                });
                alert('Location found! Coordinates updated.');
            } else {
                alert('Location not found. Please enter coordinates manually or try a different address.');
            }
        } catch (error) {
            console.error('Geocoding error:', error);
            alert('Error finding location. Please enter coordinates manually.');
        } finally {
            setGeocoding(false);
        }
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        const newImages = [...data.images, ...files].slice(0, 5); // Max 5 images
        
        setData('images', newImages);
        
        // Create previews
        const newPreviews: string[] = [];
        newImages.forEach(file => {
            const reader = new FileReader();
            reader.onloadend = () => {
                newPreviews.push(reader.result as string);
                if (newPreviews.length === newImages.length) {
                    setImagePreviews(newPreviews);
                }
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (index: number) => {
        const newImages = data.images.filter((_, i) => i !== index);
        setData('images', newImages);
        setImagePreviews(imagePreviews.filter((_, i) => i !== index));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/agent/properties', {
            forceFormData: true,
            onSuccess: () => {
                reset();
                setImagePreviews([]);
            },
        });
    };

    return (
        <Layout auth={auth}>
            <Head title="Add New Property" />

            {/* Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-48 bg-gradient-to-r from-[#001730] to-[#002347] flex items-center justify-center"
            >
                <div className="text-center">
                    <h1 className="text-4xl text-white font-light mb-2">Add New Property</h1>
                    <p className="text-gray-300">List your property for rent or sale</p>
                </div>
            </motion.div>

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={handleSubmit}
                        className="bg-white rounded-lg shadow-lg p-8"
                    >
                        {/* Basic Information */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-[#ef0d50] mb-6 pb-2 border-b-2 border-[#e5bace]">
                                Basic Information
                            </h2>
                            
                            <div className="space-y-6">
                                {/* Title */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Property Title *
                                    </label>
                                    <div className="relative">
                                        <Home className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="text"
                                            value={data.title}
                                            onChange={e => setData('title', e.target.value)}
                                            placeholder="e.g., Modern 3-Bedroom Apartment in Lusaka"
                                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                            required
                                        />
                                    </div>
                                    {errors.title && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            <AlertCircle size={14} /> {errors.title}
                                        </p>
                                    )}
                                </div>

                                {/* Type and Price */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Property Type *
                                        </label>
                                        <select
                                            value={data.type}
                                            onChange={e => setData('type', e.target.value as 'rent' | 'sale')}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                        >
                                            <option value="rent">For Rent</option>
                                            <option value="sale">For Sale</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Price (ZMW) * {data.type === 'rent' && '/ month'}
                                        </label>
                                        <div className="relative">
                                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                            <input
                                                type="number"
                                                value={data.price}
                                                onChange={e => setData('price', e.target.value)}
                                                placeholder="0.00"
                                                step="0.01"
                                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                                required
                                            />
                                        </div>
                                        {errors.price && (
                                            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                                <AlertCircle size={14} /> {errors.price}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Bedrooms and Bathrooms */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Bedrooms *
                                        </label>
                                        <div className="relative">
                                            <Bed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                            <input
                                                type="number"
                                                value={data.bedrooms}
                                                onChange={e => setData('bedrooms', parseInt(e.target.value))}
                                                min="0"
                                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Bathrooms *
                                        </label>
                                        <div className="relative">
                                            <Bath className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                            <input
                                                type="number"
                                                value={data.bathrooms}
                                                onChange={e => setData('bathrooms', parseInt(e.target.value))}
                                                min="0"
                                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Furnished */}
                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        id="furnished"
                                        checked={data.furnished}
                                        onChange={e => setData('furnished', e.target.checked)}
                                        className="w-5 h-5 text-[#ef0d50] border-gray-300 rounded focus:ring-[#ef0d50]"
                                    />
                                    <label htmlFor="furnished" className="text-sm font-semibold text-gray-700 cursor-pointer">
                                        Property is furnished
                                    </label>
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Description *
                                    </label>
                                    <textarea
                                        value={data.description}
                                        onChange={e => setData('description', e.target.value)}
                                        placeholder="Describe your property in detail..."
                                        rows={6}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                        required
                                    />
                                    {errors.description && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            <AlertCircle size={14} /> {errors.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-[#ef0d50] mb-6 pb-2 border-b-2 border-[#e5bace]">
                                Location
                            </h2>
                            
                            <div className="space-y-6">
                                {/* Address */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Full Address *
                                    </label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="text"
                                            value={data.address}
                                            onChange={e => setData('address', e.target.value)}
                                            placeholder="e.g., 123 Independence Ave, Lusaka"
                                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                            required
                                        />
                                    </div>
                                    {errors.address && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            <AlertCircle size={14} /> {errors.address}
                                        </p>
                                    )}
                                </div>

                                {/* Location/Area */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Location/Area *
                                    </label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="text"
                                            value={data.location}
                                            onChange={e => setData('location', e.target.value)}
                                            placeholder="e.g., Longacres, Kabulonga, Roma"
                                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                            required
                                        />
                                    </div>
                                    <p className="mt-1 text-xs text-gray-500">The neighborhood or area name</p>
                                    {errors.location && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            <AlertCircle size={14} /> {errors.location}
                                        </p>
                                    )}
                                </div>

                                {/* Coordinates */}
                                <div className="space-y-4">
                                    {/* Auto-locate button */}
                                    <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                        <Navigation size={20} className="text-blue-600" />
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-gray-700">Auto-locate from address</p>
                                            <p className="text-xs text-gray-600">Click to automatically get coordinates from your address</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={geocodeAddress}
                                            disabled={geocoding || !data.address}
                                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold"
                                        >
                                            {geocoding ? 'Finding...' : 'Find Location'}
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Latitude {data.latitude && <span className="text-green-600 text-xs">✓</span>}
                                            </label>
                                            <input
                                                type="text"
                                                value={data.latitude}
                                                onChange={e => setData('latitude', e.target.value)}
                                                placeholder="-15.4167 (Lusaka)"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                            />
                                            <p className="mt-1 text-xs text-gray-500">Required for map display</p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Longitude {data.longitude && <span className="text-green-600 text-xs">✓</span>}
                                            </label>
                                            <input
                                                type="text"
                                                value={data.longitude}
                                                onChange={e => setData('longitude', e.target.value)}
                                                placeholder="28.2833 (Lusaka)"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                            />
                                            <p className="mt-1 text-xs text-gray-500">Required for map display</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Images */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-[#ef0d50] mb-6 pb-2 border-b-2 border-[#e5bace]">
                                Property Images
                            </h2>
                            
                            <div className="space-y-4">
                                {/* Image Previews */}
                                {imagePreviews.length > 0 && (
                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                        {imagePreviews.map((preview, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="relative group"
                                            >
                                                <img
                                                    src={preview}
                                                    alt={`Preview ${index + 1}`}
                                                    className="w-full h-32 object-cover rounded-lg border-2 border-gray-300"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(index)}
                                                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition"
                                                >
                                                    <X size={16} />
                                                </button>
                                                {index === 0 && (
                                                    <div className="absolute bottom-2 left-2 px-2 py-1 bg-[#ef0d50] text-white text-xs rounded">
                                                        Main
                                                    </div>
                                                )}
                                            </motion.div>
                                        ))}
                                    </div>
                                )}

                                {/* Upload Button */}
                                {imagePreviews.length < 5 && (
                                    <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#ef0d50] transition bg-gray-50 hover:bg-[#e1f2f7]">
                                        <div className="text-center">
                                            <Upload size={48} className="mx-auto mb-4 text-gray-400" />
                                            <p className="text-sm text-gray-600 mb-1">
                                                Click to upload images
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                PNG, JPG up to 5MB (max 5 images)
                                            </p>
                                        </div>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            multiple
                                            onChange={handleImageSelect}
                                            className="hidden"
                                        />
                                    </label>
                                )}

                                <p className="text-sm text-gray-600">
                                    <ImageIcon size={16} className="inline mr-1" />
                                    {imagePreviews.length} / 5 images selected. First image will be the main display.
                                </p>
                            </div>
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex gap-4 pt-6 border-t border-gray-200">
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#ef0d50] text-white rounded-lg hover:bg-[#eb3a70] transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                            >
                                {processing ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        Publishing...
                                    </>
                                ) : (
                                    <>
                                        <Check size={20} />
                                        Publish Property
                                    </>
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => window.history.back()}
                                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-semibold"
                            >
                                Cancel
                            </button>
                        </div>
                    </motion.form>
                </div>
            </div>
        </Layout>
    );
}
