import { Head, router } from '@inertiajs/react';
import { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Search, Filter, X, Bed, Bath, Home as HomeIcon, Building2, MapPin, 
    List, Map as MapIcon, ChevronLeft, ChevronRight, DollarSign, Maximize2
} from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Layout from '../../layouts/Layout';

// Fix Leaflet marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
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

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
    const map = useMap();
    
    useEffect(() => {
        map.setView(center, zoom);
    }, [center, zoom, map]);
    
    return null;
}

export default function MapSearch({ auth, properties, filters = {} }: MapSearchProps) {
    const [showMap, setShowMap] = useState(true);
    const [showFilters, setShowFilters] = useState(false);
    const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
    const [hoveredPropertyId, setHoveredPropertyId] = useState<number | null>(null);
    
    // Filter states
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedType, setSelectedType] = useState(filters.type || '');
    const [minPrice, setMinPrice] = useState(filters.min_price || '');
    const [maxPrice, setMaxPrice] = useState(filters.max_price || '');
    const [bedroomsFilter, setBedroomsFilter] = useState(filters.bedrooms || '');
    const [furnishedFilter, setFurnishedFilter] = useState(filters.furnished || '');

    // Filter properties with valid coordinates
    const propertiesWithCoords = useMemo(() => {
        return properties.filter(p => p.latitude && p.longitude);
    }, [properties]);

    // Calculate map center based on properties
    const mapCenter: [number, number] = useMemo(() => {
        if (propertiesWithCoords.length === 0) return [-15.4167, 28.2833]; // Lusaka default
        
        const avgLat = propertiesWithCoords.reduce((sum, p) => sum + (p.latitude || 0), 0) / propertiesWithCoords.length;
        const avgLng = propertiesWithCoords.reduce((sum, p) => sum + (p.longitude || 0), 0) / propertiesWithCoords.length;
        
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
            <div className="h-screen flex flex-col">
                {/* Top Search Bar */}
                <div className="bg-white border-b border-gray-200 shadow-sm z-30">
                    <div className="px-4 py-3">
                        <div className="flex flex-col lg:flex-row gap-3">
                            {/* Search Input */}
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search by address, neighborhood, or city..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-transparent"
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                                <a
                                    href="/properties"
                                    className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                                >
                                    <List size={18} />
                                    <span className="hidden sm:inline">List View</span>
                                </a>

                                <button
                                    onClick={() => setShowFilters(!showFilters)}
                                    className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                                >
                                    <Filter size={18} />
                                    <span className="hidden sm:inline">Filters</span>
                                    {Object.values(filters).filter(Boolean).length > 0 && (
                                        <span className="bg-[#ef0d50] text-white text-xs px-2 py-0.5 rounded-full">
                                            {Object.values(filters).filter(Boolean).length}
                                        </span>
                                    )}
                                </button>
                                
                                <button
                                    onClick={handleSearch}
                                    className="px-6 py-2.5 bg-[#ef0d50] text-white rounded-lg hover:bg-[#eb3a70] transition font-semibold"
                                >
                                    Search
                                </button>

                                <button
                                    onClick={() => setShowMap(!showMap)}
                                    className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-[#001730] text-white rounded-lg"
                                >
                                    {showMap ? <List size={18} /> : <MapIcon size={18} />}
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
                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-3 p-4 bg-gray-50 rounded-lg">
                                        <select
                                            value={selectedType}
                                            onChange={(e) => setSelectedType(e.target.value)}
                                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                        >
                                            <option value="">All Types</option>
                                            <option value="rent">For Rent</option>
                                            <option value="sale">For Sale</option>
                                        </select>

                                        <input
                                            type="number"
                                            placeholder="Min Price"
                                            value={minPrice}
                                            onChange={(e) => setMinPrice(e.target.value)}
                                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                        />

                                        <input
                                            type="number"
                                            placeholder="Max Price"
                                            value={maxPrice}
                                            onChange={(e) => setMaxPrice(e.target.value)}
                                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                        />

                                        <select
                                            value={bedroomsFilter}
                                            onChange={(e) => setBedroomsFilter(e.target.value)}
                                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                        >
                                            <option value="">Any Beds</option>
                                            <option value="1">1+</option>
                                            <option value="2">2+</option>
                                            <option value="3">3+</option>
                                            <option value="4">4+</option>
                                        </select>

                                        <select
                                            value={furnishedFilter}
                                            onChange={(e) => setFurnishedFilter(e.target.value)}
                                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef0d50]"
                                        >
                                            <option value="">Any</option>
                                            <option value="1">Furnished</option>
                                            <option value="0">Unfurnished</option>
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
                    <div className="px-4 py-2 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
                        {properties.length} properties found
                    </div>
                </div>

                {/* Split View: Map + List */}
                <div className="flex-1 flex overflow-hidden">
                    {/* List View */}
                    <div className={`${showMap ? 'hidden lg:block lg:w-1/2' : 'w-full'} overflow-y-auto bg-gray-50`}>
                        <div className="p-4 space-y-4">
                            {properties.map((property) => (
                                <motion.div
                                    key={property.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    onHoverStart={() => setHoveredPropertyId(property.id)}
                                    onHoverEnd={() => setHoveredPropertyId(null)}
                                    onClick={() => setSelectedProperty(property)}
                                    className={`bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all ${
                                        selectedProperty?.id === property.id ? 'ring-2 ring-[#ef0d50]' : ''
                                    } ${hoveredPropertyId === property.id ? 'shadow-xl' : ''}`}
                                >
                                    <div className="flex flex-col sm:flex-row">
                                        <div className="sm:w-1/3 relative">
                                            <img
                                                src={property.images[0]?.image_url || '/images/placeholder.jpg'}
                                                alt={property.title}
                                                className="w-full h-48 sm:h-full object-cover"
                                            />
                                            <div className="absolute top-2 left-2 flex gap-2">
                                                <span className={`${property.type === 'rent' ? 'bg-blue-500' : 'bg-green-500'} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                                                    For {property.type}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <div className="sm:w-2/3 p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-2xl font-bold text-[#ef0d50]">
                                                    ZMW {parseFloat(property.price).toLocaleString()}
                                                    {property.type === 'rent' && <span className="text-sm text-gray-600">/mo</span>}
                                                </h3>
                                            </div>
                                            
                                            <h4 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
                                                {property.title}
                                            </h4>
                                            
                                            <p className="flex items-center gap-1 text-gray-600 text-sm mb-3">
                                                <MapPin size={16} className="text-[#ef0d50]" />
                                                {property.address}
                                            </p>
                                            
                                            <div className="flex gap-4 mb-3">
                                                <span className="flex items-center gap-1 text-sm">
                                                    <Bed size={16} className="text-gray-500" />
                                                    {property.bedrooms} beds
                                                </span>
                                                <span className="flex items-center gap-1 text-sm">
                                                    <Bath size={16} className="text-gray-500" />
                                                    {property.bathrooms} baths
                                                </span>
                                                {property.furnished && (
                                                    <span className="flex items-center gap-1 text-sm bg-[#e1f2f7] px-2 py-1 rounded">
                                                        <HomeIcon size={14} />
                                                        Furnished
                                                    </span>
                                                )}
                                            </div>
                                            
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    router.visit(`/properties/${property.id}`);
                                                }}
                                                className="text-[#ef0d50] hover:text-[#eb3a70] font-semibold text-sm"
                                            >
                                                View Details →
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}

                            {properties.length === 0 && (
                                <div className="text-center py-20">
                                    <Building2 size={64} className="mx-auto text-gray-300 mb-4" />
                                    <p className="text-xl text-gray-600 mb-4">No properties found</p>
                                    <button
                                        onClick={clearFilters}
                                        className="px-6 py-2 bg-[#ef0d50] text-white rounded-lg hover:bg-[#eb3a70]"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Map View */}
                    <div className={`${showMap ? 'w-full lg:w-1/2' : 'hidden'} relative`}>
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
                                    position={[property.latitude!, property.longitude!]}
                                    icon={createCustomIcon(getMarkerColor(property))}
                                    eventHandlers={{
                                        click: () => setSelectedProperty(property),
                                        mouseover: () => setHoveredPropertyId(property.id),
                                        mouseout: () => setHoveredPropertyId(null),
                                    }}
                                >
                                    <Popup>
                                        <div className="w-64">
                                            <img
                                                src={property.images[0]?.image_url || '/images/placeholder.jpg'}
                                                alt={property.title}
                                                className="w-full h-32 object-cover rounded-lg mb-2"
                                            />
                                            <h4 className="font-bold text-lg text-[#ef0d50] mb-1">
                                                ZMW {parseFloat(property.price).toLocaleString()}
                                            </h4>
                                            <p className="font-semibold mb-2">{property.title}</p>
                                            <div className="flex gap-3 mb-2 text-sm text-gray-600">
                                                <span>{property.bedrooms} beds</span>
                                                <span>{property.bathrooms} baths</span>
                                            </div>
                                            <button
                                                onClick={() => router.visit(`/properties/${property.id}`)}
                                                className="w-full py-2 bg-[#ef0d50] text-white rounded-lg hover:bg-[#eb3a70] text-sm font-semibold"
                                            >
                                                View Details
                                            </button>
                                        </div>
                                    </Popup>
                                </Marker>
                            ))}
                        </MapContainer>

                        {/* Map Legend */}
                        <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg z-[1000]">
                            <h4 className="font-semibold text-sm mb-2">Legend</h4>
                            <div className="space-y-2 text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                                    <span>For Rent</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                                    <span>For Sale</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 bg-[#ef0d50] rounded-full"></div>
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
