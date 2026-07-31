import React, { useState } from 'react';
import {
  Users,
  Search,
  ShieldAlert,
  ShieldCheck,
  Star,
  Award,
  CalendarCheck2,
  DollarSign,
  Phone,
  Mail,
  MapPin,
  X,
  Lock,
  Unlock,
  Edit2
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Customer } from '../../types';

export const CustomersTab: React.FC = () => {
  const { customers, updateCustomer, toggleBlockCustomer, bookings, settings } = useAdmin();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const currency = settings.general.currencySymbol || '₹';

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Platinum': return 'bg-slate-900 text-amber-300 border-amber-400';
      case 'Gold': return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'Silver': return 'bg-slate-100 text-slate-800 border-slate-300';
      default: return 'bg-amber-50 text-amber-800 border-amber-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search customers by name, email, city..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div className="text-xs text-slate-500 font-semibold">
          Total Registered Guests: <strong className="text-slate-900 dark:text-white">{customers.length}</strong>
        </div>
      </div>

      {/* Customer Directory Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map(customer => {
          const customerBookings = bookings.filter(b => b.customerEmail.toLowerCase() === customer.email.toLowerCase());
          const totalSpentCalculated = customerBookings.reduce((sum, b) => sum + b.totalAmount, 0);

          return (
            <div
              key={customer.id}
              className={`bg-white dark:bg-slate-900 border rounded-3xl p-5 shadow-sm space-y-4 transition-all relative ${
                customer.isBlocked ? 'border-rose-300 dark:border-rose-900 bg-rose-50/20' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              {/* Header Avatar & Loyalty Tier */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={customer.avatar}
                    alt={customer.name}
                    className="w-12 h-12 rounded-2xl object-cover ring-2 ring-emerald-500/30"
                  />
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{customer.name}</h3>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" /> {customer.city}, {customer.country}
                    </p>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${getTierColor(customer.loyaltyTier)}`}>
                  {customer.loyaltyTier}
                </span>
              </div>

              {/* Contact Info */}
              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <p className="flex items-center gap-1.5 truncate">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {customer.email}
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {customer.phone}
                </p>
              </div>

              {/* Loyalty Stats */}
              <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Total Stays</span>
                  <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1 mt-0.5">
                    <CalendarCheck2 className="w-3.5 h-3.5 text-emerald-500" />
                    {customerBookings.length} Bookings
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Total Spend</span>
                  <p className="font-mono font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
                    {currency}{totalSpentCalculated.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setSelectedCustomer(customer)}
                  className="text-xs text-emerald-600 font-bold hover:underline"
                >
                  View Profile & History &rarr;
                </button>

                <button
                  onClick={() => toggleBlockCustomer(customer.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors ${
                    customer.isBlocked
                      ? 'bg-rose-600 text-white hover:bg-rose-700'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {customer.isBlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  <span>{customer.isBlocked ? 'Unblock' : 'Block'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Customer Detailed Profile Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden my-8 space-y-6 p-6 text-xs">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <img
                  src={selectedCustomer.avatar}
                  alt={selectedCustomer.name}
                  className="w-16 h-16 rounded-2xl object-cover ring-2 ring-emerald-500"
                />
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{selectedCustomer.name}</h3>
                  <p className="text-slate-500">{selectedCustomer.email} &bull; {selectedCustomer.phone}</p>
                  <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getTierColor(selectedCustomer.loyaltyTier)}`}>
                    {selectedCustomer.loyaltyTier} Tier Member ({selectedCustomer.loyaltyPoints} Points)
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Loyalty Points Editor */}
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800 space-y-2">
              <h4 className="font-bold text-emerald-900 dark:text-emerald-200">Loyalty Club Status</h4>
              <p className="text-slate-600 dark:text-slate-400">
                Customer joined on {selectedCustomer.joinedDate}. Notes: {selectedCustomer.notes || 'No notes.'}
              </p>
            </div>

            {/* Booking History */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 dark:text-white">Reservation History</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {bookings
                  .filter(b => b.customerEmail.toLowerCase() === selectedCustomer.email.toLowerCase())
                  .map(b => (
                    <div
                      key={b.id}
                      className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{b.itemName}</p>
                        <p className="text-[10px] text-slate-400 font-mono">{b.checkInDate} to {b.checkOutDate} ({b.bookingNumber})</p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono font-bold text-emerald-600">{currency}{b.totalAmount}</p>
                        <span className="text-[10px] font-bold uppercase text-slate-500">{b.status}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="px-5 py-2 bg-slate-800 text-white font-bold text-xs rounded-xl"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
