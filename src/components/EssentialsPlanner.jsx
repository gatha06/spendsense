import React, { useState, useMemo } from 'react';
import {
  Plus,
  Check,
  Pencil,
  Trash2,
  ClipboardList,
  ShoppingCart,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react';
import { EXPENSE_CATEGORIES, CATEGORY_META, CURRENCIES } from '../constants/finance';
import { formatCurrency } from '../utils/formatters';
import SummaryCard from './SummaryCard';

export default function EssentialsPlanner({
  essentials,
  currency,
  onAddEssential,
  onUpdateEssential,
  onDeleteEssential,
  onTogglePurchased,
}) {
  const currencySymbol = CURRENCIES[currency]?.symbol || '₹';

  const [filterStatus, setFilterStatus] = useState('all'); // 'all' | 'pending' | 'purchased'
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    estimatedPrice: '',
    category: 'Academics',
    purchased: false,
  });
  const [errors, setErrors] = useState({});

  const stats = useMemo(() => {
    const totalEstimated = essentials.reduce(
      (sum, item) => sum + Number(item.estimatedPrice || 0),
      0
    );
    const purchasedItems = essentials.filter((item) => item.purchased);
    const spentOnPurchased = purchasedItems.reduce(
      (sum, item) => sum + Number(item.estimatedPrice || 0),
      0
    );
    const remainingToBuy = Math.max(0, totalEstimated - spentOnPurchased);
    return {
      totalEstimated,
      spentOnPurchased,
      remainingToBuy,
      purchasedCount: purchasedItems.length,
      totalCount: essentials.length,
    };
  }, [essentials]);

  const filteredItems = useMemo(() => {
    if (filterStatus === 'pending') return essentials.filter((i) => !i.purchased);
    if (filterStatus === 'purchased') return essentials.filter((i) => i.purchased);
    return essentials;
  }, [essentials, filterStatus]);

  const openAddForm = () => {
    setEditingItem(null);
    setFormState({
      name: '',
      estimatedPrice: '',
      category: 'Academics',
      purchased: false,
    });
    setErrors({});
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingItem(item);
    setFormState({
      name: item.name,
      estimatedPrice: String(item.estimatedPrice),
      category: item.category,
      purchased: Boolean(item.purchased),
    });
    setErrors({});
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingItem(null);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!formState.name.trim()) {
      nextErrors.name = 'Enter the essential item name.';
    }
    const price = parseFloat(formState.estimatedPrice);
    if (!formState.estimatedPrice || Number.isNaN(price) || price <= 0) {
      nextErrors.estimatedPrice = 'Enter an estimated price greater than 0.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const payload = {
      name: formState.name.trim(),
      estimatedPrice: Math.round(price * 100) / 100,
      category: formState.category,
      purchased: formState.purchased,
    };

    if (editingItem) {
      onUpdateEssential({ ...payload, id: editingItem.id });
    } else {
      onAddEssential(payload);
    }
    handleCloseForm();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E2B24]">
            Essentials Planner
          </h1>
          <p className="text-sm text-[#5A6E62] mt-1">
            Plan must-have academic, dorm, and daily student items before you shop.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold px-4 py-2.5 shadow-sm transition-all active:scale-[0.99]"
        >
          <Plus className="w-4 h-4 text-[#E9D38A]" />
          Add Essential Item
        </button>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Estimated List"
          value={formatCurrency(stats.totalEstimated, currency)}
          subtext={`${stats.totalCount} planned ${stats.totalCount === 1 ? 'item' : 'items'}`}
          icon={ClipboardList}
          tone="forest"
        />

        <SummaryCard
          title="Spent on Purchased"
          value={formatCurrency(stats.spentOnPurchased, currency)}
          subtext={`${stats.purchasedCount} of ${stats.totalCount} marked purchased`}
          icon={CheckCircle2}
          tone="default"
        />

        <SummaryCard
          title="Remaining to Buy"
          value={formatCurrency(stats.remainingToBuy, currency)}
          subtext={`${stats.totalCount - stats.purchasedCount} pending essentials`}
          icon={ShoppingCart}
          tone="butter"
        />
      </div>

      {/* Add / Edit Essential Form Card */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-[#254C3A]/30 p-5 sm:p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#254C3A]">
              {editingItem ? 'Edit Essential Item' : 'Add New Essential Item'}
            </h2>
            <button
              type="button"
              onClick={handleCloseForm}
              className="p-1.5 rounded-lg text-[#5A6E62] hover:bg-[#FAF9F4]"
              aria-label="Close essential form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
            <div className="sm:col-span-5">
              <label htmlFor="ess-name" className="block text-xs font-semibold text-[#3C4F43] mb-1.5">
                Item Name
              </label>
              <input
                id="ess-name"
                type="text"
                placeholder="e.g., Lab Coat, Scientific Calculator"
                value={formState.name}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, name: e.target.value }));
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 ${
                  errors.name
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-[#DFDDD2] focus:border-[#254C3A] focus:ring-[#254C3A]/15'
                }`}
              />
              {errors.name && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.name}
                </p>
              )}
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="ess-price" className="block text-xs font-semibold text-[#3C4F43] mb-1.5">
                Estimated Price ({currencySymbol})
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#78977D]">
                  {currencySymbol}
                </span>
                <input
                  id="ess-price"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={formState.estimatedPrice}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, estimatedPrice: e.target.value }));
                    if (errors.estimatedPrice) {
                      setErrors((prev) => ({ ...prev, estimatedPrice: undefined }));
                    }
                  }}
                  className={`w-full rounded-xl border pl-8 pr-3 py-2.5 text-sm tabular-nums focus:outline-none focus:ring-2 ${
                    errors.estimatedPrice
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-[#DFDDD2] focus:border-[#254C3A] focus:ring-[#254C3A]/15'
                  }`}
                />
              </div>
              {errors.estimatedPrice && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.estimatedPrice}
                </p>
              )}
            </div>

            <div className="sm:col-span-4">
              <label htmlFor="ess-cat" className="block text-xs font-semibold text-[#3C4F43] mb-1.5">
                Category
              </label>
              <select
                id="ess-cat"
                value={formState.category}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, category: e.target.value }))
                }
                className="w-full rounded-xl border border-[#DFDDD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
              >
                {EXPENSE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-12 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F0EDE3]">
              <label className="inline-flex items-center gap-2 text-sm text-[#3C4F43] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formState.purchased}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, purchased: e.target.checked }))
                  }
                  className="w-4 h-4 rounded border-[#DFDDD2] text-[#254C3A] focus:ring-[#254C3A]"
                />
                <span>Already purchased</span>
              </label>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="px-4 py-2 rounded-xl border border-[#DFDDD2] text-sm font-medium text-[#5A6E62] hover:bg-[#FAF9F4]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold shadow-sm"
                >
                  {editingItem ? 'Update Item' : 'Save Essential'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Checklist Container */}
      <div className="bg-white rounded-2xl border border-[#E6E3D8] shadow-card overflow-hidden">
        {/* Filter Tabs */}
        <div className="px-5 py-3.5 bg-[#FAF9F4]/70 border-b border-[#E6E3D8] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFECE2]">
            {[
              { id: 'all', label: `All (${essentials.length})` },
              {
                id: 'pending',
                label: `To Buy (${essentials.length - stats.purchasedCount})`,
              },
              { id: 'purchased', label: `Purchased (${stats.purchasedCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterStatus(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  filterStatus === tab.id
                    ? 'bg-white text-[#254C3A] shadow-xs'
                    : 'text-[#5A6E62] hover:text-[#254C3A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {stats.totalCount > 0 && (
            <span className="text-xs font-medium text-[#78977D] tabular-nums">
              {Math.round((stats.purchasedCount / stats.totalCount) * 100)}% completed
            </span>
          )}
        </div>

        {/* Items List */}
        {filteredItems.length === 0 ? (
          <div className="py-12 px-4 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-2xl bg-[#EAF1EC] text-[#254C3A] flex items-center justify-center mb-3">
              <ClipboardList className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-[#1E2B24]">
              {essentials.length === 0
                ? 'Your essentials list is empty'
                : 'No items in this view'}
            </p>
            <p className="text-xs text-[#78977D] mt-1 max-w-xs">
              {essentials.length === 0
                ? 'Add textbooks, transit passes, or dorm necessities to track estimated costs.'
                : 'Switch tabs above or add a new essential item.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#F1EFE6]">
            {filteredItems.map((item) => {
              const meta = CATEGORY_META[item.category] || CATEGORY_META.Others;
              const Icon = meta.icon;

              return (
                <div
                  key={item.id}
                  className={`px-5 py-4 flex items-center justify-between gap-4 transition-colors ${
                    item.purchased ? 'bg-[#FAF9F4]/60' : 'hover:bg-[#FAF9F4]/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => onTogglePurchased(item.id)}
                      className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-all ${
                        item.purchased
                          ? 'bg-[#254C3A] border-[#254C3A] text-white'
                          : 'bg-white border-[#CFCBC0] hover:border-[#254C3A]'
                      }`}
                      aria-label={
                        item.purchased
                          ? `Mark ${item.name} as not purchased`
                          : `Mark ${item.name} as purchased`
                      }
                    >
                      {item.purchased && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </button>

                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${meta.badgeBg} ${meta.badgeText}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="min-w-0">
                      <p
                        className={`text-sm font-semibold truncate ${
                          item.purchased
                            ? 'line-through text-[#78977D]'
                            : 'text-[#1E2B24]'
                        }`}
                      >
                        {item.name}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-[#78977D]">{item.category}</span>
                        <span className="text-[#CFCBC0]">•</span>
                        <span
                          className={`text-[11px] font-semibold ${
                            item.purchased ? 'text-[#254C3A]' : 'text-[#876719]'
                          }`}
                        >
                          {item.purchased ? 'Purchased' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`text-sm sm:text-base font-bold tabular-nums ${
                        item.purchased ? 'text-[#78977D]' : 'text-[#1E2B24]'
                      }`}
                    >
                      {formatCurrency(item.estimatedPrice, currency)}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditForm(item)}
                        className="p-1.5 rounded-lg text-[#5A6E62] hover:text-[#254C3A] hover:bg-[#EAF1EC] transition-colors"
                        aria-label={`Edit ${item.name}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteEssential(item.id)}
                        className="p-1.5 rounded-lg text-[#5A6E62] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        aria-label={`Delete ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
