import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { CATEGORY_META } from '../constants/finance';
import { formatCurrency } from '../utils/formatters';

function CustomTooltip({ active, payload, currency }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl bg-[#254C3A] text-white px-3.5 py-2.5 shadow-lg text-xs border border-white/10">
      <p className="font-semibold text-[#E9D38A]">{item.name}</p>
      <p className="mt-0.5 font-medium tabular-nums">
        {formatCurrency(item.value, currency)} ({item.percent}%)
      </p>
    </div>
  );
}

export default function SpendingChart({ categoryBreakdown, totalExpenses, currency }) {
  const activeData = categoryBreakdown
    .filter((item) => item.amount > 0)
    .map((item) => ({
      name: item.category,
      value: Number(item.amount.toFixed(2)),
      percent: totalExpenses > 0 ? Math.round((item.amount / totalExpenses) * 100) : 0,
      color: CATEGORY_META[item.category]?.color || '#78977D',
    }));

  if (activeData.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E6E3D8] p-6 shadow-card flex flex-col items-center justify-center text-center min-h-[320px]">
        <div className="w-12 h-12 rounded-2xl bg-[#EAF1EC] text-[#254C3A] flex items-center justify-center mb-3">
          <PieChartIcon className="w-6 h-6" />
        </div>
        <h3 className="text-base font-semibold text-[#1E2B24]">No spending data yet</h3>
        <p className="text-sm text-[#78977D] max-w-xs mt-1">
          Log your first expense to see how your monthly allowance breaks down across categories.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#E6E3D8] p-5 sm:p-6 shadow-card">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold text-[#1E2B24]">Spending Breakdown</h3>
          <p className="text-xs text-[#78977D] mt-0.5">Distribution across active categories</p>
        </div>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#FAF9F4] border border-[#E6E3D8] text-[#254C3A] tabular-nums">
          {activeData.length} {activeData.length === 1 ? 'category' : 'categories'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Donut Chart */}
        <div className="md:col-span-5 h-56 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={activeData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={56}
                outerRadius={84}
                paddingAngle={3}
                stroke="none"
              >
                {activeData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip currency={currency} />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Total Label */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[11px] font-medium text-[#78977D] uppercase tracking-wider">
              Total
            </span>
            <span className="text-base font-bold text-[#254C3A] tabular-nums mt-0.5">
              {formatCurrency(totalExpenses, currency)}
            </span>
          </div>
        </div>

        {/* Category Progress Legend */}
        <div className="md:col-span-7 space-y-3">
          {activeData.map((item) => {
            const meta = CATEGORY_META[item.name] || CATEGORY_META.Others;
            const Icon = meta.icon;
            return (
              <div key={item.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${item.color}18`, color: item.color }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-medium text-[#1E2B24] truncate">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 tabular-nums">
                    <span className="font-semibold text-[#1E2B24]">
                      {formatCurrency(item.value, currency)}
                    </span>
                    <span className="text-xs text-[#78977D] w-9 text-right">
                      {item.percent}%
                    </span>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-[#FAF9F4] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${item.percent}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
