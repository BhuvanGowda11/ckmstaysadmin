import React, { useState } from 'react';
import {
  Building2,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Star,
  MapPin,
  DollarSign,
  CheckCircle2,
  Globe,
  Tag,
  X,
  Layers,
  Sparkles,
  Bed,
  Tv,
  Wifi,
  Video
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Resort, RoomType, SpecialOffer, DatePriceOverride } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { AvailabilityCalendar } from '../common/AvailabilityCalendar';

export const ResortsTab: React.FC = () => {
  const { resorts, addResort, updateResort, deleteResort, togglePublishResort, settings } = useAdmin();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterPublished, setFilterPublished] = useState<'all' | 'published' | 'draft'>('all');
  const [editingResort, setEditingResort] = useState<Resort | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currency = settings.general.currencySymbol || '₹';

  // Filter logic
  const filteredResorts = resorts.filter(r => {
    const matchesSearch =
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterPublished === 'all'
        ? true
        : filterPublished === 'published'
        ? r.isPublished
        : !r.isPublished;
    return matchesSearch && matchesStatus;
  });

  const handleOpenCreate = () => {
    const newEmptyResort: Resort = {
      id: `resort-${Date.now()}`,
      name: '',
      slug: '',
      tagline: '',
      location: '',
      stateRegion: '',
      description: '',
      coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200',
      images: [
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200'
      ],
      videoUrl: '',
      pricing: {
        adultRate: 5000,
        childRate: 2000,
        weekendSurgePercentage: 15,
        currency: 'INR'
      },
      rating: 4.8,
      reviewCount: 0,
      amenities: ['Wi-Fi', 'Swimming Pool', 'Spa', 'Restaurant'],
      rooms: [
        {
          id: `room-${Date.now()}`,
          name: 'Deluxe Ocean Suite',
          capacityAdults: 2,
          capacityChildren: 1,
          pricePerNight: 500,
          inventoryCount: 10,
          description: 'Spacious oceanfront suite with private terrace.',
          images: []
        }
      ],
      specialOffers: [],
      dateOverrides: [],
      seo: {
        metaTitle: '',
        metaDescription: '',
        keywords: '',
        canonicalUrl: ''
      },
      isPublished: true,
      isFeatured: false,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setEditingResort(newEmptyResort);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (resort: Resort) => {
    const cloned = JSON.parse(JSON.stringify(resort));
    if (!cloned.pricing) {
      cloned.pricing = { adultRate: 0, childRate: 0, weekendSurgePercentage: 0, currency: 'INR' };
    }
    if (!cloned.rooms) cloned.rooms = [];
    if (!cloned.amenities) cloned.amenities = [];
    if (!cloned.images) cloned.images = [];
    if (!cloned.dateOverrides) cloned.dateOverrides = [];
    if (!cloned.seo) cloned.seo = { metaTitle: '', metaDescription: '', keywords: '', canonicalUrl: '' };
    setEditingResort(cloned);
    setIsModalOpen(true);
  };

  const handleSaveResort = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingResort) return;

    if (!editingResort.name.trim()) return;

    // Auto slug if empty
    if (!editingResort.slug) {
      editingResort.slug = editingResort.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    }

    const exists = resorts.some(r => r.id === editingResort.id);
    if (exists) {
      updateResort(editingResort);
    } else {
      addResort(editingResort);
    }
    setIsModalOpen(false);
    setEditingResort(null);
  };

  // Helper for adding room
  const handleAddRoom = () => {
    if (!editingResort) return;
    const newRoom: RoomType = {
      id: `room-${Date.now()}`,
      name: 'Executive Villa',
      capacityAdults: 2,
      capacityChildren: 2,
      pricePerNight: 650,
      inventoryCount: 5,
      description: 'Private villa with plunge pool.',
      images: []
    };
    setEditingResort({ ...editingResort, rooms: [...editingResort.rooms, newRoom] });
  };

  const handleRemoveRoom = (roomId: string) => {
    if (!editingResort) return;
    setEditingResort({
      ...editingResort,
      rooms: editingResort.rooms.filter(r => r.id !== roomId)
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search resorts by name, location..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Status Filter & Add Button */}
        <div className="flex items-center gap-2">
          <select
            value={filterPublished}
            onChange={e => setFilterPublished(e.target.value as any)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published Only</option>
            <option value="draft">Drafts / Unpublished</option>
          </select>

          <button
            onClick={handleOpenCreate}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add New Resort
          </button>
        </div>
      </div>

      {/* Resorts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResorts.map((resort, resIdx) => (
          <div
            key={resort.id ? `resort-${resort.id}-${resIdx}` : `resort-idx-${resIdx}`}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            {/* Resort Cover & Status Badge */}
            <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={resort.coverImage}
                alt={resort.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase backdrop-blur-md shadow-md ${
                    resort.isPublished
                      ? 'bg-emerald-500/90 text-white'
                      : 'bg-amber-500/90 text-white'
                  }`}
                >
                  {resort.isPublished ? 'Published' : 'Draft'}
                </span>
                {resort.isFeatured && (
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-purple-500/90 text-white backdrop-blur-md">
                    Featured
                  </span>
                )}
              </div>

              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-amber-400 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{resort.rating} ({resort.reviewCount})</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white line-clamp-1">
                  {resort.name}
                </h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span className="truncate">{resort.location}</span>
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-2">
                  {resort.tagline || resort.description}
                </p>
              </div>

              {/* Pricing & Amenities Tags */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Adult Rate:</span>
                  <span className="font-mono font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
                    {currency}{resort.pricing?.adultRate ?? 0}/night
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {(resort.amenities || []).slice(0, 3).map((a, i) => (
                    <span
                      key={`amenity-${resort.id || resIdx}-${i}`}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px]"
                    >
                      {a}
                    </span>
                  ))}
                  {(resort.amenities || []).length > 3 && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 text-[10px]">
                      +{(resort.amenities || []).length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Actions Row */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => togglePublishResort(resort.id)}
                  className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white font-medium flex items-center gap-1"
                >
                  {resort.isPublished ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{resort.isPublished ? 'Unpublish' : 'Publish'}</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(resort)}
                    className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteResort(resort.id)}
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

      {/* Add / Edit Resort Modal Drawer */}
      {isModalOpen && editingResort && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <Building2 className="w-6 h-6 text-emerald-400" />
                <h3 className="text-lg font-bold">
                  {editingResort.name ? `Edit: ${editingResort.name}` : 'Create New Luxury Resort'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Content */}
            <form onSubmit={handleSaveResort} className="p-6 overflow-y-auto space-y-6 text-xs">
              {/* Basic Info Section */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  1. General Resort Information
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Resort Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingResort.name}
                      onChange={e => setEditingResort({ ...editingResort, name: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                      placeholder="e.g. Grand Azure Ocean Resort"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Location & Country *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingResort.location}
                      onChange={e => setEditingResort({ ...editingResort, location: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                      placeholder="e.g. North Malé Atoll, Maldives"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Tagline / Catchphrase
                  </label>
                  <input
                    type="text"
                    value={editingResort.tagline}
                    onChange={e => setEditingResort({ ...editingResort, tagline: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    placeholder="Ultra-Luxury Oceanfront Sanctuary..."
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Full Property Description
                  </label>
                  <textarea
                    rows={3}
                    value={editingResort.description}
                    onChange={e => setEditingResort({ ...editingResort, description: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    placeholder="Describe guest experiences, dining, atmosphere..."
                  />
                </div>
              </div>

              {/* Media Uploader */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  2. Media Gallery & Tour Video
                </h4>
                <ImageUploader
                  images={editingResort.images}
                  coverImage={editingResort.coverImage}
                  videoUrl={editingResort.videoUrl}
                  onChangeImages={imgs => setEditingResort({ ...editingResort, images: imgs })}
                  onChangeCoverImage={cover => setEditingResort({ ...editingResort, coverImage: cover })}
                  onChangeVideoUrl={vid => setEditingResort({ ...editingResort, videoUrl: vid })}
                />
              </div>

              {/* Pricing & Weekend Surge */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  3. Pricing & Rates Configuration
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Adult Rate / Night ({currency})
                    </label>
                    <input
                      type="number"
                      value={editingResort.pricing?.adultRate ?? 0}
                      onChange={e =>
                        setEditingResort({
                          ...editingResort,
                          pricing: {
                            childRate: 0,
                            weekendSurgePercentage: 0,
                            currency: 'INR',
                            ...(editingResort.pricing || {}),
                            adultRate: Number(e.target.value)
                          }
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Child Rate / Night ({currency})
                    </label>
                    <input
                      type="number"
                      value={editingResort.pricing?.childRate ?? 0}
                      onChange={e =>
                        setEditingResort({
                          ...editingResort,
                          pricing: {
                            adultRate: 0,
                            weekendSurgePercentage: 0,
                            currency: 'INR',
                            ...(editingResort.pricing || {}),
                            childRate: Number(e.target.value)
                          }
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Weekend Surge (%)
                    </label>
                    <input
                      type="number"
                      value={editingResort.pricing?.weekendSurgePercentage ?? 0}
                      onChange={e =>
                        setEditingResort({
                          ...editingResort,
                          pricing: {
                            adultRate: 0,
                            childRate: 0,
                            currency: 'INR',
                            ...(editingResort.pricing || {}),
                            weekendSurgePercentage: Number(e.target.value)
                          }
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>
              </div>

              {/* Rooms Management */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    4. Room Inventory & Capacity
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddRoom}
                    className="px-3 py-1 bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Room Category
                  </button>
                </div>

                <div className="space-y-3">
                  {(editingResort.rooms || []).map((room, idx) => (
                    <div
                      key={room.id ? `room-${room.id}-${idx}` : `room-idx-${idx}`}
                      className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          Room #{idx + 1} Configuration
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveRoom(room.id)}
                          className="text-rose-500 hover:underline text-[11px]"
                        >
                          Remove Room
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                        <input
                          type="text"
                          placeholder="Room Name"
                          value={room.name}
                          onChange={e => {
                            const updatedRooms = [...editingResort.rooms];
                            updatedRooms[idx].name = e.target.value;
                            setEditingResort({ ...editingResort, rooms: updatedRooms });
                          }}
                          className="px-2 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800"
                        />
                        <input
                          type="number"
                          placeholder="Price/Night"
                          value={room.pricePerNight}
                          onChange={e => {
                            const updatedRooms = [...editingResort.rooms];
                            updatedRooms[idx].pricePerNight = Number(e.target.value);
                            setEditingResort({ ...editingResort, rooms: updatedRooms });
                          }}
                          className="px-2 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800"
                        />
                        <input
                          type="number"
                          placeholder="Adult Capacity"
                          value={room.capacityAdults}
                          onChange={e => {
                            const updatedRooms = [...editingResort.rooms];
                            updatedRooms[idx].capacityAdults = Number(e.target.value);
                            setEditingResort({ ...editingResort, rooms: updatedRooms });
                          }}
                          className="px-2 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800"
                        />
                        <input
                          type="number"
                          placeholder="Inventory Count"
                          value={room.inventoryCount}
                          onChange={e => {
                            const updatedRooms = [...editingResort.rooms];
                            updatedRooms[idx].inventoryCount = Number(e.target.value);
                            setEditingResort({ ...editingResort, rooms: updatedRooms });
                          }}
                          className="px-2 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability Calendar & Seasonal Prices */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  5. Availability & Date Price Rules
                </h4>
                <AvailabilityCalendar
                  basePrice={editingResort.pricing?.adultRate ?? 0}
                  dateOverrides={editingResort.dateOverrides || []}
                  onChangeOverrides={overrides => setEditingResort({ ...editingResort, dateOverrides: overrides })}
                  currencySymbol={currency}
                />
              </div>

              {/* SEO Information */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  6. Search Engine Optimization (SEO)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Meta Title
                    </label>
                    <input
                      type="text"
                      value={editingResort.seo.metaTitle}
                      onChange={e =>
                        setEditingResort({
                          ...editingResort,
                          seo: { ...editingResort.seo, metaTitle: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Target Keywords
                    </label>
                    <input
                      type="text"
                      value={editingResort.seo.keywords}
                      onChange={e =>
                        setEditingResort({
                          ...editingResort,
                          seo: { ...editingResort.seo, keywords: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                      placeholder="resort, luxury, overwater..."
                    />
                  </div>
                </div>
              </div>

              {/* Publishing Options */}
              <div className="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800">
                <div>
                  <p className="font-bold text-emerald-900 dark:text-emerald-200">Publish to Live Portal</p>
                  <p className="text-emerald-700 dark:text-emerald-400 text-[11px]">
                    If enabled, this resort will appear on guest booking searches.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={editingResort.isPublished}
                  onChange={e => setEditingResort({ ...editingResort, isPublished: e.target.checked })}
                  className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
              </div>

              {/* Bottom Buttons */}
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
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/30"
                >
                  Save Resort Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
