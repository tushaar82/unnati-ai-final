import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  IdCard,
  Award,
  FileText,
  Settings,
  LogOut,
  ChevronRight,
  Brain,
  Building2,
  FileSearch,
  Receipt,
  Zap,
  BarChart3,
  PieChart,
  Library,
  GraduationCap,
  CalendarDays,
  Briefcase,
  FileCheck,
  Calendar,
  Package,
  Shield,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path: string;
  badge?: number;
  category?: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  
  // Reporting Hub
  { id: 'gov-reports', label: 'Government Reports', icon: Building2, path: '/government-reports', category: 'Reporting' },
  { id: 'audit-reports', label: 'Audit Reports', icon: FileSearch, path: '/audit-reports', category: 'Reporting' },
  { id: 'gst-compliance', label: 'GST Compliance', icon: Receipt, path: '/gst-compliance', category: 'Reporting' },
  { id: 'compliance', label: 'Compliance Center', icon: FileText, path: '/compliance', category: 'Reporting' },
  { id: 'compliance-score', label: 'Compliance Score', icon: Shield, path: '/compliance-score', category: 'Reporting' },
  { id: 'analytics', label: 'AI Analytics', icon: Brain, path: '/analytics', category: 'Reporting' },
  { id: 'custom-reports', label: 'Custom Reports', icon: BarChart3, path: '/custom-reports', category: 'Reporting' },
  { id: 'data-visualization', label: 'Data Visualization', icon: PieChart, path: '/data-visualization', category: 'Reporting' },
  { id: 'annual-report', label: 'Annual Report', icon: FileCheck, path: '/annual-report', category: 'Reporting' },
  { id: 'compliance-calendar', label: 'Compliance Calendar', icon: Calendar, path: '/compliance-calendar', category: 'Reporting' },
  { id: 'inspection-pack', label: 'Inspection Pack', icon: Package, path: '/inspection-pack', category: 'Reporting' },
  
  // Academic Management
  { id: 'students', label: 'Students', icon: Users, path: '/students', category: 'Academic' },
  { id: 'exams', label: 'Examination', icon: GraduationCap, path: '/exams', category: 'Academic' },
  { id: 'timetable', label: 'Timetable', icon: CalendarDays, path: '/timetable', category: 'Academic' },
  { id: 'library', label: 'Library', icon: Library, path: '/library', category: 'Academic' },
  { id: 'apaar', label: 'APAAR ID Registry', icon: IdCard, path: '/apaar', badge: 745, category: 'Academic' },
  { id: 'credits', label: 'NCrF Credits', icon: Award, path: '/credits', category: 'Academic' },
  
  // Administration
  { id: 'hr', label: 'HR & Payroll', icon: Briefcase, path: '/hr', category: 'Administration' },
  { id: 'users', label: 'User Management', icon: Users, path: '/users', category: 'Administration' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings', category: 'Administration' },
];

const groupedNavItems = navItems.reduce((acc, item) => {
  const category = item.category || 'Other';
  if (!acc[category]) acc[category] = [];
  acc[category].push(item);
  return acc;
}, {} as Record<string, NavItem[]>);

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed left-0 top-0 z-40 h-screen w-[280px] bg-white border-r border-slate-200 flex flex-col shadow-sm"
    >
      {/* Logo Section */}
      <div className="h-16 flex items-center px-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">Unnati AI</h1>
            <p className="text-[10px] text-slate-500">Intelligent Reporting</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {Object.entries(groupedNavItems).map(([category, items]) => (
          <div key={category} className="mb-6">
            <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              {category}
            </p>
            <ul className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
                
                return (
                  <li key={item.id}>
                    <NavLink
                      to={item.path}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative',
                        isActive
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      )}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-blue-500 rounded-r-full"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                      <Icon className={cn(
                        'w-5 h-5 transition-colors',
                        isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'
                      )} />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span className="px-2 py-0.5 text-[10px] font-semibold bg-amber-100 text-amber-700 rounded-full">
                          {item.badge}
                        </span>
                      )}
                      {isActive && <ChevronRight className="w-4 h-4 text-blue-600" />}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-semibold text-sm">
            {user?.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Version */}
      <div className="px-4 py-2 text-[10px] text-slate-400 text-center border-t border-slate-100">
        v4.0.0 | Made in India 🇮🇳
      </div>
    </motion.aside>
  );
};
