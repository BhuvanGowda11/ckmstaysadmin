import React from 'react';
import {
  LayoutDashboard,
  Building2,
  Home,
  Compass,
  CalendarCheck2,
  Users,
  Star,
  BarChart3,
  Globe,
  Tag,
  Settings as SettingsIcon,
  LogOut,
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

interface SidebarProps {
  isOpen: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onCloseMobile }) => {
  const { activeTab, setActiveTab, logout, notifications, currentUser, activeRole } = useAdmin();

  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  const navItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'resorts', label: 'Resorts Management', icon: Building2 },
    { id: 'homestays', label: 'Homestays Management', icon: Home },
    { id: 'packages', label: 'Travel Packages', icon: Compass },
    { id: 'bookings', label: 'Bookings & Invoices', icon: CalendarCheck2, badge: unreadNotifsCount },
    { id: 'customers', label: 'Customers & Loyalty', icon: Users },
    { id: 'reviews', label: 'Reviews Moderation', icon: Star },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'cms', label: 'Website Content', icon: Globe },
    { id: 'promotions', label: 'Coupons & Deals', icon: Tag },
    { id: 'settings', label: 'Settings & Gateways', icon: SettingsIcon }
  ];

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'super_admin': return 'Super Admin';
      case 'property_manager': return 'Property Manager';
      case 'content_manager': return 'Content Manager';
      case 'finance_manager': return 'Finance Manager';
      default: return 'Admin';
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 w-64 bg-slate-900 text-slate-100 z-50 flex flex-col border-r border-slate-800 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Logo Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-emerald-500/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-base tracking-tight text-white leading-none">Luxury Stays</h1>
              <p className="text-[11px] font-medium text-emerald-400 mt-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Admin Portal
              </p>
            </div>
          </div>
        </div>

        {/* User Badge */}
        {currentUser && (
          <div className="mx-3 mt-4 p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-center gap-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-9 h-9 rounded-full object-cover ring-2 ring-emerald-500/30"
            />
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-slate-100 truncate">{currentUser.name}</p>
              <p className="text-[10px] text-emerald-400 font-medium truncate flex items-center gap-1">
                <ShieldAlert className="w-3 h-3 text-emerald-400" /> {getRoleLabel(activeRole)}
              </p>
            </div>
          </div>
        )}

        {/* Navigation Items List */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-900/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && item.badge > 0 ? (
                  <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Footer Info */}
        <div className="p-3.5 border-t border-slate-800/80 text-center">
          <p className="text-[11px] font-medium text-emerald-400/90 flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Direct Access Mode Active
          </p>
        </div>
      </aside>
    </>
  );
};
