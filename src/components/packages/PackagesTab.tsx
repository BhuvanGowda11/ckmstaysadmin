import React, { useState } from 'react';
import {
  Compass,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Clock,
  MapPin,
  DollarSign,
  Calendar,
  Check,
  X,
  ListPlus,
  Car
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { TravelPackage, ItineraryItem } from '../../types';
import { ImageUploader } from '../common/ImageUploader';

export const PackagesTab: React.FC = () => {
  const { packages, addPackage, updatePackage, deletePackage, togglePublishPackage, settings } = useAdmin();

  const [searchTerm, setSearchTerm] = useState('');
  const [editingPackage, setEditingPackage] = useState<TravelPackage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currency = settings.general.currencySymbol || '₹';

  const filteredPackages = packages.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenCreate = () => {
    const newPkg: TravelPackage = {
      id: `pkg-${Date.now()}`,
      title: '',
      slug: '',
      destination: '',
      durationDays: 5,
      durationNights: 4,
      description: '',
      coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200',
      images: [
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200'
      ],
      pricing: {
        perPersonRate: 990,
        coupleRate: 1800,
        groupDiscountPercentage: 10
      },
      itinerary: [
        {
          day: 1,
          title: 'Arrival & Welcome Dinner',
          description: 'Airport greeting and VIP hotel transfer.',
          activities: ['Airport Greeting', 'Welcome Drinks'],
          mealsIncluded: ['Dinner']
        }
      ],
      inclusions: ['4 Stars Accommodation', 'Daily Breakfast', 'Airport Transfer'],
      exclusions: ['International Flights', 'Visa Charges'],
      pickupLocations: ['Main International Airport'],
      isPublished: true,
      isFeatured: false,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setEditingPackage(newPkg);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (pkg: TravelPackage) => {
    const cloned = JSON.parse(JSON.stringify(pkg));
    if (!cloned.pricing) {
      cloned.pricing = { perPersonRate: 0, coupleRate: 0, childRate: 0, currency: 'INR' };
    }
    if (!cloned.itinerary) cloned.itinerary = [];
    if (!cloned.inclusions) cloned.inclusions = [];
    if (!cloned.exclusions) cloned.exclusions = [];
    if (!cloned.pickupLocations) cloned.pickupLocations = [];
    if (!cloned.images) cloned.images = [];
    setEditingPackage(cloned);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPackage || !editingPackage.title.trim()) return;

    if (!editingPackage.slug) {
      editingPackage.slug = editingPackage.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    }

    const exists = packages.some(p => p.id === editingPackage.id);
    if (exists) {
      updatePackage(editingPackage);
    } else {
      addPackage(editingPackage);
    }
    setIsModalOpen(false);
    setEditingPackage(null);
  };

  // Itinerary helper
  const handleAddItineraryDay = () => {
    if (!editingPackage) return;
    const nextDayNum = editingPackage.itinerary.length + 1;
    const newDay: ItineraryItem = {
      day: nextDayNum,
      title: `Day ${nextDayNum} Excursion`,
      description: 'Guided tour and activities.',
      activities: ['Guided Sightseeing'],
      mealsIncluded: ['Breakfast']
    };
    setEditingPackage({
      ...editingPackage,
      itinerary: [...editingPackage.itinerary, newDay]
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Search Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search travel packages by title or destination..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl shadow-md transition-colors flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Create Travel Package
        </button>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPackages.map((pkg, idx) => (
          <div
            key={pkg.id ? `pkg-${pkg.id}-${idx}` : `pkg-idx-${idx}`}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={pkg.coverImage}
                alt={pkg.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3">
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase backdrop-blur-md shadow-md ${
                    pkg.isPublished ? 'bg-purple-600 text-white' : 'bg-amber-500 text-white'
                  }`}
                >
                  {pkg.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Clock className="w-3 h-3 text-purple-400" /> {pkg.durationDays} Days / {pkg.durationNights} Nights
              </div>
            </div>

            {/* Details */}
            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white line-clamp-1">{pkg.title}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                  <span className="truncate">{pkg.destination}</span>
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-2">{pkg.description}</p>
              </div>

              {/* Pricing & Itinerary Count */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span>Itinerary Breakdown:</span>
                  <span className="font-semibold text-purple-600">{pkg.itinerary.length} Days Scheduled</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Per Person Rate:</span>
                  <span className="font-mono font-extrabold text-purple-600 dark:text-purple-400 text-sm">
                    {currency}{pkg.pricing?.perPersonRate ?? 0}
                  </span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => togglePublishPackage(pkg.id)}
                  className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white font-medium flex items-center gap-1"
                >
                  {pkg.isPublished ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{pkg.isPublished ? 'Unpublish' : 'Publish'}</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(pkg)}
                    className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deletePackage(pkg.id)}
                    className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Package Edit Modal Drawer */}
      {isModalOpen && editingPackage && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <Compass className="w-6 h-6 text-purple-400" />
                <h3 className="text-lg font-bold">
                  {editingPackage.title ? `Edit Package: ${editingPackage.title}` : 'Create Travel Itinerary Package'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-6 text-xs">
              {/* Basic Info */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  1. Package Title & Destination
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Package Title *</label>
                    <input
                      type="text"
                      required
                      value={editingPackage.title}
                      onChange={e => setEditingPackage({ ...editingPackage, title: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Destination *</label>
                    <input
                      type="text"
                      required
                      value={editingPackage.destination}
                      onChange={e => setEditingPackage({ ...editingPackage, destination: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Duration Days</label>
                    <input
                      type="number"
                      value={editingPackage.durationDays}
                      onChange={e => setEditingPackage({ ...editingPackage, durationDays: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Duration Nights</label>
                    <input
                      type="number"
                      value={editingPackage.durationNights}
                      onChange={e => setEditingPackage({ ...editingPackage, durationNights: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Per Person Rate ({currency})</label>
                    <input
                      type="number"
                      value={editingPackage.pricing?.perPersonRate ?? 0}
                      onChange={e =>
                        setEditingPackage({
                          ...editingPackage,
                          pricing: {
                            coupleRate: 0,
                            childRate: 0,
                            currency: 'INR',
                            ...(editingPackage.pricing || {}),
                            perPersonRate: Number(e.target.value)
                          }
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Couple Rate ({currency})</label>
                    <input
                      type="number"
                      value={editingPackage.pricing?.coupleRate ?? 0}
                      onChange={e =>
                        setEditingPackage({
                          ...editingPackage,
                          pricing: {
                            perPersonRate: 0,
                            childRate: 0,
                            currency: 'INR',
                            ...(editingPackage.pricing || {}),
                            coupleRate: Number(e.target.value)
                          }
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Overview Description</label>
                  <textarea
                    rows={3}
                    value={editingPackage.description}
                    onChange={e => setEditingPackage({ ...editingPackage, description: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              {/* Media Uploader */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  2. Photos Gallery
                </h4>
                <ImageUploader
                  images={editingPackage.images}
                  coverImage={editingPackage.coverImage}
                  onChangeImages={imgs => setEditingPackage({ ...editingPackage, images: imgs })}
                  onChangeCoverImage={cover => setEditingPackage({ ...editingPackage, coverImage: cover })}
                />
              </div>

              {/* Itinerary Day Builder */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    3. Day-by-Day Itinerary Builder
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddItineraryDay}
                    className="px-3 py-1 bg-purple-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Day {editingPackage.itinerary.length + 1}
                  </button>
                </div>

                <div className="space-y-3">
                  {editingPackage.itinerary.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-purple-600">Day {item.day} Schedule</span>
                      </div>
                      <input
                        type="text"
                        value={item.title}
                        onChange={e => {
                          const updated = [...editingPackage.itinerary];
                          updated[idx].title = e.target.value;
                          setEditingPackage({ ...editingPackage, itinerary: updated });
                        }}
                        className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800 font-semibold"
                        placeholder="Day Title"
                      />
                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={e => {
                          const updated = [...editingPackage.itinerary];
                          updated[idx].description = e.target.value;
                          setEditingPackage({ ...editingPackage, itinerary: updated });
                        }}
                        className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800"
                        placeholder="Detailed itinerary description..."
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Inclusions (Comma-separated)
                  </label>
                  <textarea
                    rows={3}
                    value={editingPackage.inclusions.join(', ')}
                    onChange={e =>
                      setEditingPackage({
                        ...editingPackage,
                        inclusions: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Exclusions (Comma-separated)
                  </label>
                  <textarea
                    rows={3}
                    value={editingPackage.exclusions.join(', ')}
                    onChange={e =>
                      setEditingPackage({
                        ...editingPackage,
                        exclusions: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              {/* Publish switch */}
              <div className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-950/40 rounded-2xl border border-purple-200 dark:border-purple-800">
                <div>
                  <p className="font-bold text-purple-900 dark:text-purple-200">Publish Package</p>
                  <p className="text-purple-700 dark:text-purple-400 text-[11px]">
                    Visible on public package catalog when enabled.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={editingPackage.isPublished}
                  onChange={e => setEditingPackage({ ...editingPackage, isPublished: e.target.checked })}
                  className="w-5 h-5 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-lg shadow-purple-900/30"
                >
                  Save Travel Package
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
