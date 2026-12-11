import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Search,
  FileText,
  CreditCard,
  MapPin,
  FileCheck2,
  Bell,
  User,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  PlusCircle,
  ShieldCheck,
  Briefcase,
  Layers,
  Sparkles,
  ExternalLink,
  LogOut,
  Heart,
  MessageSquare,
  HelpCircle,
  FolderLock,
  ListFilter,
  CheckCircle2,
  AlertTriangle,
  History,
  Settings,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { RoleBadge } from '../components/ui/RoleBadge';
import { BrandLogo } from '../components/ui/BrandLogo';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';
import { VoiceAssistant } from '../components/voice/VoiceAssistant';
import { UserRole } from '../types';

export const AppLayout: React.FC = () => {
  const { currentRole, currentUser, unreadNotificationCount, notifications, markNotificationAsRead, switchRole } = useApp();
  const { t, language } = useLanguage();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Role-specific navigation items adhering strictly to Requirements 5, 6, 7
  const getNavItems = () => {
    switch (currentRole) {
      case 'farmer':
        return [
          { label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, path: '/dashboard' },
          { label: 'Explore Lands', icon: <Search className="w-4 h-4" />, path: '/farmland' },
          { label: 'Saved Lands', icon: <Heart className="w-4 h-4" />, path: '/farmland?tab=saved' },
          { label: 'My Applications', icon: <FileCheck2 className="w-4 h-4" />, path: '/land-requests' },
          { label: 'Contracts', icon: <FileText className="w-4 h-4" />, path: '/contracts' },
          { label: 'Crop Marketplace', icon: <Layers className="w-4 h-4" />, path: '/marketplace' },
          { label: 'Messages', icon: <MessageSquare className="w-4 h-4" />, path: '/notifications?tab=messages' },
          { label: 'Notifications', icon: <Bell className="w-4 h-4" />, path: '/notifications', badge: unreadNotificationCount },
          { label: 'Profile', icon: <User className="w-4 h-4" />, path: '/profile' },
          { label: 'Help & Support', icon: <HelpCircle className="w-4 h-4" />, path: '/profile?tab=help' },
        ];
      case 'landowner':
        return [
          { label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, path: '/dashboard' },
          { label: 'My Listings', icon: <MapPin className="w-4 h-4" />, path: '/land-listings' },
          { label: 'Add Agricultural Land', icon: <PlusCircle className="w-4 h-4 text-[#245C36]" />, path: '/land-listings?action=add' },
          { label: 'Applications', icon: <FileCheck2 className="w-4 h-4" />, path: '/land-requests' },
          { label: 'Contracts', icon: <FileText className="w-4 h-4" />, path: '/contracts' },
          { label: 'Documents', icon: <FolderLock className="w-4 h-4" />, path: '/profile?tab=documents' },
          { label: 'Messages', icon: <MessageSquare className="w-4 h-4" />, path: '/notifications?tab=messages' },
          { label: 'Notifications', icon: <Bell className="w-4 h-4" />, path: '/notifications', badge: unreadNotificationCount },
          { label: 'Profile', icon: <User className="w-4 h-4" />, path: '/profile' },
          { label: 'Help', icon: <HelpCircle className="w-4 h-4" />, path: '/profile?tab=help' },
        ];
      case 'admin':
        return [
          { label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, path: '/admin' },
          { label: 'Verification Queue', icon: <ShieldCheck className="w-4 h-4" />, path: '/admin?tab=queue' },
          { label: 'Land Management', icon: <MapPin className="w-4 h-4" />, path: '/admin?tab=lands' },
          { label: 'User Management', icon: <User className="w-4 h-4" />, path: '/admin?tab=users' },
          { label: 'Applications', icon: <FileCheck2 className="w-4 h-4" />, path: '/admin?tab=applications' },
          { label: 'Contracts', icon: <FileText className="w-4 h-4" />, path: '/admin?tab=contracts' },
          { label: 'Disputes', icon: <AlertTriangle className="w-4 h-4" />, path: '/admin?tab=disputes' },
          { label: 'Audit Logs', icon: <History className="w-4 h-4" />, path: '/admin?tab=audit' },
          { label: 'Platform Settings', icon: <Settings className="w-4 h-4" />, path: '/admin?tab=settings' },
        ];
      case 'buyer':
      default:
        return [
          { label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, path: '/dashboard' },
          { label: 'Browse Crops', icon: <Search className="w-4 h-4" />, path: '/marketplace' },
          { label: 'Sourcing Demands', icon: <Layers className="w-4 h-4" />, path: '/requirements' },
          { label: 'Contracts', icon: <FileText className="w-4 h-4" />, path: '/contracts' },
          { label: 'Payment Records', icon: <CreditCard className="w-4 h-4" />, path: '/payments' },
          { label: 'Notifications', icon: <Bell className="w-4 h-4" />, path: '/notifications', badge: unreadNotificationCount },
          { label: 'Profile', icon: <User className="w-4 h-4" />, path: '/profile' },
        ];
    }
  };

  const navItems = getNavItems();

  const isActive = (itemPath: string) => {
    const [pathPart, queryPart] = itemPath.split('?');
    if (queryPart) {
      return location.pathname === pathPart && location.search.includes(queryPart);
    }
    return location.pathname === pathPart && (!location.search || itemPath === '/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F4] text-[#1F2937]">
      {/* Top Demo Context Bar */}
      <div className="bg-[#245C36] text-white py-1 px-4 text-xs font-medium flex items-center justify-between border-b border-[#1D4A2B]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-100">
            Active Mode: {currentRole.toUpperCase()}
          </span>
          <span className="hidden sm:inline text-white/60">|</span>
          <span className="hidden sm:inline text-white/80 text-[11px]">
            Acting as <strong>{currentUser.name}</strong>
          </span>
        </div>

        {/* Quick Role Switcher for seamless testing */}
        <div className="flex items-center gap-1.5 text-[11px]">
          <span className="text-white/60 hidden md:inline">Quick Switch:</span>
          {(['farmer', 'landowner', 'admin'] as UserRole[]).map(r => (
            <button
              key={r}
              onClick={() => {
                switchRole(r);
                if (r === 'admin') navigate('/admin');
                else navigate('/dashboard');
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition cursor-pointer capitalize ${
                currentRole === r
                  ? 'bg-white text-[#245C36] shadow-xs'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Desktop Collapsible Left Sidebar */}
        <aside
          className={`hidden md:flex flex-col bg-white border-r border-[#E5E7EB] transition-all duration-200 z-20 sticky top-0 h-screen ${
            collapsed ? 'w-20' : 'w-64'
          }`}
        >
          {/* Brand header */}
          <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
            <BrandLogo size="md" showWordmark={!collapsed} />
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition cursor-pointer"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Current Role Indicator */}
          {!collapsed && (
            <div className="px-4 py-3 bg-[#F7F8F4] border-b border-[#E5E7EB] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold text-gray-900 capitalize">{currentRole} Workspace</span>
              </div>
              <RoleBadge role={currentRole} />
            </div>
          )}

          {/* Nav Items List */}
          <nav className="flex-1 overflow-y-auto p-3 space-y-1">
            {navItems.map((item, idx) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={idx}
                  to={item.path}
                  title={collapsed ? item.label : undefined}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#F4F8F4] text-[#245C36] font-bold border border-[#CFDFD1]'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  } ${collapsed ? 'justify-center px-2' : ''}`}
                >
                  <span className="shrink-0">{item.icon}</span>
                  {!collapsed && <span className="truncate flex-1">{item.label}</span>}
                  {!collapsed && item.badge && item.badge > 0 ? (
                    <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full shrink-0">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Public Website Link */}
          <div className="p-3 border-t border-[#E5E7EB] space-y-1">
            <Link
              to="/"
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-gray-600 hover:text-[#245C36] rounded-xl hover:bg-gray-50 transition ${
                collapsed ? 'justify-center px-1' : ''
              }`}
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Public Landing Page</span>}
            </Link>
          </div>
        </aside>

        {/* Mobile Navigation Drawer */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <div className="relative w-72 max-w-[80vw] bg-white h-full flex flex-col z-10 border-r border-[#E5E7EB]">
              <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
                <BrandLogo size="sm" />
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-4 py-2 bg-[#F7F8F4] border-b border-[#E5E7EB]">
                <RoleBadge role={currentRole} />
              </div>

              <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                {navItems.map((item, idx) => (
                  <Link
                    key={idx}
                    to={item.path}
                    onClick={() => setMobileDrawerOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold ${
                      isActive(item.path)
                        ? 'bg-[#F4F8F4] text-[#245C36]'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && item.badge > 0 ? (
                      <span className="bg-rose-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                ))}
              </nav>

              <div className="p-4 border-t border-[#E5E7EB]">
                <Link
                  to="/"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="text-xs text-gray-600 hover:text-[#245C36] flex items-center gap-1.5 font-medium"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Return to Homepage</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Main Application Shell */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Bar */}
          <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] px-4 sm:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileDrawerOpen(true)}
                className="md:hidden p-1.5 text-gray-500 hover:text-gray-900 rounded-lg cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
                <span className="capitalize font-bold text-gray-900">{currentRole} Console</span>
                <span>/</span>
                <span>Production Agritech SaaS</span>
              </div>
            </div>

            {/* Right utilities: Language, Notifications & User menu */}
            <div className="flex items-center gap-3">
              <LanguageSwitcher variant="compact" />

              {/* Notifications Trigger */}
              <div className="relative">
                <button
                  onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                  className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition cursor-pointer relative"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotificationCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
                  )}
                </button>

                {/* Notifications Dropdown Panel */}
                {notifDropdownOpen && (
                  <div
                    className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-elevation border border-[#E5E7EB] p-3 z-50 animate-in fade-in"
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E5E7EB]">
                      <h4 className="text-xs font-bold text-gray-900">Notifications</h4>
                      <Link
                        to="/notifications"
                        onClick={() => setNotifDropdownOpen(false)}
                        className="text-[11px] text-[#245C36] font-semibold hover:underline"
                      >
                        View All
                      </Link>
                    </div>

                    <div className="max-h-64 overflow-y-auto space-y-2">
                      {notifications.slice(0, 4).map(n => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationAsRead(n.id);
                            if (n.linkRoute) navigate(n.linkRoute);
                            setNotifDropdownOpen(false);
                          }}
                          className={`p-2.5 rounded-xl text-xs cursor-pointer transition ${
                            !n.read ? 'bg-emerald-50/70 hover:bg-emerald-50' : 'hover:bg-gray-50'
                          }`}
                        >
                          <p className="font-bold text-gray-900">{n.title}</p>
                          <p className="text-gray-600 text-[11px] mt-0.5 line-clamp-2">{n.message}</p>
                          <span className="text-[10px] text-gray-400 mt-1 block">{n.timestamp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* User Profile Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2.5 pl-2 border-l border-[#E5E7EB] cursor-pointer"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-full object-cover border border-[#E5E7EB]"
                  />
                  <div className="hidden lg:block text-left">
                    <p className="text-xs font-bold text-gray-900 leading-none">{currentUser.name}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5 capitalize">{currentRole} Verified</p>
                  </div>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-elevation border border-[#E5E7EB] py-2 z-50 animate-in fade-in">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs font-bold text-gray-900">{currentUser.name}</p>
                      <p className="text-[10px] text-gray-400">{currentUser.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>Profile & Verification</span>
                    </Link>
                    <Link
                      to="/login"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Content View */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Persistent Multilingual Voice Assistant in authenticated view */}
      <VoiceAssistant />
    </div>
  );
};
