import { Head, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    AlertCircle,
    Bed,
    BookOpen,
    Building2,
    Camera,
    Car,
    Check,
    DollarSign,
    Droplet,
    FileText,
    Home,
    Lock,
    MapPin,
    MessageCircle,
    MonitorPlay,
    Phone,
    Plus,
    Shield,
    ShieldCheck,
    Tv,
    Upload,
    Users,
    Utensils,
    WashingMachine,
    Wifi,
    Wind,
    X,
    Zap,
} from 'lucide-react';
import { useState } from 'react';
import Layout from '../../layouts/Layout';

interface University {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
}

interface BoardingHouseCreateProps {
    auth: {
        user: any;
    };
    universities: University[];
    errors: any;
}

const AMENITIES_OPTIONS = [
    { value: 'wifi', label: 'WiFi', icon: Wifi },
    { value: 'parking', label: 'Parking', icon: Car },
    { value: 'meals', label: 'Meals Included', icon: Utensils },
    { value: 'ac', label: 'Air Conditioning', icon: Wind },
    { value: 'water_24_7', label: '24/7 Water', icon: Droplet },
    { value: 'backup_power', label: 'Backup Power', icon: Zap },
    { value: 'security', label: 'Security', icon: ShieldCheck },
    { value: 'laundry', label: 'Laundry Service', icon: WashingMachine },
    { value: 'study_room', label: 'Study Room', icon: BookOpen },
    { value: 'tv_room', label: 'TV Room', icon: Tv },
    { value: 'internet_cafe', label: 'Internet Cafe', icon: MonitorPlay },
];

interface Room {
    room_type: string;
    price_per_month: string;
    total_beds: number;
    beds_available: number;
    amenities: string[];
    description: string;
}

export default function BoardingHouseCreate({
    auth,
    universities,
    errors,
}: BoardingHouseCreateProps) {
    const [images, setImages] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);

    const { data, setData, post, processing, reset } = useForm({
        name: '',
        university_id: '',
        price_per_month: '',
        rooms_available: 1,
        gender_preference: 'any' as 'male' | 'female' | 'any',
        amenities: [] as string[],
        latitude: '',
        longitude: '',
        description: '',
        phone: '',
        whatsapp: '',
        house_rules: '',
        safety_features: [] as string[],
        lease_terms: '',
        minimum_stay_months: 3,
        deposit_amount: '',
        utilities_included: [] as string[],
        virtual_tour_url: '',
    });

    const toggleAmenity = (amenity: string) => {
        const newAmenities = data.amenities.includes(amenity)
            ? data.amenities.filter((a) => a !== amenity)
            : [...data.amenities, amenity];
        setData('amenities', newAmenities);
    };

    const toggleSafetyFeature = (feature: string) => {
        const newFeatures = data.safety_features.includes(feature)
            ? data.safety_features.filter((f) => f !== feature)
            : [...data.safety_features, feature];
        setData('safety_features', newFeatures);
    };

    const toggleUtility = (utility: string) => {
        const newUtilities = data.utilities_included.includes(utility)
            ? data.utilities_included.filter((u) => u !== utility)
            : [...data.utilities_included, utility];
        setData('utilities_included', newUtilities);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        setImages((prev) => [...prev, ...files]);

        // Create previews
        files.forEach((file) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreviews((prev) => [...prev, reader.result as string]);
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (index: number) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
        setImagePreviews((prev) => prev.filter((_, i) => i !== index));
    };

    const addRoom = () => {
        setRooms((prev) => [
            ...prev,
            {
                room_type: 'Single',
                price_per_month: '',
                total_beds: 1,
                beds_available: 1,
                amenities: [],
                description: '',
            },
        ]);
    };

    const removeRoom = (index: number) => {
        setRooms((prev) => prev.filter((_, i) => i !== index));
    };

    const updateRoom = (index: number, field: keyof Room, value: any) => {
        setRooms((prev) =>
            prev.map((room, i) =>
                i === index ? { ...room, [field]: value } : room,
            ),
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Send arrays as JSON strings for Laravel to handle
        const submitData = {
            ...data,
            amenities: data.amenities,
            safety_features: data.safety_features,
            utilities_included: data.utilities_included,
            house_rules: data.house_rules ? [data.house_rules] : [],
        };
        setData('house_rules', submitData.house_rules.join('\n'));

        post('/agent/boarding-houses', {
            forceFormData: true,
            onSuccess: () => {
                reset();
                setImages([]);
                setImagePreviews([]);
                setRooms([]);
            },
        });
    };

    const selectedUniversity = universities.find(
        (u) => u.id === parseInt(data.university_id),
    );

    const handleUniversityChange = (universityId: string) => {
        setData('university_id', universityId);

        // Auto-fill coordinates if available
        const university = universities.find(
            (u) => u.id === parseInt(universityId),
        );
        if (university && !data.latitude && !data.longitude) {
            // Suggest nearby coordinates (slight offset from university)
            setData({
                ...data,
                university_id: universityId,
                latitude: (university.latitude + 0.01).toString(),
                longitude: (university.longitude + 0.01).toString(),
            });
        }
    };

    return (
        <Layout auth={auth}>
            <Head title="Add Boarding House" />

            {/* Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex h-48 items-center justify-center bg-gradient-to-r from-[#001730] to-[#002347]"
            >
                <div className="text-center">
                    <h1 className="mb-2 text-4xl font-light text-white">
                        Add Boarding House
                    </h1>
                    <p className="text-gray-300">
                        List student accommodation near universities
                    </p>
                </div>
            </motion.div>

            <div className="container mx-auto px-4 py-12">
                <div className="mx-auto max-w-4xl">
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={handleSubmit}
                        className="rounded-lg bg-white p-8 shadow-lg"
                    >
                        {/* Basic Information */}
                        <div className="mb-8">
                            <h2 className="mb-6 border-b-2 border-[#e5bace] pb-2 text-2xl font-bold text-[#ef0d50]">
                                Basic Information
                            </h2>

                            <div className="space-y-6">
                                {/* Name */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Boarding House Name *
                                    </label>
                                    <div className="relative">
                                        <Home
                                            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                            size={20}
                                        />
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) =>
                                                setData('name', e.target.value)
                                            }
                                            placeholder="e.g., Green Valley Student Lodge"
                                            className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            required
                                        />
                                    </div>
                                    {errors.name && (
                                        <p className="mt-1 flex items-center gap-1 text-sm text-red-600">
                                            <AlertCircle size={14} />{' '}
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                {/* University */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Nearest University *
                                    </label>
                                    <div className="relative">
                                        <Building2
                                            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                            size={20}
                                        />
                                        <select
                                            value={data.university_id}
                                            onChange={(e) =>
                                                handleUniversityChange(
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            required
                                        >
                                            <option value="">
                                                Select a university
                                            </option>
                                            {universities.map((uni) => (
                                                <option
                                                    key={uni.id}
                                                    value={uni.id}
                                                >
                                                    {uni.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    {errors.university_id && (
                                        <p className="mt-1 flex items-center gap-1 text-sm text-red-600">
                                            <AlertCircle size={14} />{' '}
                                            {errors.university_id}
                                        </p>
                                    )}
                                </div>

                                {/* Price and Rooms */}
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Price per Month (ZMW) *
                                        </label>
                                        <div className="relative">
                                            <DollarSign
                                                className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                                size={20}
                                            />
                                            <input
                                                type="number"
                                                value={data.price_per_month}
                                                onChange={(e) =>
                                                    setData(
                                                        'price_per_month',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="0.00"
                                                step="0.01"
                                                className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                required
                                            />
                                        </div>
                                        {errors.price_per_month && (
                                            <p className="mt-1 flex items-center gap-1 text-sm text-red-600">
                                                <AlertCircle size={14} />{' '}
                                                {errors.price_per_month}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Rooms Available *
                                        </label>
                                        <div className="relative">
                                            <Home
                                                className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                                size={20}
                                            />
                                            <input
                                                type="number"
                                                value={data.rooms_available}
                                                onChange={(e) =>
                                                    setData(
                                                        'rooms_available',
                                                        parseInt(
                                                            e.target.value,
                                                        ),
                                                    )
                                                }
                                                min="1"
                                                className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Gender Preference */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Gender Preference *
                                    </label>
                                    <div className="flex gap-4">
                                        {[
                                            {
                                                value: 'male',
                                                label: 'Male Only',
                                                color: 'blue',
                                            },
                                            {
                                                value: 'female',
                                                label: 'Female Only',
                                                color: 'pink',
                                            },
                                            {
                                                value: 'any',
                                                label: 'Mixed',
                                                color: 'gray',
                                            },
                                        ].map((option) => (
                                            <label
                                                key={option.value}
                                                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border-2 p-3 transition ${
                                                    data.gender_preference ===
                                                    option.value
                                                        ? `border-${option.color}-500 bg-${option.color}-50`
                                                        : 'border-gray-300 hover:border-gray-400'
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="gender_preference"
                                                    value={option.value}
                                                    checked={
                                                        data.gender_preference ===
                                                        option.value
                                                    }
                                                    onChange={(e) =>
                                                        setData(
                                                            'gender_preference',
                                                            e.target
                                                                .value as any,
                                                        )
                                                    }
                                                    className="sr-only"
                                                />
                                                <Users
                                                    size={20}
                                                    className={
                                                        data.gender_preference ===
                                                        option.value
                                                            ? `text-${option.color}-500`
                                                            : 'text-gray-400'
                                                    }
                                                />
                                                <span
                                                    className={`font-semibold ${data.gender_preference === option.value ? `text-${option.color}-700` : 'text-gray-700'}`}
                                                >
                                                    {option.label}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Description
                                    </label>
                                    <textarea
                                        value={data.description}
                                        onChange={(e) =>
                                            setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Describe the boarding house, house rules, nearby facilities, etc..."
                                        rows={5}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Amenities */}
                        <div className="mb-8">
                            <h2 className="mb-6 border-b-2 border-[#e5bace] pb-2 text-2xl font-bold text-[#ef0d50]">
                                Amenities & Facilities
                            </h2>

                            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                                {AMENITIES_OPTIONS.map((amenity) => {
                                    const Icon = amenity.icon;
                                    const isSelected = data.amenities.includes(
                                        amenity.value,
                                    );

                                    return (
                                        <motion.label
                                            key={amenity.value}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className={`flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 p-4 transition ${
                                                isSelected
                                                    ? 'border-[#ef0d50] bg-[#e1f2f7]'
                                                    : 'border-gray-300 hover:border-gray-400'
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={isSelected}
                                                onChange={() =>
                                                    toggleAmenity(amenity.value)
                                                }
                                                className="sr-only"
                                            />
                                            <Icon
                                                size={32}
                                                className={
                                                    isSelected
                                                        ? 'text-[#ef0d50]'
                                                        : 'text-gray-400'
                                                }
                                            />
                                            <span
                                                className={`text-center text-sm font-medium ${isSelected ? 'text-[#ef0d50]' : 'text-gray-700'}`}
                                            >
                                                {amenity.label}
                                            </span>
                                        </motion.label>
                                    );
                                })}
                            </div>
                            <p className="mt-4 text-sm text-gray-600">
                                {data.amenities.length} amenities selected
                            </p>
                        </div>

                        {/* Images Upload */}
                        <div className="mb-8">
                            <h2 className="mb-6 border-b-2 border-[#e5bace] pb-2 text-2xl font-bold text-[#ef0d50]">
                                Property Images
                            </h2>

                            <div className="space-y-4">
                                <div className="rounded-lg border-2 border-dashed border-gray-300 p-6 text-center">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={handleImageUpload}
                                        className="hidden"
                                        id="image-upload"
                                    />
                                    <label
                                        htmlFor="image-upload"
                                        className="cursor-pointer"
                                    >
                                        <Upload
                                            className="mx-auto mb-2 text-gray-400"
                                            size={48}
                                        />
                                        <p className="font-semibold text-gray-600">
                                            Click to upload images
                                        </p>
                                        <p className="mt-1 text-sm text-gray-500">
                                            Upload multiple images of your
                                            boarding house
                                        </p>
                                    </label>
                                </div>

                                {imagePreviews.length > 0 && (
                                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                                        {imagePreviews.map((preview, index) => (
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
                                                        removeImage(index)
                                                    }
                                                    className="absolute top-2 right-2 rounded-full bg-red-500 p-1 text-white opacity-0 transition group-hover:opacity-100"
                                                >
                                                    <X size={16} />
                                                </button>
                                                {index === 0 && (
                                                    <div className="absolute bottom-2 left-2 rounded bg-[#ef0d50] px-2 py-1 text-xs text-white">
                                                        Cover
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Rooms Management */}
                        <div className="mb-8">
                            <h2 className="mb-6 border-b-2 border-[#e5bace] pb-2 text-2xl font-bold text-[#ef0d50]">
                                Room Types & Pricing
                            </h2>

                            <div className="space-y-4">
                                {rooms.map((room, index) => (
                                    <div
                                        key={index}
                                        className="relative rounded-lg border-2 border-gray-200 p-6"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => removeRoom(index)}
                                            className="absolute top-4 right-4 rounded p-2 text-red-500 hover:bg-red-50"
                                        >
                                            <X size={20} />
                                        </button>

                                        <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-700">
                                            <Bed
                                                size={20}
                                                className="text-[#ef0d50]"
                                            />
                                            Room #{index + 1}
                                        </h3>

                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Room Type
                                                </label>
                                                <select
                                                    value={room.room_type}
                                                    onChange={(e) =>
                                                        updateRoom(
                                                            index,
                                                            'room_type',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-[#ef0d50]"
                                                >
                                                    <option value="Single">
                                                        Single Room
                                                    </option>
                                                    <option value="Double">
                                                        Double Room
                                                    </option>
                                                    <option value="Shared">
                                                        Shared Room
                                                    </option>
                                                    <option value="Studio">
                                                        Studio
                                                    </option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Price per Month (ZMW)
                                                </label>
                                                <input
                                                    type="number"
                                                    value={room.price_per_month}
                                                    onChange={(e) =>
                                                        updateRoom(
                                                            index,
                                                            'price_per_month',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-[#ef0d50]"
                                                    placeholder="0.00"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Total Beds
                                                </label>
                                                <input
                                                    type="number"
                                                    value={room.total_beds}
                                                    onChange={(e) =>
                                                        updateRoom(
                                                            index,
                                                            'total_beds',
                                                            parseInt(
                                                                e.target.value,
                                                            ),
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-[#ef0d50]"
                                                    min="1"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Beds Available
                                                </label>
                                                <input
                                                    type="number"
                                                    value={room.beds_available}
                                                    onChange={(e) =>
                                                        updateRoom(
                                                            index,
                                                            'beds_available',
                                                            parseInt(
                                                                e.target.value,
                                                            ),
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-[#ef0d50]"
                                                    min="0"
                                                    max={room.total_beds}
                                                />
                                            </div>

                                            <div className="md:col-span-2">
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Room Description
                                                </label>
                                                <textarea
                                                    value={room.description}
                                                    onChange={(e) =>
                                                        updateRoom(
                                                            index,
                                                            'description',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-[#ef0d50]"
                                                    rows={2}
                                                    placeholder="Describe this room type..."
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    onClick={addRoom}
                                    className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 px-4 py-3 text-gray-600 transition hover:border-[#ef0d50] hover:text-[#ef0d50]"
                                >
                                    <Plus size={20} />
                                    Add Room Type
                                </button>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="mb-8">
                            <h2 className="mb-6 border-b-2 border-[#e5bace] pb-2 text-2xl font-bold text-[#ef0d50]">
                                Contact Information
                            </h2>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <Phone
                                            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                            size={20}
                                        />
                                        <input
                                            type="tel"
                                            value={data.phone}
                                            onChange={(e) =>
                                                setData('phone', e.target.value)
                                            }
                                            placeholder="+260 XXX XXX XXX"
                                            className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 focus:ring-2 focus:ring-[#ef0d50]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        WhatsApp Number
                                    </label>
                                    <div className="relative">
                                        <MessageCircle
                                            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                            size={20}
                                        />
                                        <input
                                            type="tel"
                                            value={data.whatsapp}
                                            onChange={(e) =>
                                                setData(
                                                    'whatsapp',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="+260 XXX XXX XXX"
                                            className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 focus:ring-2 focus:ring-[#ef0d50]"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* House Rules */}
                        <div className="mb-8">
                            <h2 className="mb-6 flex items-center gap-2 border-b-2 border-[#e5bace] pb-2 text-2xl font-bold text-[#ef0d50]">
                                <FileText size={24} />
                                House Rules & Policies
                            </h2>

                            <textarea
                                value={data.house_rules}
                                onChange={(e) =>
                                    setData('house_rules', e.target.value)
                                }
                                placeholder="E.g., No smoking, No pets, Quiet hours after 10pm, etc..."
                                rows={6}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-[#ef0d50]"
                            />
                        </div>

                        {/* Safety Features */}
                        <div className="mb-8">
                            <h2 className="mb-6 flex items-center gap-2 border-b-2 border-[#e5bace] pb-2 text-2xl font-bold text-[#ef0d50]">
                                <Shield size={24} />
                                Safety & Security Features
                            </h2>

                            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                                {[
                                    'CCTV Cameras',
                                    'Security Guard',
                                    'Gated Compound',
                                    'Fire Extinguishers',
                                    'Emergency Exits',
                                    'Smoke Detectors',
                                    'Secure Locks',
                                    'Well Lit Area',
                                ].map((feature) => (
                                    <label
                                        key={feature}
                                        className={`flex cursor-pointer items-center gap-2 rounded-lg border-2 p-3 transition ${
                                            data.safety_features.includes(
                                                feature,
                                            )
                                                ? 'border-[#ef0d50] bg-[#e1f2f7]'
                                                : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={data.safety_features.includes(
                                                feature,
                                            )}
                                            onChange={() =>
                                                toggleSafetyFeature(feature)
                                            }
                                            className="rounded text-[#ef0d50] focus:ring-[#ef0d50]"
                                        />
                                        <span className="text-sm font-medium">
                                            {feature}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Lease & Payment Terms */}
                        <div className="mb-8">
                            <h2 className="mb-6 flex items-center gap-2 border-b-2 border-[#e5bace] pb-2 text-2xl font-bold text-[#ef0d50]">
                                <Lock size={24} />
                                Lease & Payment Terms
                            </h2>

                            <div className="space-y-6">
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Minimum Stay (Months)
                                        </label>
                                        <input
                                            type="number"
                                            value={data.minimum_stay_months}
                                            onChange={(e) =>
                                                setData(
                                                    'minimum_stay_months',
                                                    parseInt(e.target.value),
                                                )
                                            }
                                            min="1"
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-[#ef0d50]"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Security Deposit (ZMW)
                                        </label>
                                        <input
                                            type="number"
                                            value={data.deposit_amount}
                                            onChange={(e) =>
                                                setData(
                                                    'deposit_amount',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="0.00"
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-[#ef0d50]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Utilities Included in Rent
                                    </label>
                                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                                        {[
                                            'Water',
                                            'Electricity',
                                            'Internet',
                                            'Garbage Collection',
                                        ].map((utility) => (
                                            <label
                                                key={utility}
                                                className={`flex cursor-pointer items-center gap-2 rounded-lg border-2 p-3 ${
                                                    data.utilities_included.includes(
                                                        utility,
                                                    )
                                                        ? 'border-[#ef0d50] bg-[#e1f2f7]'
                                                        : 'border-gray-300'
                                                }`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={data.utilities_included.includes(
                                                        utility,
                                                    )}
                                                    onChange={() =>
                                                        toggleUtility(utility)
                                                    }
                                                    className="rounded text-[#ef0d50] focus:ring-[#ef0d50]"
                                                />
                                                <span className="text-sm font-medium">
                                                    {utility}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Lease Terms & Conditions
                                    </label>
                                    <textarea
                                        value={data.lease_terms}
                                        onChange={(e) =>
                                            setData(
                                                'lease_terms',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Describe payment schedules, cancellation policy, renewal terms, etc..."
                                        rows={5}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-[#ef0d50]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Virtual Tour */}
                        <div className="mb-8">
                            <h2 className="mb-6 flex items-center gap-2 border-b-2 border-[#e5bace] pb-2 text-2xl font-bold text-[#ef0d50]">
                                <Camera size={24} />
                                Virtual Tour (Optional)
                            </h2>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Virtual Tour URL
                                </label>
                                <input
                                    type="url"
                                    value={data.virtual_tour_url}
                                    onChange={(e) =>
                                        setData(
                                            'virtual_tour_url',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="https://..."
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-[#ef0d50]"
                                />
                                <p className="mt-2 text-sm text-gray-600">
                                    Provide a link to a 360° virtual tour or
                                    video walkthrough
                                </p>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="mb-8">
                            <h2 className="mb-6 border-b-2 border-[#e5bace] pb-2 text-2xl font-bold text-[#ef0d50]">
                                Location
                            </h2>

                            <div className="space-y-6">
                                {selectedUniversity && (
                                    <div className="rounded-lg border border-[#ef0d50] bg-[#e1f2f7] p-4">
                                        <p className="text-sm text-gray-700">
                                            <MapPin
                                                size={16}
                                                className="mr-1 inline text-[#ef0d50]"
                                            />
                                            <strong>
                                                Selected University:
                                            </strong>{' '}
                                            {selectedUniversity.name}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-600">
                                            Coordinates:{' '}
                                            {selectedUniversity.latitude},{' '}
                                            {selectedUniversity.longitude}
                                        </p>
                                    </div>
                                )}

                                {/* Coordinates */}
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Boarding House Latitude *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.latitude}
                                            onChange={(e) =>
                                                setData(
                                                    'latitude',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="-15.4167"
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            required
                                        />
                                        <p className="mt-1 text-xs text-gray-500">
                                            Used to calculate distance from
                                            university
                                        </p>
                                        {errors.latitude && (
                                            <p className="mt-1 flex items-center gap-1 text-sm text-red-600">
                                                <AlertCircle size={14} />{' '}
                                                {errors.latitude}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Boarding House Longitude *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.longitude}
                                            onChange={(e) =>
                                                setData(
                                                    'longitude',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="28.2833"
                                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                            required
                                        />
                                        <p className="mt-1 text-xs text-gray-500">
                                            Used to calculate distance from
                                            university
                                        </p>
                                        {errors.longitude && (
                                            <p className="mt-1 flex items-center gap-1 text-sm text-red-600">
                                                <AlertCircle size={14} />{' '}
                                                {errors.longitude}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="rounded-lg border border-yellow-300 bg-yellow-50 p-4">
                                    <p className="text-sm text-yellow-800">
                                        <strong>Tip:</strong> You can use Google
                                        Maps to find the exact coordinates.
                                        Right-click on your location and copy
                                        the coordinates.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex gap-4 border-t border-gray-200 pt-6">
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#ef0d50] px-6 py-3 font-semibold text-white transition hover:bg-[#eb3a70] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {processing ? (
                                    <>
                                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                        Publishing...
                                    </>
                                ) : (
                                    <>
                                        <Check size={20} />
                                        Publish Boarding House
                                    </>
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => window.history.back()}
                                className="rounded-lg border-2 border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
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
