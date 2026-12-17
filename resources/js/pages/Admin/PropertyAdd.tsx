import { Head, useForm } from '@inertiajs/react';
import { Upload } from 'lucide-react';
import { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

interface PropertyAddProps {
    admin: {
        a_fname: string;
        a_lname: string;
        a_email: string;
    };
    states: Array<{
        sid: number;
        sname: string;
    }>;
}

export default function PropertyAdd({ admin, states }: PropertyAddProps) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        type: '',
        bedroom: '',
        bathroom: '',
        kitchen: '',
        balcony: '',
        hall: '',
        floor: '',
        totalfloor: '',
        area: '',
        price: '',
        location: '',
        city: '',
        state: '',
        description: '',
        image: null as File | null,
        image2: null as File | null,
        image3: null as File | null,
        image4: null as File | null,
        image5: null as File | null,
        status: 'available',
    });

    const [previews, setPreviews] = useState<string[]>([]);

    const handleImageChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        imageNumber: number,
    ) => {
        const file = e.target.files?.[0];
        if (file) {
            const imageKey =
                imageNumber === 1
                    ? 'image'
                    : (`image${imageNumber}` as
                          | 'image2'
                          | 'image3'
                          | 'image4'
                          | 'image5');
            setData(imageKey, file);

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                const newPreviews = [...previews];
                newPreviews[imageNumber - 1] = reader.result as string;
                setPreviews(newPreviews);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/properties/add');
    };

    return (
        <AdminLayout>
            <Head title="Add Property" />

            <div className="mb-8">
                <h3 className="text-3xl font-semibold text-gray-800">
                    Add New Property
                </h3>
            </div>

            <form
                onSubmit={handleSubmit}
                className="rounded-lg bg-white p-6 shadow-lg"
            >
                {/* Basic Information */}
                <div className="mb-8">
                    <h4 className="mb-4 border-b pb-2 text-xl font-semibold text-gray-800">
                        Basic Information
                    </h4>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-gray-700">
                                Property Title *
                            </label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) =>
                                    setData('title', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            />
                            {errors.title && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                Property Type *
                            </label>
                            <select
                                value={data.type}
                                onChange={(e) =>
                                    setData('type', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            >
                                <option value="">Select Type</option>
                                <option value="apartment">Apartment</option>
                                <option value="house">House</option>
                                <option value="flat">Flat</option>
                                <option value="villa">Villa</option>
                                <option value="building">Building</option>
                            </select>
                            {errors.type && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.type}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Property Details */}
                <div className="mb-8">
                    <h4 className="mb-4 border-b pb-2 text-xl font-semibold text-gray-800">
                        Property Details
                    </h4>
                    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
                        <div>
                            <label className="mb-2 block text-gray-700">
                                Bedrooms *
                            </label>
                            <input
                                type="number"
                                value={data.bedroom}
                                onChange={(e) =>
                                    setData('bedroom', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                Bathrooms *
                            </label>
                            <input
                                type="number"
                                value={data.bathroom}
                                onChange={(e) =>
                                    setData('bathroom', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                Kitchens *
                            </label>
                            <input
                                type="number"
                                value={data.kitchen}
                                onChange={(e) =>
                                    setData('kitchen', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                Balconies
                            </label>
                            <input
                                type="number"
                                value={data.balcony}
                                onChange={(e) =>
                                    setData('balcony', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                Halls
                            </label>
                            <input
                                type="number"
                                value={data.hall}
                                onChange={(e) =>
                                    setData('hall', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                Floor Number
                            </label>
                            <input
                                type="number"
                                value={data.floor}
                                onChange={(e) =>
                                    setData('floor', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                Total Floors
                            </label>
                            <input
                                type="number"
                                value={data.totalfloor}
                                onChange={(e) =>
                                    setData('totalfloor', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                Area (sq ft) *
                            </label>
                            <input
                                type="number"
                                value={data.area}
                                onChange={(e) =>
                                    setData('area', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Price & Location */}
                <div className="mb-8">
                    <h4 className="mb-4 border-b pb-2 text-xl font-semibold text-gray-800">
                        Price & Location
                    </h4>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-gray-700">
                                Price *
                            </label>
                            <input
                                type="text"
                                value={data.price}
                                onChange={(e) =>
                                    setData('price', e.target.value)
                                }
                                placeholder="e.g., 250000"
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                Location *
                            </label>
                            <input
                                type="text"
                                value={data.location}
                                onChange={(e) =>
                                    setData('location', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                City *
                            </label>
                            <input
                                type="text"
                                value={data.city}
                                onChange={(e) =>
                                    setData('city', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-gray-700">
                                State *
                            </label>
                            <select
                                value={data.state}
                                onChange={(e) =>
                                    setData('state', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            >
                                <option value="">Select State</option>
                                {states.map((state) => (
                                    <option key={state.sid} value={state.sname}>
                                        {state.sname}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-gray-700">
                                Status *
                            </label>
                            <select
                                value={data.status}
                                onChange={(e) =>
                                    setData('status', e.target.value)
                                }
                                className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                required
                            >
                                <option value="available">Available</option>
                                <option value="sold">Sold</option>
                                <option value="rent">For Rent</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                    <label className="mb-2 block text-gray-700">
                        Description *
                    </label>
                    <textarea
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                        rows={6}
                        className="w-full rounded border px-4 py-2 focus:ring-2 focus:ring-[rgb(32,32,100)]"
                        required
                    ></textarea>
                </div>

                {/* Images */}
                <div className="mb-8">
                    <h4 className="mb-4 border-b pb-2 text-xl font-semibold text-gray-800">
                        Property Images
                    </h4>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {[1, 2, 3, 4, 5].map((num) => (
                            <div key={num}>
                                <label className="mb-2 block text-gray-700">
                                    Image {num} {num === 1 && '*'}
                                </label>
                                <div className="rounded-lg border-2 border-dashed border-gray-300 p-4 text-center transition hover:border-[rgb(32,32,100)]">
                                    {previews[num - 1] ? (
                                        <img
                                            src={previews[num - 1]}
                                            alt={`Preview ${num}`}
                                            className="mb-2 h-40 w-full rounded object-cover"
                                        />
                                    ) : (
                                        <Upload
                                            className="mx-auto mb-2 text-gray-400"
                                            size={32}
                                        />
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) =>
                                            handleImageChange(e, num)
                                        }
                                        className="w-full text-sm"
                                        required={num === 1}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="rounded border border-gray-300 px-6 py-2 transition hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded bg-[rgb(32,32,100)] px-6 py-2 text-white transition hover:bg-[rgb(20,20,63)] disabled:opacity-50"
                    >
                        {processing ? 'Adding Property...' : 'Add Property'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
