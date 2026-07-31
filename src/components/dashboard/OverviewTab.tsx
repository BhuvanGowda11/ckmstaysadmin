import React from 'react';
import {
  Building2,
  Home,
  Compass,
  CalendarCheck2,
  DollarSign,
  TrendingUp,
  Users,
  Star,
  Bell,
  ArrowUpRight,
  Eye,
  CheckCircle2,
  Clock,
  ChevronRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { useAdmin } from '../../context/AdminContext';

export const OverviewTab: React.FC = () => {
  const {
    resorts,
    homestays,
    packages,
    bookings,
    customers,
    notifications,
    settings,
    setActiveTab,
    updateBookingStatus
  } = useAdmin();

  const currency = settings.general.currencySymbol || '₹';

  // Calculate high-level KPIs
  const totalRevenue = bookings
    .filter(b => b.status !== 'cancelled')
    .reduce((acc, b) => acc + b.totalAmount, 0);

  const confirmedBookingsCount = bookings.filter(b => b.status === 'confirmed').length;
  const pendingBookingsCount = bookings.filter(b => b.status === 'pending').length;

  // Chart Mock Data for Revenue Trends
  const monthlyRevenueData = [
    { month: 'Jan', revenue: 12400, bookings: 18 },
    { month: 'Feb', revenue: 15800, bookings: 22 },
    { month: 'Mar', revenue: 21000, bookings: 30 },
    { month: 'Apr', revenue: 18500, bookings: 26 },
    { month: 'May', revenue: 26400, bookings: 38 },
    { month: 'Jun', revenue: 31200, bookings: 44 },
    { month: 'Jul', revenue: 38900, bookings: 52 }
  ];

  const categoryDistributionData = [
    { name: 'Resorts', value: resorts.length, color: '#10b981' },
    { name: 'Homestays', value: homestays.length, color: '#06b6d4' },
    { name: 'Packages', value: packages.length, color: '#8b5cf6' }
  ];

  return (
    <div className="space-y-6">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Enterprise Command Center
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight mt-1">
            Welcome back, Hospitality Operations
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            System status normal &bull; {bookings.length} active reservations recorded across all properties.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('bookings')}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-900/40 transition-colors flex items-center gap-1.5"
          >
            <CalendarCheck2 className="w-4 h-4" /> Manage Bookings
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl border border-slate-700 transition-colors"
          >
            View Analytics
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Resorts */}
        <div
          onClick={() => setActiveTab('resorts')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-emerald-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Total Resorts</span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 group-hover:scale-110 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-2">{resorts.length}</p>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">
            {resorts.filter(r => r.isPublished).length} Published & Live
          </p>
        </div>

        {/* Total Homestays */}
        <div
          onClick={() => setActiveTab('homestays')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-teal-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Total Homestays</span>
            <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 group-hover:scale-110 transition-transform">
              <Home className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-2">{homestays.length}</p>
          <p className="text-[11px] text-teal-600 font-medium mt-1">
            {homestays.filter(h => h.isPublished).length} Active Properties
          </p>
        </div>

        {/* Total Packages */}
        <div
          onClick={() => setActiveTab('packages')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-purple-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Travel Packages</span>
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 group-hover:scale-110 transition-transform">
              <Compass className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-2">{packages.length}</p>
          <p className="text-[11px] text-purple-600 font-medium mt-1">
            {packages.filter(p => p.isPublished).length} Published Itineraries
          </p>
        </div>

        {/* Total Bookings */}
        <div
          onClick={() => setActiveTab('bookings')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Total Bookings</span>
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 group-hover:scale-110 transition-transform">
              <CalendarCheck2 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-2">{bookings.length}</p>
          <p className="text-[11px] text-blue-600 font-medium mt-1">
            {confirmedBookingsCount} Confirmed &bull; {pendingBookingsCount} Pending
          </p>
        </div>

        {/* Total Revenue */}
        <div
          onClick={() => setActiveTab('reports')}
          className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-amber-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Total Revenue</span>
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 group-hover:scale-110 transition-transform">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-2">
            {currency}{totalRevenue.toLocaleString()}
          </p>
          <p className="text-[11px] text-emerald-600 font-medium mt-1 flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" /> +18.4% vs last month
          </p>
        </div>
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Growth Trend Area Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Revenue Analytics</h3>
              <p className="text-xs text-slate-400">Monthly booking revenue growth trajectory</p>
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full">
              2026 YTD
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                  formatter={(val: any) => [`${currency}${val}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Pie */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Portfolio Distribution</h3>
            <p className="text-xs text-slate-400">Inventory breakdown by category</p>
          </div>

          <div className="h-48 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryDistributionData.map((entry, index) => (
                    <Cell key={`cell-${entry.name}-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                {resorts.length + homestays.length + packages.length}
              </p>
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Listings</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-1"></span>
              <span className="text-slate-600 dark:text-slate-400 font-medium">Resorts</span>
              <p className="font-bold">{resorts.length}</p>
            </div>
            <div>
              <span className="inline-block w-2 h-2 rounded-full bg-teal-500 mr-1"></span>
              <span className="text-slate-600 dark:text-slate-400 font-medium">Homestays</span>
              <p className="font-bold">{homestays.length}</p>
            </div>
            <div>
              <span className="inline-block w-2 h-2 rounded-full bg-purple-500 mr-1"></span>
              <span className="text-slate-600 dark:text-slate-400 font-medium">Packages</span>
              <p className="font-bold">{packages.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings & Notifications Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Bookings Table */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Bookings</h3>
              <p className="text-xs text-slate-400">Live incoming guest reservations</p>
            </div>
            <button
              onClick={() => setActiveTab('bookings')}
              className="text-xs text-emerald-600 font-bold hover:underline flex items-center gap-1"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider font-bold">
                  <th className="py-2 px-2">Booking ID</th>
                  <th className="py-2 px-2">Guest Name</th>
                  <th className="py-2 px-2">Property</th>
                  <th className="py-2 px-2">Dates</th>
                  <th className="py-2 px-2 text-right">Amount</th>
                  <th className="py-2 px-2 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {bookings.slice(0, 5).map((b, idx) => (
                  <tr key={b.id ? `overview-bk-${b.id}` : `overview-bk-idx-${idx}`} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-2 font-mono font-bold text-emerald-600">{b.bookingNumber}</td>
                    <td className="py-3 px-2 font-semibold text-slate-800 dark:text-slate-200">{b.customerName}</td>
                    <td className="py-3 px-2 text-slate-600 dark:text-slate-400 max-w-[140px] truncate">{b.itemName}</td>
                    <td className="py-3 px-2 text-slate-500 font-mono text-[11px]">{b.checkInDate}</td>
                    <td className="py-3 px-2 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {currency}{b.totalAmount}
                    </td>
                    <td className="py-3 px-2 text-center">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          b.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : b.status === 'pending'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            : b.status === 'completed'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live System Activity Feed */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-500" /> System Activity
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">Live Logs</span>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto">
            {notifications.map((n, idx) => (
              <div
                key={n.id ? `overview-notif-${n.id}` : `overview-notif-idx-${idx}`}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{n.title}</span>
                  <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
