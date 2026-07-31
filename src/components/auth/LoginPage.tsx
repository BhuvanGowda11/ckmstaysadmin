import React, { useState } from 'react';
import { Sparkles, Shield, Lock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { AdminRole } from '../../types';

export const LoginPage: React.FC = () => {
  const { login } = useAdmin();
  const [email, setEmail] = useState('admin@luxurystays.com');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState<AdminRole>('super_admin');
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      login(email, role);
      setIsSubmitting(false);
    }, 600);
  };

  const handleQuickLogin = (presetEmail: string, presetRole: AdminRole) => {
    setEmail(presetEmail);
    setRole(presetRole);
    setIsSubmitting(true);
    setTimeout(() => {
      login(presetEmail, presetRole);
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-2xl backdrop-blur-xl relative z-10 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-xl shadow-emerald-500/20">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Luxury Stays & Tours</h1>
          <p className="text-xs text-slate-400">Enterprise Hospitality & Tourism Portal</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Admin Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                placeholder="admin@luxurystays.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                placeholder="••••••••••••"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Select Access Role (RBAC)</label>
            <div className="relative">
              <Shield className="w-4 h-4 text-emerald-500 absolute left-3 top-3" />
              <select
                value={role}
                onChange={e => setRole(e.target.value as AdminRole)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              >
                <option value="super_admin">Super Admin (Full System Access)</option>
                <option value="property_manager">Property Manager (Resorts & Homestays)</option>
                <option value="content_manager">Content Manager (CMS & SEO)</option>
                <option value="finance_manager">Finance Manager (Reports & Invoices)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
                className="rounded border-slate-700 bg-slate-800 text-emerald-500 focus:ring-emerald-500"
              />
              <span>Remember session</span>
            </label>
            <span className="text-emerald-400 text-[11px] hover:underline cursor-pointer">Forgot Password?</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 text-xs font-bold rounded-xl shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
          >
            {isSubmitting ? (
              <span className="animate-pulse">Authenticating Session...</span>
            ) : (
              <>
                <span>Sign In to Admin Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Credentials Presets */}
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">
            Quick One-Click Demo Sign In:
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickLogin('admin@luxurystays.com', 'super_admin')}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700/60 rounded-xl text-left transition-colors"
            >
              <p className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Super Admin
              </p>
              <p className="text-[10px] text-slate-400">admin@luxurystays.com</p>
            </button>

            <button
              onClick={() => handleQuickLogin('manager@luxurystays.com', 'property_manager')}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700/60 rounded-xl text-left transition-colors"
            >
              <p className="text-xs font-bold text-teal-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Property Manager
              </p>
              <p className="text-[10px] text-slate-400">manager@luxurystays.com</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
