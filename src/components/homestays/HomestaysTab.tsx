import React, { useState } from 'react';
import {
  Home,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Users,
  MapPin,
  Phone,
  DollarSign,
  X,
  CheckCircle2,
  Calendar,
  Sparkles
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Homestay, RoomType } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { AvailabilityCalendar } from '../common/AvailabilityCalendar';

export const HomestaysTab: React.FC = () => {
  const { homestays, addHomestay, updateHomestay, deleteHomestay, togglePublishHomestay, settings } = useAdmin();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'draft'>('all');
  const [editingHomestay, setEditingHomestay] = useState<Homestay | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currency = settings.general.currencySymbol || '₹';

  const filteredHomestays = homestays.filter(h => {
    const matchesSearch =
      h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.hostName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === 'all'
        ? true
        : filterStatus === 'published'
        ? h.isPublished
        : !h.isPublished;
    return matchesSearch && matchesStatus;
  });

  const handleOpenCreate = () => {
    const newHs: Homestay = {
      id: `hs-${Date.now()}`,
      name: '',
      slug: '',
      location: '',
      hostName: '',
      hostContact: '',
      description: '',
      coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200'
      ],
      videoUrl: '',
      pricing: {
        baseRatePerNight: 150,
        extraGuestFee: 25,
        cleaningFee: 20,
        weekendSurgePercentage: 10
      },
      maxGuests: 6,
      bedrooms: 3,
      bathrooms: 2,
      amenities: ['Wi-Fi', 'Home Cooked Breakfast', 'Parking', 'Garden Deck'],
      rooms: [
        {
          id: `room-${Date.now()}`,
          name: 'Master Heritage Suite',
          capacityAdults: 2,
          capacityChildren: 1,
          pricePerNight: 150,
          inventoryCount: 1,
          description: 'Spacious master bedroom with private balcony.',
          images: []
        }
      ],
      specialOffers: [],
      dateOverrides: [],
      isPublished: true,
      isFeatured: false,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setEditingHomestay(newHs);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (hs: Homestay) => {
    const cloned = JSON.parse(JSON.stringify(hs));
    if (!cloned.pricing) {
      cloned.pricing = { baseRatePerNight: 0, extraGuestFee: 0, cleaningFee: 0, weekendSurgePercentage: 0, currency: 'INR' };
    }
    if (!cloned.amenities) cloned.amenities = [];
    if (!cloned.images) cloned.images = [];
    if (!cloned.dateOverrides) cloned.dateOverrides = [];
    if (!cloned.seo) cloned.seo = { metaTitle: '', metaDescription: '', keywords: '', canonicalUrl: '' };
    setEditingHomestay(cloned);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingHomestay) return;
    if (!editingHomestay.name.trim()) return;

    if (!editingHomestay.slug) {
      editingHomestay.slug = editingHomestay.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    }

    const exists = homestays.some(h => h.id === editingHomestay.id);
    if (exists) {
      updateHomestay(editingHomestay);
    } else {
      addHomestay(editingHomestay);
    }
    setIsModalOpen(false);
    setEditingHomestay(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Search Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search homestays by name, host, location..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as any)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published Only</option>
            <option value="draft">Drafts Only</option>
          </select>

          <button
            onClick={handleOpenCreate}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold rounded-xl shadow-md transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add New Homestay
          </button>
        </div>
      </div>

      {/* Homestays Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHomestays.map((hs, idx) => (
          <div
            key={hs.id ? `homestay-${hs.id}-${idx}` : `homestay-idx-${idx}`}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={hs.coverImage}
                alt={hs.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3">
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase backdrop-blur-md shadow-md ${
                    hs.isPublished ? 'bg-teal-600 text-white' : 'bg-amber-500 text-white'
                  }`}
                >
                  {hs.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white line-clamp-1">{hs.name}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                  <span className="truncate">{hs.location}</span>
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-400" /> Host: {hs.hostName} ({hs.hostContact})
                </p>
              </div>

              {/* Guests & Pricing */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" /> Max {hs.maxGuests} Guests ({hs.bedrooms} Beds, {hs.bathrooms} Baths)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Base Rate:</span>
                  <span className="font-mono font-extrabold text-teal-600 dark:text-teal-400 text-sm">
                    {currency}{hs.pricing?.baseRatePerNight ?? 0}/night
                  </span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => togglePublishHomestay(hs.id)}
                  className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white font-medium flex items-center gap-1"
                >
                  {hs.isPublished ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{hs.isPublished ? 'Unpublish' : 'Publish'}</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(hs)}
                    className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteHomestay(hs.id)}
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

      {/* Homestay Modal */}
      {isModalOpen && editingHomestay && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <Home className="w-6 h-6 text-teal-400" />
                <h3 className="text-lg font-bold">
                  {editingHomestay.name ? `Edit Homestay: ${editingHomestay.name}` : 'Create Heritage Homestay'}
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
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  1. Homestay Details & Host Contact
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Homestay Name *</label>
                    <input
                      type="text"
                      required
                      value={editingHomestay.name}
                      onChange={e => setEditingHomestay({ ...editingHomestay, name: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Location *</label>
                    <input
                      type="text"
                      required
                      value={editingHomestay.location}
                      onChange={e => setEditingHomestay({ ...editingHomestay, location: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Host Name *</label>
                    <input
                      type="text"
                      required
                      value={editingHomestay.hostName}
                      onChange={e => setEditingHomestay({ ...editingHomestay, hostName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Host Contact Phone</label>
                    <input
                      type="text"
                      value={editingHomestay.hostContact}
                      onChange={e => setEditingHomestay({ ...editingHomestay, hostContact: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={editingHomestay.description}
                    onChange={e => setEditingHomestay({ ...editingHomestay, description: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              {/* Media Uploader */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  2. Photo Gallery & Video Tour
                </h4>
                <ImageUploader
                  images={editingHomestay.images}
                  coverImage={editingHomestay.coverImage}
                  videoUrl={editingHomestay.videoUrl}
                  onChangeImages={imgs => setEditingHomestay({ ...editingHomestay, images: imgs })}
                  onChangeCoverImage={cover => setEditingHomestay({ ...editingHomestay, coverImage: cover })}
                  onChangeVideoUrl={vid => setEditingHomestay({ ...editingHomestay, videoUrl: vid })}
                />
              </div>

              {/* Pricing & Capacity */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  3. Rates & Occupancy Settings
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Base Rate/Night ({currency})
                    </label>
                    <input
                      type="number"
                      value={editingHomestay.pricing?.baseRatePerNight ?? 0}
                      onChange={e =>
                        setEditingHomestay({
                          ...editingHomestay,
                          pricing: {
                            extraGuestFee: 0,
                            cleaningFee: 0,
                            weekendSurgePercentage: 0,
                            currency: 'INR',
                            ...(editingHomestay.pricing || {}),
                            baseRatePerNight: Number(e.target.value)
                          }
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Extra Guest Fee ({currency})
                    </label>
                    <input
                      type="number"
                      value={editingHomestay.pricing?.extraGuestFee ?? 0}
                      onChange={e =>
                        setEditingHomestay({
                          ...editingHomestay,
                          pricing: {
                            baseRatePerNight: 0,
                            cleaningFee: 0,
                            weekendSurgePercentage: 0,
                            currency: 'INR',
                            ...(editingHomestay.pricing || {}),
                            extraGuestFee: Number(e.target.value)
                          }
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Max Guests
                    </label>
                    <input
                      type="number"
                      value={editingHomestay.maxGuests}
                      onChange={e => setEditingHomestay({ ...editingHomestay, maxGuests: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Bedrooms
                    </label>
                    <input
                      type="number"
                      value={editingHomestay.bedrooms}
                      onChange={e => setEditingHomestay({ ...editingHomestay, bedrooms: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>
              </div>

              {/* Availability Calendar */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  4. Availability Calendar Rules
                </h4>
                <AvailabilityCalendar
                  basePrice={editingHomestay.pricing?.baseRatePerNight ?? 0}
                  dateOverrides={editingHomestay.dateOverrides || []}
                  onChangeOverrides={overrides => setEditingHomestay({ ...editingHomestay, dateOverrides: overrides })}
                  currencySymbol={currency}
                />
              </div>

              {/* Publish switch */}
              <div className="flex items-center justify-between p-4 bg-teal-50 dark:bg-teal-950/40 rounded-2xl border border-teal-200 dark:border-teal-800">
                <div>
                  <p className="font-bold text-teal-900 dark:text-teal-200">Publish Homestay Listing</p>
                  <p className="text-teal-700 dark:text-teal-400 text-[11px]">
                    Available for guest discovery when checked.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={editingHomestay.isPublished}
                  onChange={e => setEditingHomestay({ ...editingHomestay, isPublished: e.target.checked })}
                  className="w-5 h-5 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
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
                  className="px-6 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl shadow-lg shadow-teal-900/30"
                >
                  Save Homestay Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
