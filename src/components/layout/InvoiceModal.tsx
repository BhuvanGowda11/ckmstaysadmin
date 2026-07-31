import React from 'react';
import { X, Download, Printer, CheckCircle, ShieldCheck } from 'lucide-react';
import { Booking } from '../../types';
import { useAdmin } from '../../context/AdminContext';
import { generateBookingPDFInvoice } from '../../utils/exportUtils';

interface InvoiceModalProps {
  booking: Booking | null;
  onClose: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ booking, onClose }) => {
  const { settings } = useAdmin();
  if (!booking) return null;

  const currency = settings.general.currencySymbol || '₹';

  const handleDownloadPDF = () => {
    generateBookingPDFInvoice(booking, settings);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
              {settings.general.siteTitle}
            </span>
            <h3 className="text-xl font-bold flex items-center gap-2">
              Invoice #{booking.bookingNumber}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPDF}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 shadow-md transition-colors"
            >
              <Download className="w-4 h-4" /> Download PDF
            </button>
            <button
              onClick={handlePrint}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
            >
              <Printer className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Body */}
        <div className="p-8 space-y-6 text-slate-800 dark:text-slate-200 text-xs">
          {/* Top Invoice Banner */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="font-bold text-sm text-slate-900 dark:text-white">{settings.general.siteTitle}</p>
              <p className="text-slate-500 mt-0.5">{settings.cms.contactDetails.officeAddress}</p>
              <p className="text-slate-500">Tax Reg: {settings.tax.taxRegistrationNumber}</p>
              <p className="text-slate-500">Contact: {settings.cms.contactDetails.supportEmail}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-semibold text-slate-500 uppercase text-[10px] tracking-wider">Invoice Date</p>
              <p className="font-mono text-sm font-bold text-slate-900 dark:text-white">{new Date().toLocaleDateString()}</p>
              <p className="font-semibold text-slate-500 uppercase text-[10px] tracking-wider mt-2">Payment Status</p>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 mt-0.5">
                {booking.paymentStatus}
              </span>
            </div>
          </div>

          {/* Guest & Reservation Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2 uppercase text-[10px] tracking-wider text-emerald-600">
                Billed To (Guest)
              </h4>
              <p className="font-semibold text-sm">{booking.customerName}</p>
              <p className="text-slate-500">{booking.customerEmail}</p>
              <p className="text-slate-500">{booking.customerPhone}</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2 uppercase text-[10px] tracking-wider text-emerald-600">
                Reservation Details
              </h4>
              <p className="font-semibold text-sm">{booking.itemName}</p>
              <p className="text-slate-500">{booking.itemLocation}</p>
              <p className="text-slate-500 font-mono">Check-in: {booking.checkInDate} &bull; Check-out: {booking.checkOutDate}</p>
              <p className="text-slate-500">Assigned: {booking.assignedRoomOrVilla || 'Pending Room Assignment'}</p>
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase text-slate-500">
                  <th className="py-2.5">Item Description</th>
                  <th className="py-2.5">Guests</th>
                  <th className="py-2.5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="py-3">
                    <p className="font-semibold text-slate-900 dark:text-white">{booking.itemName}</p>
                    <p className="text-[11px] text-slate-400">Stay duration: {booking.checkInDate} to {booking.checkOutDate}</p>
                  </td>
                  <td className="py-3">{booking.adultsCount} Adults, {booking.childrenCount} Children</td>
                  <td className="py-3 text-right font-mono font-medium">{currency}{booking.subtotal.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pricing Summary */}
          <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="w-full sm:w-64 space-y-2">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal:</span>
                <span className="font-mono">{currency}{booking.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax & Service Charge:</span>
                <span className="font-mono">{currency}{booking.taxAmount.toFixed(2)}</span>
              </div>
              {booking.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Discount ({booking.couponCodeApplied || 'Promo'}):</span>
                  <span className="font-mono">-{currency}{booking.discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700">
                <span>Total Booking Amount:</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400">{currency}{booking.totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 p-2 rounded-lg">
                <span>Amount Paid:</span>
                <span className="font-mono">{currency}{booking.amountPaid.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Bottom Security Note */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Computer generated invoice verified by {settings.general.siteTitle} central billing server.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
