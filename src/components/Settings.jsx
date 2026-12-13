import React, { useState, useEffect } from 'react';
import {
  Save,
  RotateCcw,
  Sparkles,
  User,
  Wallet,
  AlertTriangle,
  Check,
  LogOut,
} from 'lucide-react';
import { CURRENCIES } from '../constants/finance';
import { formatCurrency } from '../utils/formatters';

export default function Settings({
  settings,
  userEmail,
  totalExpenses,
  remainingBalance,
  expenseCount,
  onSaveSettings,
  onResetMonthlyExpenses,
  onRestoreSampleData,
  onLogout,
}) {
  const [formState, setFormState] = useState({
    userName: settings.userName,
    academicInfo: settings.academicInfo,
    monthlyAllowance: String(settings.monthlyAllowance),
    currency: settings.currency,
    safetyBufferPercent: String(settings.safetyBufferPercent ?? 15),
  });

  const [error, setError] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null); // 'reset' | 'sample' | null

  useEffect(() => {
    setFormState({
      userName: settings.userName,
      academicInfo: settings.academicInfo,
      monthlyAllowance: String(settings.monthlyAllowance),
      currency: settings.currency,
      safetyBufferPercent: String(settings.safetyBufferPercent ?? 15),
    });
  }, [settings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const allowance = parseFloat(formState.monthlyAllowance);
    const buffer = parseFloat(formState.safetyBufferPercent);

    if (!formState.userName.trim()) {
      setError('Please enter your display name.');
      return;
    }
    if (Number.isNaN(allowance) || allowance <= 0) {
      setError('Monthly allowance must be greater than 0.');
      return;
    }
    if (Number.isNaN(buffer) || buffer < 0 || buffer > 50) {
      setError('Safety buffer must be between 0% and 50%.');
      return;
    }

    setError('');
    onSaveSettings({
      userName: formState.userName.trim(),
      academicInfo: formState.academicInfo.trim() || 'Student',
      monthlyAllowance: Math.round(allowance * 100) / 100,
      currency: formState.currency,
      safetyBufferPercent: Math.round(buffer),
    });

    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E2B24]">
          Settings &amp; Budget Management
        </h1>
        <p className="text-sm text-[#5A6E62] mt-1">
          Configure your monthly allowance, profile details, currency, and stored data.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Profile & Budget Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E3D8] p-5 sm:p-6 shadow-card space-y-6"
        >
          {/* Profile Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[#F0EDE3]">
              <User className="w-4 h-4 text-[#254C3A]" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#254C3A]">
                Student Profile
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="set-name"
                  className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="set-name"
                  type="text"
                  value={formState.userName}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, userName: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="set-academic"
                  className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
                >
                  Major / Year
                </label>
                <input
                  id="set-academic"
                  type="text"
                  placeholder="e.g., Economics · Junior"
                  value={formState.academicInfo}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, academicInfo: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                />
              </div>
            </div>
          </div>

          {/* Budget Preferences */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[#F0EDE3]">
              <Wallet className="w-4 h-4 text-[#254C3A]" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#254C3A]">
                Budget &amp; Preferences
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="set-allowance"
                  className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
                >
                  Monthly Allowance
                </label>
                <input
                  id="set-allowance"
                  type="number"
                  step="1"
                  min="1"
                  value={formState.monthlyAllowance}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      monthlyAllowance: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm tabular-nums text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="set-currency"
                  className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
                >
                  Currency
                </label>
                <select
                  id="set-currency"
                  value={formState.currency}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, currency: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#DFDDD2] bg-white px-3.5 py-2.5 text-sm text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                >
                  {Object.values(CURRENCIES).map((curr) => (
                    <option key={curr.code} value={curr.code}>
                      {curr.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="set-buffer"
                  className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
                >
                  Safety Buffer (%)
                </label>
                <input
                  id="set-buffer"
                  type="number"
                  min="0"
                  max="50"
                  value={formState.safetyBufferPercent}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      safetyBufferPercent: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm tabular-nums text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                />
              </div>
            </div>

            <p className="text-xs text-[#78977D]">
              Your safety buffer helps the Affordability Checker warn you before leaving
              your monthly balance too thin.
            </p>
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-600 bg-rose-50 px-3 py-2 rounded-xl">
              {error}
            </p>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EDE3]">
            {savedBanner ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#254C3A]">
                <Check className="w-4 h-4" />
                Settings saved to browser storage
              </span>
            ) : (
              <span className="text-xs text-[#78977D]">
                Stored automatically in localStorage
              </span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold px-5 py-2.5 shadow-sm transition-all"
            >
              <Save className="w-4 h-4 text-[#E9D38A]" />
              Save Preferences
            </button>
          </div>
        </form>

        {/* Right: Current Budget Summary & Data Controls */}
        <div className="lg:col-span-5 space-y-5">
          {/* Current Budget Snapshot */}
          <div className="bg-[#254C3A] text-white rounded-2xl p-6 shadow-card space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#E9D38A]">
              Current Budget Snapshot
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-white/10">
                <span className="text-[#CFE0D5]">Monthly Allowance</span>
                <span className="font-bold tabular-nums">
                  {formatCurrency(settings.monthlyAllowance, settings.currency)}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/10">
                <span className="text-[#CFE0D5]">Recorded Expenses ({expenseCount})</span>
                <span className="font-bold tabular-nums">
                  {formatCurrency(totalExpenses, settings.currency)}
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[#CFE0D5]">Remaining Balance</span>
                <span
                  className={`font-bold tabular-nums ${
                    remainingBalance < 0 ? 'text-rose-300' : 'text-[#E9D38A]'
                  }`}
                >
                  {formatCurrency(remainingBalance, settings.currency)}
                </span>
              </div>
            </div>
          </div>

          {/* Data Reset Controls */}
          <div className="bg-white rounded-2xl border border-[#E6E3D8] p-5 sm:p-6 shadow-card space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#D4A843]" />
              <h2 className="text-sm font-bold text-[#1E2B24]">Monthly Data Actions</h2>
            </div>

            <p className="text-xs text-[#5A6E62] leading-relaxed">
              Starting a fresh month? Clear all recorded expenses while keeping your
              allowance, profile, and essentials list intact—or restore the sample dataset.
            </p>

            {confirmAction ? (
              <div className="rounded-xl bg-[#FAF9F4] border border-[#E6E3D8] p-4 space-y-3">
                <p className="text-xs font-semibold text-[#1E2B24]">
                  {confirmAction === 'reset'
                    ? 'Clear all monthly expenses? This cannot be undone.'
                    : 'Replace current expenses and essentials with default sample data?'}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (confirmAction === 'reset') {
                        onResetMonthlyExpenses();
                      } else {
                        onRestoreSampleData();
                      }
                      setConfirmAction(null);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold text-white ${
                      confirmAction === 'reset'
                        ? 'bg-rose-600 hover:bg-rose-700'
                        : 'bg-[#254C3A] hover:bg-[#1B382A]'
                    }`}
                  >
                    Yes, Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAction(null)}
                    className="px-3.5 py-2 rounded-xl border border-[#DFDDD2] bg-white text-xs font-medium text-[#5A6E62] hover:bg-[#FAF9F4]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmAction('reset')}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/70 hover:bg-rose-100/70 text-rose-700 text-xs font-semibold px-3.5 py-2.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Monthly Expenses
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmAction('sample')}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFDDD2] bg-[#FAF9F4] hover:bg-[#EAF1EC] text-[#254C3A] text-xs font-semibold px-3.5 py-2.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Restore Sample Data
                </button>
              </div>
            )}
          </div>

          {onLogout && (
            <div className="bg-white rounded-2xl border border-[#E6E3D8] p-5 sm:p-6 shadow-card flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#78977D]">Signed in as</p>
                <p className="text-sm font-semibold text-[#1E2B24] truncate">
                  {userEmail || settings.userName}
                </p>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-[#DFDDD2] bg-[#FAF9F4] hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-[#254C3A] text-xs font-semibold px-4 py-2.5 transition-colors shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
