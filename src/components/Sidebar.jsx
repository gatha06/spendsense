import React, { useState } from 'react';
import {
  LayoutDashboard,
  Receipt,
  PieChart,
  CheckSquare,
  Scale,
  Wallet,
  User,
  Leaf,
  Plus,
  Menu,
  X,
  LogOut,
} from 'lucide-react';

export const NAV_SECTIONS = [
  {
    title: 'Tracking',
    items: [
      { id: 'dashboard', label: 'Overview', shortLabel: 'Home', icon: LayoutDashboard },
      { id: 'expenses', label: 'Transactions', shortLabel: 'Expenses', icon: Receipt },
      { id: 'analytics', label: 'Analytics', shortLabel: 'Analytics', icon: PieChart },
    ],
  },
  {
    title: 'Planning',
    items: [
      { id: 'essentials', label: 'Essentials', shortLabel: 'Essentials', icon: CheckSquare },
      { id: 'affordability', label: 'Affordability', shortLabel: 'Afford?', icon: Scale },
    ],
  },
  {
    title: 'Account',
    items: [
      { id: 'budget', label: 'Budget & Reset', shortLabel: 'Budget', icon: Wallet },
      { id: 'profile', label: 'Profile', shortLabel: 'Profile', icon: User },
    ],
  },
];

const ALL_NAV_ITEMS = NAV_SECTIONS.flatMap((section) => section.items);

const MOBILE_BOTTOM_ITEMS = [
  ALL_NAV_ITEMS[0], // Overview
  ALL_NAV_ITEMS[1], // Transactions
  ALL_NAV_ITEMS[2], // Analytics
  ALL_NAV_ITEMS[3], // Essentials
  ALL_NAV_ITEMS[5], // Budget
];

function getInitials(name = '') {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'SS'
  );
}

export default function Sidebar({
  activeScreen,
  onNavigate,
  userName,
  academicInfo,
  utilizationPercent,
  onQuickAddExpense,
  onLogout,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (screenId) => {
    onNavigate(screenId);
    setMobileMenuOpen(false);
  };

  const activeItem =
    ALL_NAV_ITEMS.find((item) => item.id === activeScreen) || ALL_NAV_ITEMS[0];

  const renderNavSections = () => (
    <div className="space-y-6">
      {NAV_SECTIONS.map((section) => (
        <div key={section.title}>
          <p className="px-3.5 mb-2 text-[10px] font-bold uppercase tracking-widest text-[#8DA592]">
            {section.title}
          </p>
          <div className="space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-[#EAF1EC] text-[#254C3A] shadow-[inset_0_0_0_1px_rgba(37,76,58,0.12)]'
                      : 'text-[#54675B] hover:bg-[#FAF9F4] hover:text-[#254C3A]'
                  }`}
                >
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                      isActive ? 'text-[#254C3A]' : 'text-[#78977D]'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                  {isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#254C3A]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#E6E3D8] z-30">
        {/* Brand Header */}
        <div className="px-6 pt-6 pb-5 border-b border-[#F0EDE3]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#254C3A] flex items-center justify-center shadow-sm">
              <Leaf className="w-5 h-5 text-[#E9D38A]" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-[#254C3A] block leading-none">
                SpendSense
              </span>
              <span className="text-[11px] font-medium text-[#78977D] tracking-wide mt-1 block">
                Student Budget Planner
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onQuickAddExpense}
            className="mt-5 w-full flex items-center justify-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-medium py-2.5 px-4 transition-all duration-150 shadow-sm hover:shadow active:scale-[0.99]"
          >
            <Plus className="w-4 h-4 text-[#E9D38A]" />
            Log New Expense
          </button>
        </div>

        {/* Grouped Navigation Links */}
        <nav className="flex-1 px-3 py-5 overflow-y-auto" aria-label="Primary Navigation">
          {renderNavSections()}
        </nav>

        {/* Budget Health & Profile */}
        <div className="p-4 border-t border-[#F0EDE3] space-y-3">
          <div className="rounded-xl bg-[#FAF9F4] border border-[#EAE6DA] p-3">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-[#4D6155]">Budget Used</span>
              <span
                className={`font-semibold tabular-nums ${
                  utilizationPercent > 100
                    ? 'text-rose-600'
                    : utilizationPercent >= 80
                    ? 'text-amber-700'
                    : 'text-[#254C3A]'
                }`}
              >
                {Math.round(utilizationPercent)}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#E6E3D8] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  utilizationPercent > 100
                    ? 'bg-rose-500'
                    : utilizationPercent >= 80
                    ? 'bg-[#D4A843]'
                    : 'bg-[#254C3A]'
                }`}
                style={{ width: `${Math.min(100, Math.max(0, utilizationPercent))}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelect('profile')}
              className="flex-1 min-w-0 flex items-center gap-3 p-2 rounded-xl hover:bg-[#FAF9F4] transition-colors text-left group"
            >
              <div className="w-9 h-9 rounded-full bg-[#E9D38A] text-[#254C3A] font-semibold text-xs flex items-center justify-center shrink-0 ring-2 ring-[#FAF9F4]">
                {getInitials(userName)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#1E2B24] truncate group-hover:text-[#254C3A]">
                  {userName}
                </p>
                <p className="text-xs text-[#78977D] truncate">{academicInfo}</p>
              </div>
            </button>
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="p-2 rounded-xl text-[#78977D] hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                title="Log out"
                aria-label="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile & Tablet Top Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-[#FAF9F4]/95 backdrop-blur-md border-b border-[#E6E3D8] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white border border-[#E6E3D8] text-[#254C3A] hover:bg-[#EAF1EC] transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-lg bg-[#254C3A] flex items-center justify-center">
            <Leaf className="w-4 h-4 text-[#E9D38A]" />
          </div>
          <div>
            <span className="text-sm font-bold text-[#254C3A] block leading-tight">
              SpendSense
            </span>
            <span className="text-[11px] text-[#78977D] block leading-tight">
              {activeItem.label}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onQuickAddExpense}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-xs font-medium px-3 py-2 shadow-sm transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-[#E9D38A]" />
            <span>Add</span>
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#1E2B24]/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[80vw] bg-white h-full shadow-2xl flex flex-col p-5 z-10">
            <div className="flex items-center justify-between pb-4 border-b border-[#F0EDE3]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#254C3A] flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-[#E9D38A]" />
                </div>
                <span className="text-base font-bold text-[#254C3A]">SpendSense</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-[#54675B] hover:bg-[#FAF9F4]"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 py-4 overflow-y-auto">{renderNavSections()}</nav>

            <div className="pt-3 border-t border-[#F0EDE3] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleSelect('profile')}
                className="flex items-center gap-3 min-w-0 text-left"
              >
                <div className="w-9 h-9 rounded-full bg-[#E9D38A] text-[#254C3A] font-semibold text-xs flex items-center justify-center shrink-0">
                  {getInitials(userName)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1E2B24] truncate">{userName}</p>
                  <p className="text-xs text-[#78977D] truncate">{academicInfo}</p>
                </div>
              </button>
              {onLogout && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="p-2 rounded-xl text-[#78977D] hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                  title="Log out"
                  aria-label="Log out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E6E3D8] px-1 py-1.5 grid grid-cols-5"
        aria-label="Mobile Bottom Navigation"
      >
        {MOBILE_BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${
                isActive ? 'text-[#254C3A] bg-[#EAF1EC]/70' : 'text-[#78977D]'
              }`}
            >
              <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'stroke-[2.25]' : ''}`} />
              <span className="text-[10px] font-medium leading-tight truncate max-w-full px-1">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
