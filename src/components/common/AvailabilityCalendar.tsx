import React, { useState } from 'react';
import { Calendar as CalendarIcon, DollarSign, Check, X, Plus, Trash2 } from 'lucide-react';
import { DatePriceOverride } from '../../types';

interface AvailabilityCalendarProps {
  basePrice: number;
  dateOverrides: DatePriceOverride[];
  onChangeOverrides: (overrides: DatePriceOverride[]) => void;
  currencySymbol?: string;
}

export const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  basePrice,
  dateOverrides,
  onChangeOverrides,
  currencySymbol = '$'
}) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [customPrice, setCustomPrice] = useState<number>(basePrice);
  const [isAvailable, setIsAvailable] = useState<boolean>(true);
  const [notes, setNotes] = useState('');

  const handleAddOverride = () => {
    if (!selectedDate) return;
    const existingIndex = dateOverrides.findIndex(d => d.date === selectedDate);
    const newEntry: DatePriceOverride = {
      date: selectedDate,
      price: customPrice,
      isAvailable,
      notes: notes.trim() || undefined
    };

    if (existingIndex >= 0) {
      const updated = [...dateOverrides];
      updated[existingIndex] = newEntry;
      onChangeOverrides(updated);
    } else {
      onChangeOverrides([...dateOverrides, newEntry]);
    }

    setSelectedDate('');
    setCustomPrice(basePrice);
    setIsAvailable(true);
    setNotes('');
  };

  const handleRemoveOverride = (date: string) => {
    onChangeOverrides(dateOverrides.filter(d => d.date !== date));
  };

  return (
    <div className="space-y-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-emerald-600" />
          Availability & Seasonal Price Overrides
        </label>
        <span className="text-xs text-slate-500">Base Price: {currencySymbol}{basePrice}/night</span>
      </div>

      {/* Add Date Override Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
        <div>
          <label className="block text-[11px] font-medium text-slate-500 mb-1">Target Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            className="w-full px-2 py-1.5 text-xs border border-slate-300 dark:border-slate-700 rounded bg-transparent"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-slate-500 mb-1">Custom Price ({currencySymbol})</label>
          <input
            type="number"
            value={customPrice}
            onChange={e => setCustomPrice(Number(e.target.value))}
            className="w-full px-2 py-1.5 text-xs border border-slate-300 dark:border-slate-700 rounded bg-transparent"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-slate-500 mb-1">Status</label>
          <select
            value={isAvailable ? 'available' : 'blocked'}
            onChange={e => setIsAvailable(e.target.value === 'available')}
            className="w-full px-2 py-1.5 text-xs border border-slate-300 dark:border-slate-700 rounded bg-transparent"
          >
            <option value="available">Available</option>
            <option value="blocked">Blocked / Sold Out</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={handleAddOverride}
            disabled={!selectedDate}
            className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold rounded flex items-center justify-center gap-1 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Save Date
          </button>
        </div>
      </div>

      {/* Overrides List */}
      {dateOverrides.length > 0 ? (
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Configured Date Rules:</p>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 max-h-48 overflow-y-auto">
            {dateOverrides.map((override, idx) => (
              <div key={idx} className="p-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{override.date}</span>
                  {override.isAvailable ? (
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-medium flex items-center gap-1">
                      <Check className="w-3 h-3" /> Available: {currencySymbol}{override.price}
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-medium flex items-center gap-1">
                      <X className="w-3 h-3" /> Blocked
                    </span>
                  )}
                  {override.notes && <span className="text-slate-400 italic">({override.notes})</span>}
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveOverride(override.date)}
                  className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-xs text-slate-400 italic text-center py-2">
          No custom seasonal prices set. All dates default to base price ({currencySymbol}{basePrice}).
        </p>
      )}
    </div>
  );
};
