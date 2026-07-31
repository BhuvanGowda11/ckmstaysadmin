import React, { useState } from 'react';
import {
  Tag,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Sparkles,
  Percent,
  Calendar,
  Building2,
  Home
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Coupon } from '../../types';

export const PromotionsTab: React.FC = () => {
  const {
    coupons,
    addCoupon,
    updateCoupon,
    deleteCoupon,
    toggleCouponActive,
    resorts,
    updateResort,
    homestays,
    updateHomestay,
    settings
  } = useAdmin();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);

  const currency = settings.general.currencySymbol || '$';

  const handleOpenCreate = () => {
    const newCoupon: Coupon = {
      id: `cp-${Date.now()}`,
      code: 'SUMMER2026',
      description: '15% instant discount on summer bookings',
      discountType: 'percentage',
      discountValue: 15,
      minBookingValue: 400,
      validFrom: '2026-06-01',
      validTo: '2026-08-31',
      usageLimit: 300,
      usageCount: 0,
      active: true
    };
    setEditingCoupon(newCoupon);
    setIsModalOpen(true);
  };

  const handleSaveCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCoupon || !editingCoupon.code.trim()) return;

    const exists = coupons.some(c => c.id === editingCoupon.id);
    if (exists) updateCoupon(editingCoupon);
    else addCoupon(editingCoupon);

    setIsModalOpen(false);
    setEditingCoupon(null);
  };

  return (
    <div className="space-y-6">
      {/* Coupons Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Promotions & Discount Coupons</h3>
          <p className="text-xs text-slate-400">Manage promotional codes, seasonal deals, and featured highlights</p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md transition-colors flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Create New Coupon Code
        </button>
      </div>

      {/* Coupons List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map(coupon => (
          <div
            key={coupon.id}
            className={`bg-white dark:bg-slate-900 border rounded-3xl p-5 shadow-sm space-y-3 relative ${
              coupon.active ? 'border-emerald-200 dark:border-emerald-800' : 'border-slate-200 dark:border-slate-800 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-mono font-black text-sm rounded-xl">
                {coupon.code}
              </span>

              <button
                onClick={() => toggleCouponActive(coupon.id)}
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  coupon.active ? 'bg-emerald-500 text-white' : 'bg-slate-300 text-slate-700'
                }`}
              >
                {coupon.active ? 'Active' : 'Disabled'}
              </button>
            </div>

            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{coupon.description}</p>

            <div className="space-y-1 text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-2">
              <div className="flex justify-between">
                <span>Discount Rate:</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {coupon.discountType === 'percentage' ? `${coupon.discountValue}% Off` : `${currency}${coupon.discountValue} Off`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Min Booking Value:</span>
                <span className="font-mono">{currency}{coupon.minBookingValue}</span>
              </div>
              <div className="flex justify-between">
                <span>Redemptions:</span>
                <span className="font-mono">{coupon.usageCount} / {coupon.usageLimit}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">Valid: {coupon.validFrom} to {coupon.validTo}</span>
              <button
                onClick={() => deleteCoupon(coupon.id)}
                className="p-1 text-rose-500 hover:bg-rose-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Resorts Highlight Section */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500" /> Featured Property Highlights on Homepage
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {resorts.map(r => (
            <div
              key={r.id}
              className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2 max-w-[180px]">
                <Building2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">{r.name}</span>
              </div>
              <button
                type="button"
                onClick={() => updateResort({ ...r, isFeatured: !r.isFeatured })}
                className={`px-2.5 py-1 rounded-xl font-bold text-[10px] transition-colors ${
                  r.isFeatured ? 'bg-purple-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600'
                }`}
              >
                {r.isFeatured ? 'Featured' : 'Mark Featured'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Coupon Modal */}
      {isModalOpen && editingCoupon && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-lg rounded-3xl shadow-2xl p-6 space-y-4 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Create / Edit Coupon</h3>

            <form onSubmit={handleSaveCoupon} className="space-y-3">
              <div>
                <label className="block font-semibold mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={editingCoupon.code}
                  onChange={e => setEditingCoupon({ ...editingCoupon, code: e.target.value.toUpperCase() })}
                  className="w-full px-3 py-2 border rounded-xl font-mono uppercase font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Description</label>
                <input
                  type="text"
                  value={editingCoupon.description}
                  onChange={e => setEditingCoupon({ ...editingCoupon, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Discount Type</label>
                  <select
                    value={editingCoupon.discountType}
                    onChange={e => setEditingCoupon({ ...editingCoupon, discountType: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount ({currency})</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Discount Value</label>
                  <input
                    type="number"
                    value={editingCoupon.discountValue}
                    onChange={e => setEditingCoupon({ ...editingCoupon, discountValue: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-200 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white font-bold rounded-xl"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
