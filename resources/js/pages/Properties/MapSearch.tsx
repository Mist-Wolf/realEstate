import { Head, router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
    Bath,
    Bed,
    Building2,
    Filter,
    Home as HomeIcon,
    List,
    Map as MapIcon,
    MapPin,
    Search,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import Layout from '../../layouts/Layout';

// Fix Leaflet marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons
const createCustomIcon = (color: string) => {
    return L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: ${color}; width: 32px; height: 32px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 3px 10px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <span style="transform: rotate(45deg); color: white; font-weight: bold; font-size: 14px;">ZMW</span>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    });
};

interface PropertyImage {
    id: number;
    image_url: string;
}

interface Property {
    id: number;
    title: string;
    description: string;
    type: 'rent' | 'sale';
    bedrooms: number;
    bathrooms: number;
    price: string;
    address: string;
    furnished: boolean;
    latitude: number | null;
    longitude: number | null;
    status: string;
    created_at: string;
    user: {
        name: string;
    };
    images: PropertyImage[];
}

interface MapSearchProps {
    auth?: {
        user?: any;
    };
    properties: Property[];
    filters?: {
        search?: string;
        type?: string;
        min_price?: string;
        max_price?: string;
        bedrooms?: string;
        furnished?: string;
    };
}

function MapController({
    center,
    zoom,
}: {
    center: [number, number];
    zoom: number;
}) {
    const map = useMap();

    useEffect(() => {
        map.setView(center, zoom);
    }, [center, zoom, map]);

    return null;
}

export default function MapSearch({
    auth,
    properties,
    filters = {},
}: MapSearchProps) {
    const [showMap, setShowMap] = useState(true);
    const [showFilters, setShowFilters] = useState(false);
    const [selectedProperty, setSelectedProperty] = useState<Property | null>(
        null,
    );
    const [hoveredPropertyId, setHoveredPropertyId] = useState<number | null>(
        null,
    );

    // Filter states
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedType, setSelectedType] = useState(filters.type || '');
    const [minPrice, setMinPrice] = useState(filters.min_price || '');
    const [maxPrice, setMaxPrice] = useState(filters.max_price || '');
    const [bedroomsFilter, setBedroomsFilter] = useState(
        filters.bedrooms || '',
    );
    const [furnishedFilter, setFurnishedFilter] = useState(
        filters.furnished || '',
    );

    // Filter properties with valid coordinates
    const propertiesWithCoords = useMemo(() => {
        return properties.filter((p) => p.latitude && p.longitude);
    }, [properties]);

    // Calculate map center based on properties
    const mapCenter: [number, number] = useMemo(() => {
        if (propertiesWithCoords.length === 0) return [-15.4167, 28.2833]; // Lusaka default

        const avgLat =
            propertiesWithCoords.reduce(
                (sum, p) => sum + (p.latitude || 0),
                0,
            ) / propertiesWithCoords.length;
        const avgLng =
            propertiesWithCoords.reduce(
                (sum, p) => sum + (p.longitude || 0),
                0,
            ) / propertiesWithCoords.length;

        return [avgLat, avgLng];
    }, [propertiesWithCoords]);

    const handleSearch = () => {
        const params: any = {};
        if (searchTerm) params.search = searchTerm;
        if (selectedType) params.type = selectedType;
        if (minPrice) params.min_price = minPrice;
        if (maxPrice) params.max_price = maxPrice;
        if (bedroomsFilter) params.bedrooms = bedroomsFilter;
        if (furnishedFilter) params.furnished = furnishedFilter;

        router.get('/properties/map', params);
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedType('');
        setMinPrice('');
        setMaxPrice('');
        setBedroomsFilter('');
        setFurnishedFilter('');
        router.get('/properties/map');
    };

    const getMarkerColor = (property: Property) => {
        if (hoveredPropertyId === property.id) return '#ef0d50';
        if (selectedProperty?.id === property.id) return '#001730';
        return property.type === 'rent' ? '#3b82f6' : '#10b981';
    };

    return (
        <Layout auth={auth}>
            <Head title="Map Search - Properties" />

            {/* Full-height layout */}
            <div className="flex h-screen flex-col">
                {/* Top Search Bar */}
                <div className="z-30 border-b border-gray-200 bg-white shadow-sm">
                    <div className="px-4 py-3">
                        <div className="flex flex-col gap-3 lg:flex-row">
                            {/* Search Input */}
                            <div className="relative flex-1">
                                <Search
                                    className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    type="text"
                                    placeholder="Search by address, neighborhood, or city..."
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    onKeyPress={(e) =>
                                        e.key === 'Enter' && handleSearch()
                                    }
                                    className="w-full rounded-lg border border-gray-300 py-2.5 pr-4 pl-10 focus:border-transparent focus:ring-2 focus:ring-[#ef0d50]"
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                                <a
                                    href="/properties"
                                    className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 transition hover:bg-gray-50"
                                >
                                    <List size={18} />
                                    <span className="hidden sm:inline">
                                        List View
                                    </span>
                                </a>

                                <button
                                    onClick={() => setShowFilters(!showFilters)}
                                    className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 transition hover:bg-gray-50"
                                >
                                    <Filter size={18} />
                                    <span className="hidden sm:inline">
                                        Filters
                                    </span>
                                    {Object.values(filters).filter(Boolean)
                                        .length > 0 && (
                                        <span className="rounded-full bg-[#ef0d50] px-2 py-0.5 text-xs text-white">
                                            {
                                                Object.values(filters).filter(
                                                    Boolean,
                                                ).length
                                            }
                                        </span>
                                    )}
                                </button>

                                <button
                                    onClick={handleSearch}
                                    className="rounded-lg bg-[#ef0d50] px-6 py-2.5 font-semibold text-white transition hover:bg-[#eb3a70]"
                                >
                                    Search
                                </button>

                                <button
                                    onClick={() => setShowMap(!showMap)}
                                    className="flex items-center gap-2 rounded-lg bg-[#001730] px-4 py-2.5 text-white lg:hidden"
                                >
                                    {showMap ? (
                                        <List size={18} />
                                    ) : (
                                        <MapIcon size={18} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Advanced Filters */}
                        <AnimatePresence>
                            {showFilters && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="mt-3 grid grid-cols-2 gap-3 rounded-lg bg-gray-50 p-4 md:grid-cols-5">
                                        <select
                                            value={selectedType}
                                            onChange={(e) =>
                                                setSelectedType(e.target.value)
                                            }
                                            className="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-[#ef0d50]"
                                        >
                                            <option value="">All Types</option>
                                            <option value="rent">
                                                For Rent
                                            </option>
                                            <option value="sale">
                                                For Sale
                                            </option>
                                        </select>

                                        <input
                                            type="number"
                                            placeholder="Min Price"
                                            value={minPrice}
                                            onChange={(e) =>
                                                setMinPrice(e.target.value)
                                            }
                                            className="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-[#ef0d50]"
                                        />

                                        <input
                                            type="number"
                                            placeholder="Max Price"
                                            value={maxPrice}
                                            onChange={(e) =>
                                                setMaxPrice(e.target.value)
                                            }
                                            className="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-[#ef0d50]"
                                        />

                                        <select
                                            value={bedroomsFilter}
                                            onChange={(e) =>
                                                setBedroomsFilter(
                                                    e.target.value,
                                                )
                                            }
                                            className="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-[#ef0d50]"
                                        >
                                            <option value="">Any Beds</option>
                                            <option value="1">1+</option>
                                            <option value="2">2+</option>
                                            <option value="3">3+</option>
                                            <option value="4">4+</option>
                                        </select>

                                        <select
                                            value={furnishedFilter}
                                            onChange={(e) =>
                                                setFurnishedFilter(
                                                    e.target.value,
                                                )
                                            }
                                            className="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-[#ef0d50]"
                                        >
                                            <option value="">Any</option>
                                            <option value="1">Furnished</option>
                                            <option value="0">
                                                Unfurnished
                                            </option>
                                        </select>
                                    </div>

                                    <button
                                        onClick={clearFilters}
                                        className="mt-2 flex items-center gap-2 text-sm text-gray-600 hover:text-[#ef0d50]"
                                    >
                                        <X size={14} />
                                        Clear all filters
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Results count */}
                    <div className="border-t border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-600">
                        {properties.length} properties found
                    </div>
                </div>

                {/* Split View: Map + List */}
                <div className="flex flex-1 overflow-hidden">
                    {/* List View */}
                    <div
                        className={`${showMap ? 'hidden lg:block lg:w-1/2' : 'w-full'} overflow-y-auto bg-gray-50`}
                    >
                        <div className="space-y-4 p-4">
                            {properties.map((property) => (
                                <motion.div
                                    key={property.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    onHoverStart={() =>
                                        setHoveredPropertyId(property.id)
                                    }
                                    onHoverEnd={() =>
                                        setHoveredPropertyId(null)
                                    }
                                    onClick={() =>
                                        setSelectedProperty(property)
                                    }
                                    className={`cursor-pointer overflow-hidden rounded-lg bg-white shadow-md transition-all ${
                                        selectedProperty?.id === property.id
                                            ? 'ring-2 ring-[#ef0d50]'
                                            : ''
                                    } ${hoveredPropertyId === property.id ? 'shadow-xl' : ''}`}
                                >
                                    <div className="flex flex-col sm:flex-row">
                                        <div className="relative sm:w-1/3">
                                            <img
                                                src={
                                                    property.images[0]
                                                        ?.image_url ||
                                                    '/images/placeholder.jpg'
                                                }
                                                alt={property.title}
                                                className="h-48 w-full object-cover sm:h-full"
                                            />
                                            <div className="absolute top-2 left-2 flex gap-2">
                                                <span
                                                    className={`${property.type === 'rent' ? 'bg-blue-500' : 'bg-green-500'} rounded-full px-3 py-1 text-xs font-semibold text-white`}
                                                >
                                                    For {property.type}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-4 sm:w-2/3">
                                            <div className="mb-2 flex items-start justify-between">
                                                <h3 className="text-2xl font-bold text-[#ef0d50]">
                                                    ZMW{' '}
                                                    {parseFloat(
                                                        property.price,
                                                    ).toLocaleString()}
                                                    {property.type ===
                                                        'rent' && (
                                                        <span className="text-sm text-gray-600">
                                                            /mo
                                                        </span>
                                                    )}
                                                </h3>
                                            </div>

                                            <h4 className="mb-2 line-clamp-1 text-lg font-semibold text-gray-800">
                                                {property.title}
                                            </h4>

                                            <p className="mb-3 flex items-center gap-1 text-sm text-gray-600">
                                                <MapPin
                                                    size={16}
                                                    className="text-[#ef0d50]"
                                                />
                                                {property.address}
                                            </p>

                                            <div className="mb-3 flex gap-4">
                                                <span className="flex items-center gap-1 text-sm">
                                                    <Bed
                                                        size={16}
                                                        className="text-gray-500"
                                                    />
                                                    {property.bedrooms} beds
                                                </span>
                                                <span className="flex items-center gap-1 text-sm">
                                                    <Bath
                                                        size={16}
                                                        className="text-gray-500"
                                                    />
                                                    {property.bathrooms} baths
                                                </span>
                                                {property.furnished && (
                                                    <span className="flex items-center gap-1 rounded bg-[#e1f2f7] px-2 py-1 text-sm">
                                                        <HomeIcon size={14} />
                                                        Furnished
                                                    </span>
                                                )}
                                            </div>

                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    router.visit(
                                                        `/properties/${property.id}`,
                                                    );
                                                }}
                                                className="text-sm font-semibold text-[#ef0d50] hover:text-[#eb3a70]"
                                            >
                                                View Details →
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}

                            {properties.length === 0 && (
                                <div className="py-20 text-center">
                                    <Building2
                                        size={64}
                                        className="mx-auto mb-4 text-gray-300"
                                    />
                                    <p className="mb-4 text-xl text-gray-600">
                                        No properties found
                                    </p>
                                    <button
                                        onClick={clearFilters}
                                        className="rounded-lg bg-[#ef0d50] px-6 py-2 text-white hover:bg-[#eb3a70]"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Map View */}
                    <div
                        className={`${showMap ? 'w-full lg:w-1/2' : 'hidden'} relative`}
                    >
                        <MapContainer
                            center={mapCenter}
                            zoom={12}
                            style={{ height: '100%', width: '100%' }}
                            scrollWheelZoom={true}
                        >
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <MapController center={mapCenter} zoom={12} />

                            {propertiesWithCoords.map((property) => (
                                <Marker
                                    key={property.id}
                                    position={[
                                        property.latitude!,
                                        property.longitude!,
                                    ]}
                                    icon={createCustomIcon(
                                        getMarkerColor(property),
                                    )}
                                    eventHandlers={{
                                        click: () =>
                                            setSelectedProperty(property),
                                        mouseover: () =>
                                            setHoveredPropertyId(property.id),
                                        mouseout: () =>
                                            setHoveredPropertyId(null),
                                    }}
                                >
                                    <Popup>
                                        <div className="w-64">
                                            <img
                                                src={
                                                    property.images[0]
                                                        ?.image_url ||
                                                    '/images/placeholder.jpg'
                                                }
                                                alt={property.title}
                                                className="mb-2 h-32 w-full rounded-lg object-cover"
                                            />
                                            <h4 className="mb-1 text-lg font-bold text-[#ef0d50]">
                                                ZMW{' '}
                                                {parseFloat(
                                                    property.price,
                                                ).toLocaleString()}
                                            </h4>
                                            <p className="mb-2 font-semibold">
                                                {property.title}
                                            </p>
                                            <div className="mb-2 flex gap-3 text-sm text-gray-600">
                                                <span>
                                                    {property.bedrooms} beds
                                                </span>
                                                <span>
                                                    {property.bathrooms} baths
                                                </span>
                                            </div>
                                            <button
                                                onClick={() =>
                                                    router.visit(
                                                        `/properties/${property.id}`,
                                                    )
                                                }
                                                className="w-full rounded-lg bg-[#ef0d50] py-2 text-sm font-semibold text-white hover:bg-[#eb3a70]"
                                            >
                                                View Details
                                            </button>
                                        </div>
                                    </Popup>
                                </Marker>
                            ))}
                        </MapContainer>

                        {/* Map Legend */}
                        <div className="absolute right-4 bottom-4 z-[1000] rounded-lg bg-white p-4 shadow-lg">
                            <h4 className="mb-2 text-sm font-semibold">
                                Legend
                            </h4>
                            <div className="space-y-2 text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="h-4 w-4 rounded-full bg-blue-500"></div>
                                    <span>For Rent</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-4 w-4 rounded-full bg-green-500"></div>
                                    <span>For Sale</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-4 w-4 rounded-full bg-[#ef0d50]"></div>
                                    <span>Hovered</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
