import React from 'react';
import {
  Wallet,
  TrendingDown,
  PiggyBank,
  Plus,
  CheckSquare,
  ArrowRight,
  Sparkles,
  PieChart,
  Scale,
} from 'lucide-react';
import SummaryCard from './SummaryCard';
import TransactionList from './TransactionList';
import {
  formatCurrency,
  getCurrentMonthLabel,
  getRemainingDaysInMonth,
} from '../utils/formatters';

export default function Dashboard({
  settings,
  expenses,
  essentials,
  totalExpenses,
  remainingBalance,
  utilizationPercent,
  onAddExpense,
  onNavigate,
}) {
  const { userName, monthlyAllowance, currency } = settings;
  const monthLabel = getCurrentMonthLabel();
  const remainingDays = getRemainingDaysInMonth();

  const recentTransactions = [...expenses]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, 4);

  const pendingEssentials = essentials.filter((item) => !item.purchased);
  const clampedPercent = Math.min(100, Math.max(0, utilizationPercent));
  const isOverBudget = remainingBalance < 0;
  const isNearLimit = !isOverBudget && utilizationPercent >= 80;
  const dailySafeBudget =
    remainingBalance > 0 ? remainingBalance / remainingDays : 0;

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EAF1EC] text-[#254C3A] text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#78977D]" />
            <span>{monthLabel}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E2B24]">
            Welcome back, {userName.split(' ')[0] || 'Student'}
          </h1>
          <p className="text-sm text-[#5A6E62] mt-1">
            A calm snapshot of your monthly student budget.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddExpense}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold px-4 py-2.5 shadow-sm hover:shadow transition-all active:scale-[0.99] self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#E9D38A]" />
          Add Expense
        </button>
      </div>

      {/* 3 Core Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <SummaryCard
          title="Monthly Allowance"
          value={formatCurrency(monthlyAllowance, currency)}
          subtext={`Pace: ${formatCurrency(monthlyAllowance / 30, currency)}/day`}
          icon={Wallet}
          tone="forest"
        />

        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(totalExpenses, currency)}
          subtext={`${expenses.length} ${expenses.length === 1 ? 'transaction' : 'transactions'}`}
          icon={TrendingDown}
          tone="default"
          badge={`${Math.round(utilizationPercent)}% used`}
        />

        <SummaryCard
          title="Remaining Balance"
          value={formatCurrency(remainingBalance, currency)}
          subtext={
            isOverBudget
              ? `Over by ${formatCurrency(Math.abs(remainingBalance), currency)}`
              : `${formatCurrency(dailySafeBudget, currency)}/day for ${remainingDays}d left`
          }
          icon={PiggyBank}
          tone={isOverBudget ? 'danger' : isNearLimit ? 'butter' : 'default'}
        />
      </div>

      {/* Budget Utilisation Progress */}
      <div className="bg-white rounded-2xl border border-[#E6E3D8] p-6 shadow-card space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#1E2B24]">Budget Utilisation</h2>
            <p className="text-xs text-[#78977D] mt-0.5">
              {isOverBudget
                ? 'You have exceeded your monthly allowance.'
                : isNearLimit
                ? 'Getting close to your monthly limit—pace spending carefully.'
                : 'Your spending pace is comfortably on track.'}
            </p>
          </div>
          <span className="text-sm font-bold text-[#254C3A] tabular-nums">
            {Math.round(utilizationPercent)}% of{' '}
            {formatCurrency(monthlyAllowance, currency)}
          </span>
        </div>

        <div className="w-full h-3 bg-[#FAF9F4] border border-[#EAE6DA] rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isOverBudget
                ? 'bg-rose-500'
                : isNearLimit
                ? 'bg-[#D4A843]'
                : 'bg-[#254C3A]'
            }`}
            style={{ width: `${clampedPercent}%` }}
          />
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('analytics')}
          className="bg-white hover:bg-[#FAF9F4] rounded-2xl border border-[#E6E3D8] hover:border-[#78977D] p-5 text-left transition-all group shadow-card"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#EAF1EC] text-[#254C3A] flex items-center justify-center">
              <PieChart className="w-4 h-4" />
            </div>
            <ArrowRight className="w-4 h-4 text-[#78977D] group-hover:translate-x-0.5 transition-transform" />
          </div>
          <p className="text-sm font-bold text-[#1E2B24]">Spending Analytics</p>
          <p className="text-xs text-[#78977D] mt-0.5">
            Category chart &amp; Needs vs. Wants
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('essentials')}
          className="bg-white hover:bg-[#FAF9F4] rounded-2xl border border-[#E6E3D8] hover:border-[#78977D] p-5 text-left transition-all group shadow-card"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#FCF6E2] text-[#876719] flex items-center justify-center">
              <CheckSquare className="w-4 h-4" />
            </div>
            <ArrowRight className="w-4 h-4 text-[#78977D] group-hover:translate-x-0.5 transition-transform" />
          </div>
          <p className="text-sm font-bold text-[#1E2B24]">
            Essentials ({pendingEssentials.length} pending)
          </p>
          <p className="text-xs text-[#78977D] mt-0.5">
            Plan must-have academic &amp; hostel items
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('affordability')}
          className="bg-white hover:bg-[#FAF9F4] rounded-2xl border border-[#E6E3D8] hover:border-[#78977D] p-5 text-left transition-all group shadow-card"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#EAF1EC] text-[#254C3A] flex items-center justify-center">
              <Scale className="w-4 h-4" />
            </div>
            <ArrowRight className="w-4 h-4 text-[#78977D] group-hover:translate-x-0.5 transition-transform" />
          </div>
          <p className="text-sm font-bold text-[#1E2B24]">Can I Afford It?</p>
          <p className="text-xs text-[#78977D] mt-0.5">
            Check an item before you buy
          </p>
        </button>
      </div>

      {/* Recent Transactions Preview */}
      <div className="bg-white rounded-2xl border border-[#E6E3D8] p-6 shadow-card">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-semibold text-[#1E2B24]">Recent Transactions</h3>
            <p className="text-xs text-[#78977D] mt-0.5">Your latest recorded activity</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('expenses')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#254C3A] hover:text-[#1B382A] px-3 py-1.5 rounded-lg hover:bg-[#EAF1EC] transition-colors"
          >
            See all
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <TransactionList
          transactions={recentTransactions}
          currency={currency}
          compact
          emptyTitle="No transactions logged yet"
          emptyDescription="Click 'Add Expense' above to record your first purchase."
        />
      </div>
    </div>
  );
}
