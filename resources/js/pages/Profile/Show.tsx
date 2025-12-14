import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, Upload, Home } from 'lucide-react';
import Layout from '../../layouts/Layout';

interface Property {
    pid: number;
    title: string;
    type: string;
    price: string;
    location: string;
    status: string;
    image: string | null;
    bedroom: number;
    bathroom: number;
}

interface User {
    u_id: number;
    u_fname: string;
    u_lname: string;
    u_email: string;
    u_phone: string;
    u_type: string;
    u_image: string | null;
    created_at: string;
}

interface ProfileShowProps {
    user: User;
    properties: Property[];
    auth: {
        user: User | null;
    };
}

export default function ProfileShow({ user, properties, auth }: ProfileShowProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const { data, setData, post, processing, errors } = useForm({
        u_fname: user.u_fname,
        u_lname: user.u_lname,
        u_phone: user.u_phone,
        u_image: null as File | null,
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('u_image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/profile/update', {
            onSuccess: () => {
                setIsEditing(false);
                setImagePreview(null);
            },
        });
    };

    const isOwnProfile = auth.user?.u_id === user.u_id;

    return (
        <Layout>
            <Head title={`${user.u_fname} ${user.u_lname} - Profile`} />

            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4">
                    {/* Profile Header */}
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
                        <div className="bg-gradient-to-r from-[rgb(32,32,100)] to-[rgb(20,20,63)] h-32"></div>
                        
                        <div className="px-8 pb-8">
                            <div className="flex flex-col md:flex-row gap-6 -mt-16">
                                {/* Profile Image */}
                                <div className="relative">
                                    <img
                                        src={
                                            imagePreview ||
                                            (user.u_image
                                                ? `/storage/users/${user.u_image}`
                                                : '/images/default-avatar.png')
                                        }
                                        alt={`${user.u_fname} ${user.u_lname}`}
                                        className="w-32 h-32 rounded-full border-4 border-white object-cover"
                                    />
                                    {user.u_type === 'agent' && (
                                        <span className="absolute bottom-0 right-0 bg-purple-600 text-white text-xs px-3 py-1 rounded-full border-2 border-white">
                                            Agent
                                        </span>
                                    )}
                                </div>

                                {/* Profile Info */}
                                <div className="flex-1 mt-4 md:mt-8">
                                    {!isEditing ? (
                                        <>
                                            <h1 className="text-3xl font-bold text-gray-800 mb-2">
                                                {user.u_fname} {user.u_lname}
                                            </h1>
                                            <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
                                                <div className="flex items-center gap-2">
                                                    <Mail size={18} className="text-[rgb(32,32,100)]" />
                                                    <span>{user.u_email}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Phone size={18} className="text-[rgb(32,32,100)]" />
                                                    <span>{user.u_phone}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calendar size={18} className="text-[rgb(32,32,100)]" />
                                                    <span>
                                                        Member since{' '}
                                                        {new Date(user.created_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                            {isOwnProfile && (
                                                <button
                                                    onClick={() => setIsEditing(true)}
                                                    className="px-6 py-2 bg-[rgb(32,32,100)] text-white rounded hover:bg-[rgb(20,20,63)] transition"
                                                >
                                                    Edit Profile
                                                </button>
                                            )}
                                        </>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-gray-700 mb-2">
                                                        First Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={data.u_fname}
                                                        onChange={(e) =>
                                                            setData('u_fname', e.target.value)
                                                        }
                                                        className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                                    />
                                                    {errors.u_fname && (
                                                        <p className="text-red-500 text-sm mt-1">
                                                            {errors.u_fname}
                                                        </p>
                                                    )}
                                                </div>

                                                <div>
                                                    <label className="block text-gray-700 mb-2">
                                                        Last Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={data.u_lname}
                                                        onChange={(e) =>
                                                            setData('u_lname', e.target.value)
                                                        }
                                                        className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                                    />
                                                    {errors.u_lname && (
                                                        <p className="text-red-500 text-sm mt-1">
                                                            {errors.u_lname}
                                                        </p>
                                                    )}
                                                </div>

                                                <div>
                                                    <label className="block text-gray-700 mb-2">
                                                        Phone
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={data.u_phone}
                                                        onChange={(e) =>
                                                            setData('u_phone', e.target.value)
                                                        }
                                                        className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                                    />
                                                    {errors.u_phone && (
                                                        <p className="text-red-500 text-sm mt-1">
                                                            {errors.u_phone}
                                                        </p>
                                                    )}
                                                </div>

                                                <div>
                                                    <label className="block text-gray-700 mb-2">
                                                        Profile Image
                                                    </label>
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleImageChange}
                                                        className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-[rgb(32,32,100)]"
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex gap-4">
                                                <button
                                                    type="submit"
                                                    disabled={processing}
                                                    className="px-6 py-2 bg-[rgb(32,32,100)] text-white rounded hover:bg-[rgb(20,20,63)] transition disabled:opacity-50"
                                                >
                                                    {processing ? 'Saving...' : 'Save Changes'}
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setIsEditing(false);
                                                        setImagePreview(null);
                                                    }}
                                                    className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-100 transition"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Properties Section */}
                    <div className="bg-white rounded-lg shadow-lg p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">
                                {isOwnProfile ? 'My' : 'Their'} Properties ({properties.length})
                            </h2>
                            {isOwnProfile && (
                                <a
                                    href="/submit-property"
                                    className="px-6 py-2 bg-[rgb(32,32,100)] text-white rounded hover:bg-[rgb(20,20,63)] transition"
                                >
                                    Add Property
                                </a>
                            )}
                        </div>

                        {properties.length === 0 ? (
                            <div className="text-center py-12 text-gray-500">
                                <Home className="mx-auto mb-4 text-gray-300" size={64} />
                                <p>No properties listed yet</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {properties.map((property) => (
                                    <a
                                        key={property.pid}
                                        href={`/properties/${property.pid}`}
                                        className="group border rounded-lg overflow-hidden hover:shadow-xl transition"
                                    >
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={
                                                    property.image
                                                        ? `/storage/properties/${property.image}`
                                                        : '/images/default-property.jpg'
                                                }
                                                alt={property.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                                            />
                                            <span
                                                className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                                                    property.status === 'available'
                                                        ? 'bg-green-500 text-white'
                                                        : property.status === 'sold'
                                                        ? 'bg-red-500 text-white'
                                                        : 'bg-yellow-500 text-white'
                                                }`}
                                            >
                                                {property.status}
                                            </span>
                                        </div>
                                        <div className="p-4">
                                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                                {property.title}
                                            </h3>
                                            <div className="flex items-center gap-2 text-gray-600 mb-2">
                                                <MapPin size={14} />
                                                <span className="text-sm">{property.location}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-[rgb(32,32,100)] font-bold text-xl">
                                                    ${property.price}
                                                </span>
                                                <div className="text-sm text-gray-600">
                                                    {property.bedroom} bed • {property.bathroom} bath
                                                </div>
                                            </div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
