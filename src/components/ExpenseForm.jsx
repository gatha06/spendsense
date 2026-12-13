import React, { useState, useEffect } from 'react';
import { X, AlertCircle, Check } from 'lucide-react';
import {
  EXPENSE_CATEGORIES,
  PAYMENT_TYPES,
  CLASSIFICATION_TYPES,
  CURRENCIES,
} from '../constants/finance';
import { getTodayISO } from '../utils/formatters';

export default function ExpenseForm({
  isOpen,
  onClose,
  onSubmit,
  editingExpense,
  currency = 'INR',
}) {
  const currencySymbol = CURRENCIES[currency]?.symbol || '₹';

  const [formState, setFormState] = useState({
    title: '',
    amount: '',
    date: getTodayISO(),
    category: 'Food',
    paymentType: 'UPI',
    classification: 'Need',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingExpense) {
      setFormState({
        title: editingExpense.title || '',
        amount: String(editingExpense.amount ?? ''),
        date: editingExpense.date || getTodayISO(),
        category: editingExpense.category || 'Food',
        paymentType: editingExpense.paymentType || 'UPI',
        classification: editingExpense.classification || 'Need',
      });
    } else {
      setFormState({
        title: '',
        amount: '',
        date: getTodayISO(),
        category: 'Food',
        paymentType: 'UPI',
        classification: 'Need',
      });
    }
    setErrors({});
  }, [editingExpense, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!formState.title.trim()) {
      nextErrors.title = 'Please enter a short description for this expense.';
    }
    const parsedAmount = parseFloat(formState.amount);
    if (!formState.amount || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = 'Enter a valid amount greater than 0.';
    }
    if (!formState.date) {
      nextErrors.date = 'Select a date for this transaction.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...(editingExpense ? { id: editingExpense.id } : {}),
      title: formState.title.trim(),
      amount: Math.round(parseFloat(formState.amount) * 100) / 100,
      date: formState.date,
      category: formState.category,
      paymentType: formState.paymentType,
      classification: formState.classification,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E2B24]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="expense-modal-title"
    >
      <div className="bg-white w-full max-w-lg rounded-2xl border border-[#E6E3D8] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#FAF9F4] border-b border-[#E6E3D8] flex items-center justify-between">
          <div>
            <h2 id="expense-modal-title" className="text-lg font-bold text-[#254C3A]">
              {editingExpense ? 'Edit Expense' : 'Log New Expense'}
            </h2>
            <p className="text-xs text-[#78977D] mt-0.5">
              {editingExpense
                ? 'Update the details of this transaction.'
                : 'Keep your monthly spending accurate and up to date.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#5A6E62] hover:text-[#254C3A] hover:bg-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label htmlFor="exp-title" className="block text-xs font-semibold text-[#3C4F43] mb-1.5">
              Expense Title
            </label>
            <input
              id="exp-title"
              type="text"
              placeholder="e.g., Campus Coffee, Metro Pass, Biology Lab Manual"
              value={formState.title}
              onChange={(e) => {
                setFormState((prev) => ({ ...prev, title: e.target.value }));
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1E2B24] placeholder:text-[#9CB0A1] focus:outline-none focus:ring-2 transition-all ${
                errors.title
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-[#DFDDD2] focus:border-[#254C3A] focus:ring-[#254C3A]/15'
              }`}
            />
            {errors.title && (
              <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.title}
              </p>
            )}
          </div>

          {/* Amount & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="exp-amount" className="block text-xs font-semibold text-[#3C4F43] mb-1.5">
                Amount ({currencySymbol})
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#78977D]">
                  {currencySymbol}
                </span>
                <input
                  id="exp-amount"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={formState.amount}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, amount: e.target.value }));
                    if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
                  }}
                  className={`w-full rounded-xl border pl-8 pr-3.5 py-2.5 text-sm tabular-nums text-[#1E2B24] placeholder:text-[#9CB0A1] focus:outline-none focus:ring-2 transition-all ${
                    errors.amount
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-[#DFDDD2] focus:border-[#254C3A] focus:ring-[#254C3A]/15'
                  }`}
                />
              </div>
              {errors.amount && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.amount}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="exp-date" className="block text-xs font-semibold text-[#3C4F43] mb-1.5">
                Date
              </label>
              <input
                id="exp-date"
                type="date"
                value={formState.date}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, date: e.target.value }));
                  if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                }}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1E2B24] focus:outline-none focus:ring-2 transition-all ${
                  errors.date
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-[#DFDDD2] focus:border-[#254C3A] focus:ring-[#254C3A]/15'
                }`}
              />
              {errors.date && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.date}
                </p>
              )}
            </div>
          </div>

          {/* Category & Payment Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="exp-category" className="block text-xs font-semibold text-[#3C4F43] mb-1.5">
                Category
              </label>
              <select
                id="exp-category"
                value={formState.category}
                onChange={(e) => setFormState((prev) => ({ ...prev, category: e.target.value }))}
                className="w-full rounded-xl border border-[#DFDDD2] bg-white px-3.5 py-2.5 text-sm text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
              >
                {EXPENSE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="exp-payment" className="block text-xs font-semibold text-[#3C4F43] mb-1.5">
                Payment Type
              </label>
              <select
                id="exp-payment"
                value={formState.paymentType}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, paymentType: e.target.value }))
                }
                className="w-full rounded-xl border border-[#DFDDD2] bg-white px-3.5 py-2.5 text-sm text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
              >
                {PAYMENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Classification: Need vs Want */}
          <div>
            <span className="block text-xs font-semibold text-[#3C4F43] mb-1.5">
              Classification
            </span>
            <div className="grid grid-cols-2 gap-3">
              {CLASSIFICATION_TYPES.map((type) => {
                const isSelected = formState.classification === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() =>
                      setFormState((prev) => ({ ...prev, classification: type }))
                    }
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                      isSelected
                        ? type === 'Need'
                          ? 'bg-[#EAF1EC] border-[#254C3A] text-[#254C3A]'
                          : 'bg-[#FCF6E2] border-[#D4A843] text-[#876719]'
                        : 'bg-white border-[#DFDDD2] text-[#5A6E62] hover:bg-[#FAF9F4]'
                    }`}
                  >
                    <div className="text-left">
                      <span className="block font-semibold">{type}</span>
                      <span className="block text-[11px] opacity-80">
                        {type === 'Need' ? 'Essential & academic' : 'Lifestyle & leisure'}
                      </span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#F0EDE3]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#DFDDD2] text-sm font-medium text-[#5A6E62] hover:bg-[#FAF9F4] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold shadow-sm transition-all active:scale-[0.99]"
            >
              {editingExpense ? 'Save Changes' : 'Add Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
