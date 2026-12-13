import React, { useState, useEffect } from 'react';
import {
  Save,
  RotateCcw,
  Sparkles,
  Wallet,
  AlertTriangle,
  Check,
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export default function BudgetSettings({
  settings,
  totalExpenses,
  remainingBalance,
  expenseCount,
  onSaveSettings,
  onResetMonthlyExpenses,
  onRestoreSampleData,
}) {
  const [monthlyAllowance, setMonthlyAllowance] = useState(
    String(settings.monthlyAllowance)
  );
  const [safetyBufferPercent, setSafetyBufferPercent] = useState(
    String(settings.safetyBufferPercent ?? 15)
  );
  const [error, setError] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);

  useEffect(() => {
    setMonthlyAllowance(String(settings.monthlyAllowance));
    setSafetyBufferPercent(String(settings.safetyBufferPercent ?? 15));
  }, [settings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const allowance = parseFloat(monthlyAllowance);
    const buffer = parseFloat(safetyBufferPercent);

    if (Number.isNaN(allowance) || allowance <= 0) {
      setError('Monthly allowance must be greater than ₹0.');
      return;
    }
    if (Number.isNaN(buffer) || buffer < 0 || buffer > 50) {
      setError('Safety buffer must be between 0% and 50%.');
      return;
    }

    setError('');
    onSaveSettings({
      ...settings,
      monthlyAllowance: Math.round(allowance),
      currency: 'INR',
      safetyBufferPercent: Math.round(buffer),
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E2B24]">
          Budget &amp; Allowance
        </h1>
        <p className="text-sm text-[#5A6E62] mt-1">
          Set your monthly ₹ allowance, safety buffer, or reset monthly expenses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Allowance Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E3D8] p-6 shadow-card space-y-6"
        >
          <div className="flex items-center gap-2 pb-3 border-b border-[#F0EDE3]">
            <Wallet className="w-4 h-4 text-[#254C3A]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#254C3A]">
              Monthly Budget Rules
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="budget-allowance"
                className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
              >
                Monthly Allowance (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#78977D]">
                  ₹
                </span>
                <input
                  id="budget-allowance"
                  type="number"
                  min="1"
                  step="100"
                  value={monthlyAllowance}
                  onChange={(e) => setMonthlyAllowance(e.target.value)}
                  className="w-full rounded-xl border border-[#DFDDD2] pl-8 pr-3.5 py-2.5 text-sm tabular-nums text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="budget-buffer"
                className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
              >
                Safety Buffer (%)
              </label>
              <input
                id="budget-buffer"
                type="number"
                min="0"
                max="50"
                value={safetyBufferPercent}
                onChange={(e) => setSafetyBufferPercent(e.target.value)}
                className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm tabular-nums text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
              />
            </div>
          </div>

          <p className="text-xs text-[#78977D] leading-relaxed">
            Your safety buffer helps the Affordability Checker flag purchases that would
            leave too little cushion for the rest of the month.
          </p>

          {error && (
            <p className="text-xs font-medium text-rose-600 bg-rose-50 px-3 py-2 rounded-xl">
              {error}
            </p>
          )}

          <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EDE3]">
            {savedBanner ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#254C3A]">
                <Check className="w-4 h-4" />
                Budget updated
              </span>
            ) : (
              <span className="text-xs text-[#78977D]">Currency: Indian Rupees (₹)</span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold px-5 py-2.5 shadow-sm transition-all"
            >
              <Save className="w-4 h-4 text-[#E9D38A]" />
              Save Budget
            </button>
          </div>
        </form>

        {/* Right: Snapshot & Reset */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#254C3A] text-white rounded-2xl p-6 shadow-card space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#E9D38A]">
              Current Month Snapshot
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-white/10">
                <span className="text-[#CFE0D5]">Monthly Allowance</span>
                <span className="font-bold tabular-nums">
                  {formatCurrency(settings.monthlyAllowance, settings.currency)}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/10">
                <span className="text-[#CFE0D5]">Spent ({expenseCount} items)</span>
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

          <div className="bg-white rounded-2xl border border-[#E6E3D8] p-6 shadow-card space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#D4A843]" />
              <h2 className="text-sm font-bold text-[#1E2B24]">Monthly Reset</h2>
            </div>

            <p className="text-xs text-[#5A6E62] leading-relaxed">
              Clear this month&apos;s recorded expenses to start fresh, or restore the
              sample ₹ dataset.
            </p>

            {confirmAction ? (
              <div className="rounded-xl bg-[#FAF9F4] border border-[#E6E3D8] p-4 space-y-3">
                <p className="text-xs font-semibold text-[#1E2B24]">
                  {confirmAction === 'reset'
                    ? 'Clear all monthly expenses? This cannot be undone.'
                    : 'Replace current expenses and essentials with sample ₹ data?'}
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
                  Reset Expenses
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmAction('sample')}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFDDD2] bg-[#FAF9F4] hover:bg-[#EAF1EC] text-[#254C3A] text-xs font-semibold px-3.5 py-2.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Restore Sample
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
