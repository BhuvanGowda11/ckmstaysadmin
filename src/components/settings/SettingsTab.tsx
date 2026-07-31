import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  CreditCard,
  Mail,
  Receipt,
  Users,
  Shield,
  Save,
  Check,
  Building2,
  DollarSign,
  Plus,
  Trash2
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Settings, AdminRole } from '../../types';

export const SettingsTab: React.FC = () => {
  const { settings, updateSettings, adminUsers, addAdminUser, deleteAdminUser } = useAdmin();

  const [activeSection, setActiveSection] = useState<'general' | 'payments' | 'notifications' | 'taxes' | 'users'>('general');
  const [editingSettings, setEditingSettings] = useState<Settings>(JSON.parse(JSON.stringify(settings)));
  const [saveSuccess, setSaveSuccess] = useState(false);

  // New Admin User Form State
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState<AdminRole>('resort_manager');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(editingSettings);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleCreateAdminUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserEmail || !newUserName) return;
    addAdminUser({
      id: `usr-${Date.now()}`,
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      active: true,
      lastLogin: 'Never'
    });
    setNewUserName('');
    setNewUserEmail('');
  };

  return (
    <div className="space-y-6">
      {/* Settings Sub-navigation Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {[
            { id: 'general', label: 'General Portal' },
            { id: 'payments', label: 'Payment Gateways' },
            { id: 'notifications', label: 'Email / SMS Settings' },
            { id: 'taxes', label: 'Taxes & Levies' },
            { id: 'users', label: 'Users & RBAC Roles' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeSection === tab.id
                  ? 'bg-slate-900 text-white dark:bg-emerald-600 shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeSection !== 'users' && (
          <button
            onClick={handleSaveSettings}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-1.5 transition-all shrink-0"
          >
            {saveSuccess ? (
              <>
                <Check className="w-4 h-4" /> System Updated!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" /> Save System Settings
              </>
            )}
          </button>
        )}
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Section 1: General */}
        {activeSection === 'general' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
              Portal Identification & Branding
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Site Title</label>
                <input
                  type="text"
                  value={editingSettings.general.siteTitle}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      general: { ...editingSettings.general, siteTitle: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Brand Tagline</label>
                <input
                  type="text"
                  value={editingSettings.general.tagline}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      general: { ...editingSettings.general, tagline: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block font-semibold mb-1">Currency Symbol</label>
                <input
                  type="text"
                  value={editingSettings.general.currencySymbol}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      general: { ...editingSettings.general, currencySymbol: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 font-mono text-center font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Currency Code</label>
                <input
                  type="text"
                  value={editingSettings.general.currencyCode}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      general: { ...editingSettings.general, currencyCode: e.target.value.toUpperCase() }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 uppercase font-mono text-center font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">System Timezone</label>
                <input
                  type="text"
                  value={editingSettings.general.timezone}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      general: { ...editingSettings.general, timezone: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Section 2: Payments */}
        {activeSection === 'payments' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 text-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
              Payment Gateway Integrations
            </h3>

            {/* Stripe */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-white">Stripe Payments</span>
                <input
                  type="checkbox"
                  checked={editingSettings.paymentGateways.stripe.enabled}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      paymentGateways: {
                        ...editingSettings.paymentGateways,
                        stripe: { ...editingSettings.paymentGateways.stripe, enabled: e.target.checked }
                      }
                    })
                  }
                  className="w-5 h-5 rounded text-emerald-600"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="password"
                  placeholder="Stripe Publishable Key"
                  value={editingSettings.paymentGateways.stripe.publicKey}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      paymentGateways: {
                        ...editingSettings.paymentGateways,
                        stripe: { ...editingSettings.paymentGateways.stripe, publicKey: e.target.value }
                      }
                    })
                  }
                  className="px-3 py-2 border rounded-xl bg-white dark:bg-slate-800 font-mono"
                />
                <input
                  type="password"
                  placeholder="Stripe Secret Key"
                  value={editingSettings.paymentGateways.stripe.secretKey}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      paymentGateways: {
                        ...editingSettings.paymentGateways,
                        stripe: { ...editingSettings.paymentGateways.stripe, secretKey: e.target.value }
                      }
                    })
                  }
                  className="px-3 py-2 border rounded-xl bg-white dark:bg-slate-800 font-mono"
                />
              </div>
            </div>

            {/* Razorpay */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-white">Razorpay Integration</span>
                <input
                  type="checkbox"
                  checked={editingSettings.paymentGateways.razorpay.enabled}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      paymentGateways: {
                        ...editingSettings.paymentGateways,
                        razorpay: { ...editingSettings.paymentGateways.razorpay, enabled: e.target.checked }
                      }
                    })
                  }
                  className="w-5 h-5 rounded text-emerald-600"
                />
              </div>
              <input
                type="password"
                placeholder="Razorpay Key ID"
                value={editingSettings.paymentGateways.razorpay.publicKey}
                onChange={e =>
                  setEditingSettings({
                    ...editingSettings,
                    paymentGateways: {
                      ...editingSettings.paymentGateways,
                      razorpay: { ...editingSettings.paymentGateways.razorpay, publicKey: e.target.value }
                    }
                  })
                }
                className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-slate-800 font-mono"
              />
            </div>
          </div>
        )}

        {/* Section 3: Notifications */}
        {activeSection === 'notifications' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
              Email & SMS Alert Notifications
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">Notify Admin on New Reservation</p>
                  <p className="text-[11px] text-slate-400">Receive instant email whenever a guest books.</p>
                </div>
                <input
                  type="checkbox"
                  checked={editingSettings.notifications.notifyOnNewBooking}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      notifications: { ...editingSettings.notifications, notifyOnNewBooking: e.target.checked }
                    })
                  }
                  className="w-5 h-5 rounded text-emerald-600"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Admin Alert Recipient Email</label>
                <input
                  type="email"
                  value={editingSettings.notifications.alertEmail}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      notifications: { ...editingSettings.notifications, alertEmail: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>
          </div>
        )}

        {/* Section 4: Taxes */}
        {activeSection === 'taxes' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
              Taxes & Luxury Resort Levies
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Government GST Rate - Luxury Resorts (%)</label>
                <input
                  type="number"
                  value={editingSettings.tax.gstPercentageLuxuryResorts}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      tax: {
                        ...editingSettings.tax,
                        gstPercentageLuxuryResorts: Number(e.target.value)
                      }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 font-mono font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">GST Rate - Heritage Homestays (%)</label>
                <input
                  type="number"
                  value={editingSettings.tax.gstPercentageHomestays}
                  onChange={e =>
                    setEditingSettings({
                      ...editingSettings,
                      tax: {
                        ...editingSettings.tax,
                        gstPercentageHomestays: Number(e.target.value)
                      }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 font-mono font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Tax Registration Number (GSTIN/VAT)</label>
              <input
                type="text"
                value={editingSettings.tax.taxRegistrationNumber}
                onChange={e =>
                  setEditingSettings({
                    ...editingSettings,
                    tax: { ...editingSettings.tax, taxRegistrationNumber: e.target.value }
                  })
                }
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 font-mono"
              />
            </div>
          </div>
        )}

        {/* Section 5: Users & RBAC */}
        {activeSection === 'users' && (
          <div className="space-y-6 text-xs">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
                Create Staff Admin Account
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newUserName}
                  onChange={e => setNewUserName(e.target.value)}
                  className="px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
                />
                <input
                  type="email"
                  placeholder="Corporate Email Address"
                  value={newUserEmail}
                  onChange={e => setNewUserEmail(e.target.value)}
                  className="px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
                />
                <select
                  value={newUserRole}
                  onChange={e => setNewUserRole(e.target.value as AdminRole)}
                  className="px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 font-bold"
                >
                  <option value="super_admin">Super Admin</option>
                  <option value="resort_manager">Resort Manager</option>
                  <option value="reservations_desk">Reservations Desk</option>
                  <option value="accountant">Accountant</option>
                </select>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleCreateAdminUser}
                  className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add Staff Member
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
                Authorized System Administrators ({adminUsers.length})
              </h3>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {adminUsers.map(usr => (
                  <div key={usr.id} className="py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={usr.avatar} alt={usr.name} className="w-9 h-9 rounded-full object-cover" />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{usr.name}</p>
                        <p className="text-slate-400 text-[10px]">{usr.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 font-bold rounded-full text-[10px] uppercase">
                        {usr.role.replace('_', ' ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteAdminUser(usr.id)}
                        className="p-1 text-rose-500 hover:bg-rose-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
