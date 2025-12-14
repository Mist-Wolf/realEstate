import { useState, FormEvent } from 'react';
import { router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload } from 'lucide-react';

interface University {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

interface BoardingHouseCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  universities: University[];
}

const amenitiesOptions = [
  'WiFi',
  'Kitchen',
  'Parking',
  'Laundry',
  'Security',
  'Air Conditioning',
  'Study Area',
  'Common Room',
  'Gym',
  'Garden',
  'Pet Friendly',
];

export default function BoardingHouseCreateModal({ isOpen, onClose, universities }: BoardingHouseCreateModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    university_id: '',
    price_per_month: '',
    rooms_available: '',
    gender_preference: 'any',
    description: '',
    latitude: '',
    longitude: '',
    amenities: [] as string[],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUniversityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const uniId = e.target.value;
    const selected = universities.find(u => u.id === parseInt(uniId));
    
    if (selected) {
      setFormData(prev => ({
        ...prev,
        university_id: uniId,
        latitude: selected.latitude.toString(),
        longitude: selected.longitude.toString(),
      }));
    }
  };

  const toggleAmenity = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    router.post('/boarding-houses', formData, {
      onSuccess: () => {
        onClose();
        setFormData({
          name: '',
          university_id: '',
          price_per_month: '',
          rooms_available: '',
          gender_preference: 'any',
          description: '',
          latitude: '',
          longitude: '',
          amenities: [],
        });
      },
      onError: (errors) => {
        setErrors(errors);
        setIsSubmitting(false);
      },
      onFinish: () => {
        setIsSubmitting(false);
      }
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto my-8">
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Add Boarding House</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      placeholder="e.g., Sunrise Boarding House"
                      required
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      University <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.university_id}
                      onChange={handleUniversityChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      required
                    >
                      <option value="">Select a university</option>
                      {universities.map((uni) => (
                        <option key={uni.id} value={uni.id}>
                          {uni.name}
                        </option>
                      ))}
                    </select>
                    {errors.university_id && <p className="text-red-500 text-sm mt-1">{errors.university_id}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Price per Month (₱) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        value={formData.price_per_month}
                        onChange={(e) => setFormData({ ...formData, price_per_month: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                        placeholder="5000"
                        min="0"
                        step="100"
                        required
                      />
                      {errors.price_per_month && <p className="text-red-500 text-sm mt-1">{errors.price_per_month}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Rooms Available <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        value={formData.rooms_available}
                        onChange={(e) => setFormData({ ...formData, rooms_available: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                        placeholder="10"
                        min="1"
                        required
                      />
                      {errors.rooms_available && <p className="text-red-500 text-sm mt-1">{errors.rooms_available}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Gender Preference <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.gender_preference}
                      onChange={(e) => setFormData({ ...formData, gender_preference: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      required
                    >
                      <option value="any">Any</option>
                      <option value="male">Male Only</option>
                      <option value="female">Female Only</option>
                    </select>
                    {errors.gender_preference && <p className="text-red-500 text-sm mt-1">{errors.gender_preference}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      placeholder="Describe your boarding house..."
                      rows={4}
                      maxLength={1000}
                    />
                    {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Location (Auto-filled)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Latitude
                      </label>
                      <input
                        type="number"
                        value={formData.latitude}
                        onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-900"
                        placeholder="Auto-filled from university"
                        step="any"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Longitude
                      </label>
                      <input
                        type="number"
                        value={formData.longitude}
                        onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-900"
                        placeholder="Auto-filled from university"
                        step="any"
                        readOnly
                      />
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">
                    Coordinates are automatically set based on the selected university. You can adjust them if needed.
                  </p>
                </div>

                {/* Amenities */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Amenities</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {amenitiesOptions.map((amenity) => (
                      <label
                        key={amenity}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={formData.amenities.includes(amenity)}
                          onChange={() => toggleAmenity(amenity)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Adding...' : 'Add Boarding House'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
