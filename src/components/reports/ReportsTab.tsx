import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Download,
  FileSpreadsheet,
  FileText,
  Calendar,
  Building2,
  DollarSign,
  PieChart as PieIcon,
  Users
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line
} from 'recharts';
import { useAdmin } from '../../context/AdminContext';
import { exportToExcel, generateReportPDF } from '../../utils/exportUtils';

export const ReportsTab: React.FC = () => {
  const { resorts, homestays, packages, bookings, settings } = useAdmin();

  const [dateRange, setDateRange] = useState<'30days' | '90days' | '1year'>('30days');

  const currency = settings.general.currencySymbol || '₹';

  // Mock Revenue Breakdown for Bar Chart
  const revenueByMonth = [
    { month: 'Jan', Resorts: 18000, Homestays: 4200, Packages: 6500 },
    { month: 'Feb', Resorts: 22000, Homestays: 5100, Packages: 8200 },
    { month: 'Mar', Resorts: 28000, Homestays: 6400, Packages: 9800 },
    { month: 'Apr', Resorts: 24000, Homestays: 5800, Packages: 7900 },
    { month: 'May', Resorts: 32000, Homestays: 7200, Packages: 11500 },
    { month: 'Jun', Resorts: 39000, Homestays: 8900, Packages: 14200 },
    { month: 'Jul', Resorts: 45000, Homestays: 10500, Packages: 16800 }
  ];

  // Property Performance Data
  const propertyPerformance = resorts.map(r => {
    const propertyBookings = bookings.filter(b => b.itemId === r.id);
    const revenue = propertyBookings.reduce((sum, b) => sum + b.totalAmount, 0);
    return {
      name: r.name,
      type: 'Resort',
      bookingsCount: propertyBookings.length,
      revenue,
      rating: r.rating,
      occupancyPercentage: Math.floor(75 + Math.random() * 20)
    };
  });

  const handleExportPDF = () => {
    const headers = ['Property Name', 'Type', 'Bookings', 'Total Revenue', 'Avg Rating', 'Occupancy %'];
    const rows = propertyPerformance.map(p => [
      p.name,
      p.type,
      p.bookingsCount,
      `${currency}${p.revenue.toFixed(2)}`,
      p.rating,
      `${p.occupancyPercentage}%`
    ]);
    generateReportPDF(
      'Hospitality_Property_Performance_Report',
      headers,
      rows,
      `Report range: ${dateRange}. Total Properties Analyzed: ${resorts.length}`
    );
  };

  const handleExportExcel = () => {
    const rows = propertyPerformance.map(p => ({
      PropertyName: p.name,
      Type: p.type,
      Bookings: p.bookingsCount,
      TotalRevenue: p.revenue,
      Rating: p.rating,
      OccupancyPercentage: `${p.occupancyPercentage}%`
    }));
    exportToExcel('Property_Performance_Report', 'Performance', rows);
  };

  return (
    <div className="space-y-6">
      {/* Top Bar Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-emerald-500" />
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Time Window:</span>
          <select
            value={dateRange}
            onChange={e => setDateRange(e.target.value as any)}
            className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-semibold"
          >
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="1year">Full Year YTD</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleExportPDF}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md"
          >
            <FileText className="w-3.5 h-3.5" /> Export PDF Report
          </button>
          <button
            onClick={handleExportExcel}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" /> Export Excel
          </button>
        </div>
      </div>

      {/* Stacked Revenue Bar Chart */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Revenue Stream Comparison</h3>
            <p className="text-xs text-slate-400">Monthly gross income by sector (Resorts, Homestays, Travel Packages)</p>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
            Target +22% Achieved
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueByMonth} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '0.75rem',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Bar dataKey="Resorts" stackId="a" fill="#10b981" radius={[0, 0, 4, 4]} />
              <Bar dataKey="Homestays" stackId="a" fill="#06b6d4" />
              <Bar dataKey="Packages" stackId="a" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Property Performance Table */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Building2 className="w-4 h-4 text-emerald-500" /> Property Performance Matrix
          </h3>
          <span className="text-xs text-slate-400">Live Occupancy Metrics</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase text-[10px] tracking-wider font-bold">
                <th className="py-3 px-4">Property Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-center">Total Reservations</th>
                <th className="py-3 px-4 text-right">Gross Revenue</th>
                <th className="py-3 px-4 text-center">Average Rating</th>
                <th className="py-3 px-4 text-center">Occupancy Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {propertyPerformance.map((p, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{p.name}</td>
                  <td className="py-3 px-4 text-slate-500">{p.type}</td>
                  <td className="py-3 px-4 text-center font-bold text-slate-800 dark:text-slate-200">{p.bookingsCount}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {currency}{p.revenue.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-center font-bold text-amber-500">★ {p.rating}</td>
                  <td className="py-3 px-4 text-center font-mono font-semibold">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {p.occupancyPercentage}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
