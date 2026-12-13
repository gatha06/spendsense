import React, { useMemo } from 'react';
import { ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import SpendingChart from './SpendingChart';
import SummaryCard from './SummaryCard';
import { formatCurrency } from '../utils/formatters';

export default function SpendingAnalytics({
  expenses,
  totalExpenses,
  categoryBreakdown,
  currency,
  onNavigate,
}) {
  const { needsTotal, wantsTotal, needsPercent, wantsPercent } = useMemo(() => {
    const needs = expenses
      .filter((e) => e.classification === 'Need')
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const wants = expenses
      .filter((e) => e.classification === 'Want')
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);

    return {
      needsTotal: needs,
      wantsTotal: wants,
      needsPercent: totalExpenses > 0 ? Math.round((needs / totalExpenses) * 100) : 0,
      wantsPercent: totalExpenses > 0 ? Math.round((wants / totalExpenses) * 100) : 0,
    };
  }, [expenses, totalExpenses]);

  const topCategory = useMemo(
    () => categoryBreakdown.find((item) => item.amount > 0) || null,
    [categoryBreakdown]
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E2B24]">
            Spending Analytics
          </h1>
          <p className="text-sm text-[#5A6E62] mt-1">
            See where your money goes across categories and Needs vs. Wants.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('expenses')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#254C3A] hover:bg-[#EAF1EC] px-3.5 py-2 rounded-xl transition-colors self-start sm:self-auto"
        >
          View Transactions
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Needs vs Wants Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <SummaryCard
          title="Essential Needs"
          value={formatCurrency(needsTotal, currency)}
          subtext={`${needsPercent}% of total spending`}
          icon={ShieldCheck}
          tone="forest"
        />
        <SummaryCard
          title="Lifestyle Wants"
          value={formatCurrency(wantsTotal, currency)}
          subtext={`${wantsPercent}% of total spending`}
          icon={Sparkles}
          tone="butter"
        />
        <SummaryCard
          title="Top Category"
          value={topCategory ? topCategory.category : '—'}
          subtext={
            topCategory
              ? `${formatCurrency(topCategory.amount, currency)} spent`
              : 'No expenses recorded yet'
          }
          tone="default"
        />
      </div>

      {/* Category Breakdown Chart */}
      <SpendingChart
        categoryBreakdown={categoryBreakdown}
        totalExpenses={totalExpenses}
        currency={currency}
      />
    </div>
  );
}
