import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Home, MapPin, DollarSign, Bed, Bath, Image as ImageIcon, 
    X, Upload, Navigation 
} from 'lucide-react';

interface PropertyCreateModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function PropertyCreateModal({ isOpen, onClose }: PropertyCreateModalProps) {
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const [geocoding, setGeocoding] = useState(false);
    
    const { data, setData, post, processing, reset, errors } = useForm({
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

    const geocodeAddress = async () => {
        if (!data.address) {
            alert('Please enter an address first');
            return;
        }

        setGeocoding(true);
        try {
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
                alert('Location found!');
            } else {
                alert('Location not found. Please enter coordinates manually.');
            }
        } catch (error) {
            console.error('Geocoding error:', error);
            alert('Error finding location.');
        } finally {
            setGeocoding(false);
        }
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        const newImages = [...data.images, ...files].slice(0, 5);
        
        setData('images', newImages);
        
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
                onClose();
            },
        });
    };

    const handleClose = () => {
        reset();
        setImagePreviews([]);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex min-h-screen items-center justify-center p-4">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={handleClose}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
                        >
                            {/* Header */}
                            <div className="sticky top-0 bg-gradient-to-r from-[#001730] to-[#002347] px-6 py-4 flex items-center justify-between border-b border-gray-200 z-10">
                                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                    <Home size={28} />
                                    Add New Property
                                </h2>
                                <button
                                    onClick={handleClose}
                                    className="p-2 hover:bg-white/10 rounded-lg transition"
                                >
                                    <X size={24} className="text-white" />
                                </button>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="p-6 space-y-6">
                                {/* Basic Info */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Property Title *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.title}
                                            onChange={e => setData('title', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] text-gray-900"
                                            required
                                        />
                                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Type *
                                        </label>
                                        <select
                                            value={data.type}
                                            onChange={e => setData('type', e.target.value as 'rent' | 'sale')}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] text-gray-900"
                                        >
                                            <option value="rent">For Rent</option>
                                            <option value="sale">For Sale</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Price (K) *
                                        </label>
                                        <input
                                            type="number"
                                            value={data.price}
                                            onChange={e => setData('price', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] text-gray-900"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Bedrooms
                                        </label>
                                        <input
                                            type="number"
                                            value={data.bedrooms}
                                            onChange={e => setData('bedrooms', parseInt(e.target.value))}
                                            min="1"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] text-gray-900"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Bathrooms
                                        </label>
                                        <input
                                            type="number"
                                            value={data.bathrooms}
                                            onChange={e => setData('bathrooms', parseInt(e.target.value))}
                                            min="1"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] text-gray-900"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={data.furnished}
                                                onChange={e => setData('furnished', e.target.checked)}
                                                className="w-4 h-4 text-[#ef0d50] border-gray-300 rounded focus:ring-[#ef0d50]"
                                            />
                                            <span className="text-sm font-medium text-gray-700">Furnished</span>
                                        </label>
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Description
                                        </label>
                                        <textarea
                                            value={data.description}
                                            onChange={e => setData('description', e.target.value)}
                                            rows={4}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] text-gray-900"
                                        />
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-bold text-gray-800">Location</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Address *
                                            </label>
                                            <input
                                                type="text"
                                                value={data.address}
                                                onChange={e => setData('address', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] text-gray-900"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                City/Location
                                            </label>
                                            <input
                                                type="text"
                                                value={data.location}
                                                onChange={e => setData('location', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] text-gray-900"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Latitude
                                            </label>
                                            <input
                                                type="text"
                                                value={data.latitude}
                                                onChange={e => setData('latitude', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] text-gray-900"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Longitude
                                            </label>
                                            <input
                                                type="text"
                                                value={data.longitude}
                                                onChange={e => setData('longitude', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] text-gray-900"
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <button
                                                type="button"
                                                onClick={geocodeAddress}
                                                disabled={geocoding}
                                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2"
                                            >
                                                <Navigation size={18} />
                                                {geocoding ? 'Finding...' : 'Auto-find Coordinates'}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Images */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-bold text-gray-800">Images (Max 5)</h3>
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            multiple
                                            onChange={handleImageSelect}
                                            className="hidden"
                                            id="image-upload"
                                        />
                                        <label
                                            htmlFor="image-upload"
                                            className="flex flex-col items-center cursor-pointer"
                                        >
                                            <Upload size={48} className="text-gray-400 mb-2" />
                                            <span className="text-gray-600">Click to upload images</span>
                                        </label>
                                    </div>

                                    {imagePreviews.length > 0 && (
                                        <div className="grid grid-cols-3 gap-4">
                                            {imagePreviews.map((preview, index) => (
                                                <div key={index} className="relative">
                                                    <img
                                                        src={preview}
                                                        alt={`Preview ${index + 1}`}
                                                        className="w-full h-32 object-cover rounded-lg"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeImage(index)}
                                                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Submit Buttons */}
                                <div className="flex gap-4 pt-4 border-t">
                                    <button
                                        type="button"
                                        onClick={handleClose}
                                        className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-semibold"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="flex-1 px-6 py-3 bg-gradient-to-r from-[#ef0d50] to-[#eb3a70] text-white rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
                                    >
                                        {processing ? 'Creating...' : 'Create Property'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                </div>
            )}
        </AnimatePresence>
    );
}
