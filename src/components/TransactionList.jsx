import React from 'react';
import { Pencil, Trash2, Receipt } from 'lucide-react';
import { CATEGORY_META } from '../constants/finance';
import { formatCurrency, formatShortDate } from '../utils/formatters';

export default function TransactionList({
  transactions,
  currency,
  compact = false,
  onEdit,
  onDelete,
  emptyTitle = 'No transactions found',
  emptyDescription = 'Add an expense or adjust your filters to view spending activity.',
}) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="py-10 px-4 text-center flex flex-col items-center justify-center">
        <div className="w-11 h-11 rounded-2xl bg-[#FAF9F4] border border-[#E6E3D8] text-[#78977D] flex items-center justify-center mb-3">
          <Receipt className="w-5 h-5" />
        </div>
        <p className="text-sm font-semibold text-[#1E2B24]">{emptyTitle}</p>
        <p className="text-xs text-[#78977D] mt-1 max-w-xs">{emptyDescription}</p>
      </div>
    );
  }

  if (compact) {
    return (
      <div className="divide-y divide-[#F1EFE6]">
        {transactions.map((tx) => {
          const meta = CATEGORY_META[tx.category] || CATEGORY_META.Others;
          const Icon = meta.icon;
          return (
            <div
              key={tx.id}
              className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${meta.badgeBg} ${meta.badgeText}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#1E2B24] truncate">{tx.title}</p>
                  <div className="flex items-center gap-2 text-xs text-[#78977D] mt-0.5">
                    <span>{tx.category}</span>
                    <span>•</span>
                    <span>{formatShortDate(tx.date)}</span>
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="text-sm font-semibold text-[#1E2B24] tabular-nums">
                  -{formatCurrency(tx.amount, currency)}
                </p>
                <span
                  className={`inline-block mt-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
                    tx.classification === 'Need'
                      ? 'bg-[#EAF1EC] text-[#254C3A]'
                      : 'bg-[#FCF6E2] text-[#876719]'
                  }`}
                >
                  {tx.classification}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#ECE9DF] text-[11px] font-semibold uppercase tracking-wider text-[#78977D]">
              <th className="py-3 pl-4 pr-3">Expense</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3">Type</th>
              <th className="py-3 px-3">Payment</th>
              <th className="py-3 px-3">Date</th>
              <th className="py-3 px-3 text-right">Amount</th>
              <th className="py-3 pl-3 pr-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2EFE6] text-sm">
            {transactions.map((tx) => {
              const meta = CATEGORY_META[tx.category] || CATEGORY_META.Others;
              const Icon = meta.icon;
              return (
                <tr
                  key={tx.id}
                  className="hover:bg-[#FAF9F4]/80 transition-colors group"
                >
                  <td className="py-3.5 pl-4 pr-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${meta.badgeBg} ${meta.badgeText}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-[#1E2B24]">{tx.title}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${meta.badgeBg} ${meta.badgeText} ${meta.border}`}
                    >
                      {tx.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold ${
                        tx.classification === 'Need'
                          ? 'bg-[#EAF1EC] text-[#254C3A]'
                          : 'bg-[#FCF6E2] text-[#876719]'
                      }`}
                    >
                      {tx.classification}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-xs font-medium text-[#5A6E62]">
                    {tx.paymentType}
                  </td>
                  <td className="py-3.5 px-3 text-xs text-[#5A6E62] tabular-nums whitespace-nowrap">
                    {formatShortDate(tx.date)}
                  </td>
                  <td className="py-3.5 px-3 text-right font-semibold text-[#1E2B24] tabular-nums whitespace-nowrap">
                    {formatCurrency(tx.amount, currency)}
                  </td>
                  <td className="py-3.5 pl-3 pr-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit?.(tx)}
                        className="p-1.5 rounded-lg text-[#5A6E62] hover:text-[#254C3A] hover:bg-[#EAF1EC] transition-colors"
                        title="Edit expense"
                        aria-label={`Edit ${tx.title}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete?.(tx.id)}
                        className="p-1.5 rounded-lg text-[#5A6E62] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete expense"
                        aria-label={`Delete ${tx.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View */}
      <div className="md:hidden divide-y divide-[#F2EFE6]">
        {transactions.map((tx) => {
          const meta = CATEGORY_META[tx.category] || CATEGORY_META.Others;
          const Icon = meta.icon;
          return (
            <div key={tx.id} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${meta.badgeBg} ${meta.badgeText}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1E2B24] truncate">{tx.title}</p>
                    <p className="text-xs text-[#78977D]">
                      {formatShortDate(tx.date)} · {tx.paymentType}
                    </p>
                  </div>
                </div>
                <p className="text-sm font-bold text-[#1E2B24] tabular-nums shrink-0">
                  {formatCurrency(tx.amount, currency)}
                </p>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${meta.badgeBg} ${meta.badgeText} ${meta.border}`}
                  >
                    {tx.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                      tx.classification === 'Need'
                        ? 'bg-[#EAF1EC] text-[#254C3A]'
                        : 'bg-[#FCF6E2] text-[#876719]'
                    }`}
                  >
                    {tx.classification}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit?.(tx)}
                    className="p-1.5 rounded-lg text-[#5A6E62] hover:text-[#254C3A] hover:bg-[#EAF1EC]"
                    aria-label={`Edit ${tx.title}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete?.(tx.id)}
                    className="p-1.5 rounded-lg text-[#5A6E62] hover:text-rose-600 hover:bg-rose-50"
                    aria-label={`Delete ${tx.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
