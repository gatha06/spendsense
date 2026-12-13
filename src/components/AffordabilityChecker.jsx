import React, { useState, useMemo } from 'react';
import {
  Scale,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { CURRENCIES } from '../constants/finance';
import { formatCurrency, getRemainingDaysInMonth } from '../utils/formatters';

export default function AffordabilityChecker({
  settings,
  totalExpenses,
  remainingBalance,
  essentials,
}) {
  const { monthlyAllowance, currency, safetyBufferPercent = 15 } = settings;
  const currencySymbol = CURRENCIES[currency]?.symbol || '₹';
  const remainingDays = getRemainingDaysInMonth();

  const [itemName, setItemName] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [error, setError] = useState('');
  const [checkedItem, setCheckedItem] = useState(null);

  const pendingEssentials = useMemo(
    () => essentials.filter((item) => !item.purchased),
    [essentials]
  );

  const pendingEssentialsCost = useMemo(
    () =>
      pendingEssentials.reduce(
        (sum, item) => sum + Number(item.estimatedPrice || 0),
        0
      ),
    [pendingEssentials]
  );

  const evaluateItem = (name, priceValue) => {
    const cleanName = name.trim() || 'This item';
    const price = parseFloat(priceValue);
    if (!priceValue || Number.isNaN(price) || price <= 0) {
      setError('Please enter a valid price greater than 0.');
      return;
    }
    setError('');
    setCheckedItem({ name: cleanName, price });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    evaluateItem(itemName, itemPrice);
  };

  const handleQuickPick = (essential) => {
    setItemName(essential.name);
    setItemPrice(String(essential.estimatedPrice));
    evaluateItem(essential.name, essential.estimatedPrice);
  };

  const analysis = useMemo(() => {
    if (!checkedItem) return null;

    const { name, price } = checkedItem;
    const balanceAfter = remainingBalance - price;
    const shareOfRemaining =
      remainingBalance > 0 ? Math.round((price / remainingBalance) * 100) : 100;
    const safetyFloor = (monthlyAllowance * safetyBufferPercent) / 100;
    const newTotalSpent = totalExpenses + price;
    const newUtilization =
      monthlyAllowance > 0 ? Math.round((newTotalSpent / monthlyAllowance) * 100) : 100;
    const dailyAllowanceAfter = balanceAfter > 0 ? balanceAfter / remainingDays : 0;

    let verdict = 'Affordable';
    let explanation = '';

    if (remainingBalance <= 0 || balanceAfter < 0) {
      verdict = 'Over Budget';
      const shortfall = Math.abs(balanceAfter);
      explanation =
        remainingBalance <= 0
          ? `Your remaining budget is already depleted (${formatCurrency(
              remainingBalance,
              currency
            )}). Buying ${name} for ${formatCurrency(
              price,
              currency
            )} pushes you ${formatCurrency(shortfall, currency)} over your monthly allowance.`
          : `${name} costs ${formatCurrency(
              price,
              currency
            )}, which exceeds your remaining balance of ${formatCurrency(
              remainingBalance,
              currency
            )} by ${formatCurrency(shortfall, currency)}. Consider waiting until next month's allowance.`;
    } else if (balanceAfter < safetyFloor || shareOfRemaining >= 50) {
      verdict = 'Consider Carefully';
      explanation = `${name} fits within your remaining balance, but it uses ${shareOfRemaining}% of what you have left and leaves ${formatCurrency(
        balanceAfter,
        currency
      )} (${formatCurrency(
        dailyAllowanceAfter,
        currency
      )}/day) for the remaining ${remainingDays} days of the month—below your ${safetyBufferPercent}% safety buffer of ${formatCurrency(
        safetyFloor,
        currency
      )}.`;
    } else {
      verdict = 'Affordable';
      explanation = `${name} fits comfortably in your budget! It uses ${shareOfRemaining}% of your remaining balance and still leaves ${formatCurrency(
        balanceAfter,
        currency
      )} (${formatCurrency(
        dailyAllowanceAfter,
        currency
      )}/day) for the remaining ${remainingDays} days of the month.`;
    }

    const coversPendingNote =
      verdict !== 'Over Budget' &&
      pendingEssentialsCost > 0 &&
      balanceAfter < pendingEssentialsCost;

    return {
      name,
      price,
      balanceAfter,
      shareOfRemaining,
      newUtilization,
      verdict,
      explanation,
      coversPendingNote,
    };
  }, [
    checkedItem,
    remainingBalance,
    monthlyAllowance,
    safetyBufferPercent,
    totalExpenses,
    remainingDays,
    currency,
    pendingEssentialsCost,
  ]);

  const verdictStyles = {
    Affordable: {
      container: 'bg-[#EAF1EC] border-[#254C3A]/30',
      badge: 'bg-[#254C3A] text-white',
      titleColor: 'text-[#254C3A]',
      icon: CheckCircle2,
    },
    'Consider Carefully': {
      container: 'bg-[#FCF6E2] border-[#D4A843]/50',
      badge: 'bg-[#D4A843] text-[#1E2B24]',
      titleColor: 'text-[#7A5B11]',
      icon: AlertTriangle,
    },
    'Over Budget': {
      container: 'bg-rose-50 border-rose-200',
      badge: 'bg-rose-600 text-white',
      titleColor: 'text-rose-700',
      icon: XCircle,
    },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E2B24]">
          Affordability Checker
        </h1>
        <p className="text-sm text-[#5A6E62] mt-1">
          Test a potential purchase against your remaining monthly allowance before buying.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Input Form & Current Budget Context */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-[#E6E3D8] p-5 sm:p-6 shadow-card">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#F0EDE3]">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#78977D]">
                  Available Right Now
                </p>
                <p
                  className={`text-2xl font-bold tabular-nums mt-1 ${
                    remainingBalance < 0 ? 'text-rose-600' : 'text-[#254C3A]'
                  }`}
                >
                  {formatCurrency(remainingBalance, currency)}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#EAF1EC] text-[#254C3A] flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="afford-name"
                  className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
                >
                  What are you thinking of buying?
                </label>
                <input
                  id="afford-name"
                  type="text"
                  placeholder="e.g., Noise-Canceling Headphones, Weekend Trip"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm text-[#1E2B24] placeholder:text-[#9CB0A1] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="afford-price"
                  className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
                >
                  Item Price ({currencySymbol})
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#78977D]">
                    {currencySymbol}
                  </span>
                  <input
                    id="afford-price"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={itemPrice}
                    onChange={(e) => {
                      setItemPrice(e.target.value);
                      if (error) setError('');
                    }}
                    className={`w-full rounded-xl border pl-8 pr-3.5 py-2.5 text-sm tabular-nums text-[#1E2B24] placeholder:text-[#9CB0A1] focus:outline-none focus:ring-2 ${
                      error
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-[#DFDDD2] focus:border-[#254C3A] focus:ring-[#254C3A]/15'
                    }`}
                  />
                </div>
                {error && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold py-2.5 px-4 shadow-sm transition-all active:scale-[0.99]"
              >
                Check Affordability
                <ArrowRight className="w-4 h-4 text-[#E9D38A]" />
              </button>
            </form>
          </div>

          {/* Quick-Test Pending Essentials */}
          {pendingEssentials.length > 0 && (
            <div className="bg-white rounded-2xl border border-[#E6E3D8] p-5 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#78977D] mb-2.5">
                Quick-Check a Pending Essential
              </p>
              <div className="flex flex-wrap gap-2">
                {pendingEssentials.slice(0, 6).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuickPick(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF9F4] hover:bg-[#EAF1EC] border border-[#E6E3D8] hover:border-[#78977D] text-xs font-medium text-[#1E2B24] transition-colors"
                  >
                    <span>{item.name}</span>
                    <span className="font-semibold text-[#254C3A] tabular-nums">
                      {formatCurrency(item.estimatedPrice, currency)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Evaluation Result */}
        <div className="lg:col-span-7">
          {!analysis ? (
            <div className="bg-white rounded-2xl border border-[#E6E3D8] p-8 sm:p-10 shadow-card flex flex-col items-center justify-center text-center min-h-[340px]">
              <div className="w-14 h-14 rounded-2xl bg-[#EAF1EC] text-[#254C3A] flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-[#254C3A]" />
              </div>
              <h2 className="text-lg font-bold text-[#1E2B24]">
                Make Smarter Impulse Decisions
              </h2>
              <p className="text-sm text-[#5A6E62] max-w-md mt-1.5 leading-relaxed">
                Enter any item name and price on the left—or tap one of your pending
                essentials—to see how it impacts your remaining monthly budget and daily
                spending pace.
              </p>
            </div>
          ) : (
            (() => {
              const style = verdictStyles[analysis.verdict];
              const VerdictIcon = style.icon;
              return (
                <div
                  className={`rounded-2xl border p-6 sm:p-7 shadow-card space-y-6 transition-all ${style.container}`}
                >
                  {/* Verdict Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${style.badge}`}
                      >
                        <VerdictIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6E62]">
                          Assessment for &ldquo;{analysis.name}&rdquo;
                        </span>
                        <h2 className={`text-2xl font-bold ${style.titleColor}`}>
                          {analysis.verdict}
                        </h2>
                      </div>
                    </div>

                    <div className="sm:text-right">
                      <span className="text-xs font-medium text-[#5A6E62] block">
                        Item Cost
                      </span>
                      <span className="text-xl font-bold text-[#1E2B24] tabular-nums">
                        {formatCurrency(analysis.price, currency)}
                      </span>
                    </div>
                  </div>

                  {/* Before & After Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-white/85 border border-black/5 p-4">
                      <span className="text-xs font-medium text-[#5A6E62]">
                        Current Remaining Balance
                      </span>
                      <p className="text-xl font-bold text-[#1E2B24] tabular-nums mt-1">
                        {formatCurrency(remainingBalance, currency)}
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/85 border border-black/5 p-4">
                      <span className="text-xs font-medium text-[#5A6E62]">
                        Remaining Balance After Purchase
                      </span>
                      <p
                        className={`text-xl font-bold tabular-nums mt-1 ${
                          analysis.balanceAfter < 0 ? 'text-rose-600' : 'text-[#254C3A]'
                        }`}
                      >
                        {formatCurrency(analysis.balanceAfter, currency)}
                      </p>
                    </div>
                  </div>

                  {/* Budget Impact Progress */}
                  <div className="rounded-xl bg-white/85 border border-black/5 p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#3C4F43] tabular-nums">
                      <span>Projected Monthly Budget Usage</span>
                      <span>{analysis.newUtilization}% of allowance</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#EFECE2] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          analysis.verdict === 'Over Budget'
                            ? 'bg-rose-500'
                            : analysis.verdict === 'Consider Carefully'
                            ? 'bg-[#D4A843]'
                            : 'bg-[#254C3A]'
                        }`}
                        style={{
                          width: `${Math.min(100, Math.max(0, analysis.newUtilization))}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Explanation */}
                  <div className="rounded-xl bg-white/90 border border-black/5 p-4 space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A6E62]">
                      Why this result?
                    </h3>
                    <p className="text-sm text-[#1E2B24] leading-relaxed">
                      {analysis.explanation}
                    </p>
                    {analysis.coversPendingNote && (
                      <p className="text-xs font-medium text-[#876719] bg-[#FCF6E2] px-3 py-2 rounded-lg mt-2">
                        Heads up: Your pending essentials list currently totals{' '}
                        {formatCurrency(pendingEssentialsCost, currency)}, which is more
                        than your projected remaining balance after this purchase.
                      </p>
                    )}
                  </div>
                </div>
              );
            })()
          )}
        </div>
      </div>
    </div>
  );
}
