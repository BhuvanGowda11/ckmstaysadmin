import React, { useState } from 'react';
import {
  CalendarCheck2,
  Search,
  Download,
  FileSpreadsheet,
  FileText,
  Bed,
  CheckCircle2,
  XCircle,
  Clock,
  DollarSign,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Filter,
  Eye,
  Edit,
  ShieldAlert
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Booking, BookingStatus, PaymentStatus } from '../../types';
import { InvoiceModal } from '../layout/InvoiceModal';
import { exportToCSV, exportToExcel } from '../../utils/exportUtils';

export const BookingsTab: React.FC = () => {
  const {
    bookings,
    updateBookingStatus,
    updatePaymentStatus,
    assignRoomToBooking,
    deleteBooking,
    resorts,
    homestays,
    settings
  } = useAdmin();

  const [activeStatusTab, setActiveStatusTab] = useState<BookingStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBookingForInvoice, setSelectedBookingForInvoice] = useState<Booking | null>(null);
  const [assigningRoomBookingId, setAssigningRoomBookingId] = useState<string | null>(null);
  const [roomInput, setRoomInput] = useState('');

  const currency = settings.general.currencySymbol || '₹';

  // Filter bookings
  const filteredBookings = bookings.filter(b => {
    const matchesStatus = activeStatusTab === 'all' ? true : b.status === activeStatusTab;
    const matchesSearch =
      b.bookingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleExportCSV = () => {
    const rows = filteredBookings.map(b => ({
      BookingNumber: b.bookingNumber,
      Property: b.itemName,
      GuestName: b.customerName,
      GuestEmail: b.customerEmail,
      Phone: b.customerPhone,
      CheckIn: b.checkInDate,
      CheckOut: b.checkOutDate,
      Status: b.status,
      PaymentStatus: b.paymentStatus,
      TotalAmount: b.totalAmount,
      AmountPaid: b.amountPaid,
      AssignedRoom: b.assignedRoomOrVilla || 'Unassigned'
    }));
    exportToCSV('Bookings_Report', rows);
  };

  const handleExportExcel = () => {
    const rows = filteredBookings.map(b => ({
      BookingNumber: b.bookingNumber,
      Property: b.itemName,
      GuestName: b.customerName,
      GuestEmail: b.customerEmail,
      Phone: b.customerPhone,
      CheckIn: b.checkInDate,
      CheckOut: b.checkOutDate,
      Status: b.status,
      PaymentStatus: b.paymentStatus,
      TotalAmount: b.totalAmount,
      AmountPaid: b.amountPaid,
      AssignedRoom: b.assignedRoomOrVilla || 'Unassigned'
    }));
    exportToExcel('Bookings_Spreadsheet', 'Bookings', rows);
  };

  const handleConfirmRoomAssignment = (bookingId: string) => {
    if (!roomInput.trim()) return;
    assignRoomToBooking(bookingId, roomInput.trim());
    setAssigningRoomBookingId(null);
    setRoomInput('');
  };

  return (
    <div className="space-y-6">
      {/* Top Search & Export Controls */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-2 lg:pb-0">
          {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map(tab => {
            const count = tab === 'all' ? bookings.length : bookings.filter(b => b.status === tab).length;
            const isActive = activeStatusTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveStatusTab(tab)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-emerald-600 shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                <span>{tab}</span>
                <span className="px-1.5 py-0.2 rounded-full bg-slate-800/20 text-[10px]">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Search & Export Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search booking #, guest name..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handleExportCSV}
              className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" /> CSV
            </button>
            <button
              onClick={handleExportExcel}
              className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" /> Excel
            </button>
          </div>
        </div>
      </div>

      {/* Bookings Table Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase text-[10px] tracking-wider font-bold">
                <th className="py-3 px-4">Booking #</th>
                <th className="py-3 px-4">Property / Item</th>
                <th className="py-3 px-4">Guest Information</th>
                <th className="py-3 px-4">Stay Dates</th>
                <th className="py-3 px-4">Room Assigned</th>
                <th className="py-3 px-4 text-center">Booking Status</th>
                <th className="py-3 px-4 text-center">Payment Status</th>
                <th className="py-3 px-4 text-right">Total Amount</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-12 text-slate-400">
                    No bookings found matching current filters.
                  </td>
                </tr>
              ) : (
                filteredBookings.map(b => (
                  <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    {/* Booking Number */}
                    <td className="py-3 px-4">
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 block">
                        {b.bookingNumber}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{b.createdAt}</span>
                    </td>

                    {/* Item */}
                    <td className="py-3 px-4 max-w-[180px]">
                      <p className="font-bold text-slate-900 dark:text-white truncate">{b.itemName}</p>
                      <p className="text-[10px] text-slate-500 truncate">{b.itemLocation}</p>
                    </td>

                    {/* Guest Info */}
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-800 dark:text-slate-200">{b.customerName}</p>
                      <p className="text-[10px] text-slate-400">{b.customerEmail}</p>
                    </td>

                    {/* Stay Dates */}
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                      <div>{b.checkInDate}</div>
                      <div className="text-[10px] text-slate-400">to {b.checkOutDate}</div>
                    </td>

                    {/* Room Assignment */}
                    <td className="py-3 px-4">
                      {assigningRoomBookingId === b.id ? (
                        <div className="flex gap-1">
                          <input
                            type="text"
                            placeholder="Villa / Room #"
                            value={roomInput}
                            onChange={e => setRoomInput(e.target.value)}
                            className="w-28 px-2 py-1 text-[11px] border rounded bg-white dark:bg-slate-800"
                          />
                          <button
                            onClick={() => handleConfirmRoomAssignment(b.id)}
                            className="px-2 py-1 bg-emerald-600 text-white rounded text-[10px] font-bold"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div
                          onClick={() => {
                            setAssigningRoomBookingId(b.id);
                            setRoomInput(b.assignedRoomOrVilla || '');
                          }}
                          className="cursor-pointer group flex items-center gap-1 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:text-emerald-600"
                        >
                          <Bed className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-500" />
                          <span>{b.assignedRoomOrVilla || 'Click to Assign'}</span>
                        </div>
                      )}
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-3 px-4 text-center">
                      <select
                        value={b.status}
                        onChange={e => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase cursor-pointer border-none focus:outline-none ${
                          b.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : b.status === 'pending'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            : b.status === 'completed'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>

                    {/* Payment Status Dropdown */}
                    <td className="py-3 px-4 text-center">
                      <select
                        value={b.paymentStatus}
                        onChange={e => updatePaymentStatus(b.id, e.target.value as PaymentStatus)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase cursor-pointer border-none focus:outline-none ${
                          b.paymentStatus === 'paid'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : b.paymentStatus === 'partial'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : b.paymentStatus === 'refunded'
                            ? 'bg-purple-50 text-purple-700 border border-purple-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        <option value="paid">Paid</option>
                        <option value="partial">Partial</option>
                        <option value="pending">Pending</option>
                        <option value="refunded">Refunded</option>
                      </select>
                    </td>

                    {/* Amount */}
                    <td className="py-3 px-4 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {currency}{b.totalAmount.toFixed(2)}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => setSelectedBookingForInvoice(b)}
                        className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white rounded-lg text-slate-700 dark:text-slate-300 font-semibold text-[11px] transition-colors inline-flex items-center gap-1"
                      >
                        <FileText className="w-3.5 h-3.5" /> Invoice
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Modal */}
      <InvoiceModal
        booking={selectedBookingForInvoice}
        onClose={() => setSelectedBookingForInvoice(null)}
      />
    </div>
  );
};
