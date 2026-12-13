import React from 'react';
import {
  Wallet,
  TrendingDown,
  PiggyBank,
  Plus,
  CheckSquare,
  ArrowRight,
  Sparkles,
  Scale,
} from 'lucide-react';
import SummaryCard from './SummaryCard';
import SpendingChart from './SpendingChart';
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
  categoryBreakdown,
  onAddExpense,
  onNavigate,
}) {
  const { userName, monthlyAllowance, currency } = settings;
  const monthLabel = getCurrentMonthLabel();
  const remainingDays = getRemainingDaysInMonth();

  const recentTransactions = [...expenses]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, 5);

  const needsTotal = expenses
    .filter((e) => e.classification === 'Need')
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const wantsTotal = expenses
    .filter((e) => e.classification === 'Want')
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const pendingEssentials = essentials.filter((item) => !item.purchased);
  const pendingEssentialsCost = pendingEssentials.reduce(
    (sum, item) => sum + Number(item.estimatedPrice || 0),
    0
  );

  const clampedPercent = Math.min(100, Math.max(0, utilizationPercent));
  const isOverBudget = remainingBalance < 0;
  const isNearLimit = !isOverBudget && utilizationPercent >= 80;
  const dailySafeBudget =
    remainingBalance > 0 ? remainingBalance / remainingDays : 0;

  return (
    <div className="space-y-6">
      {/* Welcome Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EAF1EC] text-[#254C3A] text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#78977D]" />
            <span>{monthLabel}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E2B24]">
            Welcome back, {userName.split(' ')[0] || 'Student'}
          </h1>
          <p className="text-sm text-[#5A6E62] mt-1">
            Here is your student budget pulse for {monthLabel}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onAddExpense}
            className="inline-flex items-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold px-4 py-2.5 shadow-sm hover:shadow transition-all active:scale-[0.99]"
          >
            <Plus className="w-4 h-4 text-[#E9D38A]" />
            Add Expense
          </button>

          <button
            type="button"
            onClick={() => onNavigate('essentials')}
            className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-[#FAF9F4] text-[#254C3A] border border-[#DFDDD2] text-sm font-semibold px-4 py-2.5 shadow-xs transition-all"
          >
            <CheckSquare className="w-4 h-4 text-[#78977D]" />
            Manage Essentials
            {pendingEssentials.length > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 text-[11px] rounded-full bg-[#FCF6E2] text-[#876719] font-semibold">
                {pendingEssentials.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('affordability')}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#FCF6E2] hover:bg-[#E9D38A]/70 text-[#254C3A] border border-[#E9D38A] text-sm font-semibold px-3.5 py-2.5 transition-all"
          >
            <Scale className="w-4 h-4" />
            Affordability Check
          </button>
        </div>
      </div>

      {/* Top 3 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          title="Monthly Allowance"
          value={formatCurrency(monthlyAllowance, currency)}
          subtext={`Daily pace: ${formatCurrency(monthlyAllowance / 30, currency)}/day`}
          icon={Wallet}
          tone="forest"
        />

        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(totalExpenses, currency)}
          subtext={`${expenses.length} ${expenses.length === 1 ? 'transaction' : 'transactions'} this month`}
          icon={TrendingDown}
          tone="default"
          badge={`${Math.round(utilizationPercent)}% used`}
        />

        <SummaryCard
          title="Remaining Balance"
          value={formatCurrency(remainingBalance, currency)}
          subtext={
            isOverBudget
              ? `Over allowance by ${formatCurrency(Math.abs(remainingBalance), currency)}`
              : `${formatCurrency(dailySafeBudget, currency)}/day for ${remainingDays}d left`
          }
          icon={PiggyBank}
          tone={isOverBudget ? 'danger' : isNearLimit ? 'butter' : 'default'}
        />
      </div>

      {/* Budget Utilisation Progress Bar */}
      <div className="bg-white rounded-2xl border border-[#E6E3D8] p-5 sm:p-6 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-base font-semibold text-[#1E2B24]">Budget Utilisation</h2>
            <p className="text-xs text-[#78977D] mt-0.5">
              {isOverBudget
                ? 'You have exceeded your monthly allowance. Review non-essential wants.'
                : isNearLimit
                ? 'Approaching your monthly budget limit — pace spending carefully.'
                : 'Your spending pace is on track for the month.'}
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs tabular-nums">
            <span className="px-2.5 py-1 rounded-lg bg-[#EAF1EC] text-[#254C3A] font-semibold">
              Needs: {formatCurrency(needsTotal, currency)}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#FCF6E2] text-[#876719] font-semibold">
              Wants: {formatCurrency(wantsTotal, currency)}
            </span>
          </div>
        </div>

        <div className="w-full h-3.5 bg-[#FAF9F4] border border-[#EAE6DA] rounded-full overflow-hidden">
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

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6E62] tabular-nums">
          <span>
            <strong className="text-[#1E2B24]">{Math.round(utilizationPercent)}%</strong> of{' '}
            {formatCurrency(monthlyAllowance, currency)} spent
          </span>
          {pendingEssentials.length > 0 && (
            <span>
              Planned essentials remaining:{' '}
              <strong className="text-[#254C3A]">
                {formatCurrency(pendingEssentialsCost, currency)}
              </strong>{' '}
              ({pendingEssentials.length} items)
            </span>
          )}
        </div>
      </div>

      {/* Spending Breakdown Chart + Recent Transactions */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7">
          <SpendingChart
            categoryBreakdown={categoryBreakdown}
            totalExpenses={totalExpenses}
            currency={currency}
          />
        </div>

        <div className="xl:col-span-5 bg-white rounded-2xl border border-[#E6E3D8] p-5 sm:p-6 shadow-card flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-semibold text-[#1E2B24]">Recent Transactions</h3>
              <p className="text-xs text-[#78977D] mt-0.5">Latest 5 recorded expenses</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('expenses')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#254C3A] hover:text-[#1B382A] px-2.5 py-1.5 rounded-lg hover:bg-[#EAF1EC] transition-colors"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1">
            <TransactionList
              transactions={recentTransactions}
              currency={currency}
              compact
              emptyTitle="No transactions logged yet"
              emptyDescription="Click 'Add Expense' above to record your first purchase."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
