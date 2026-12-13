import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Filter,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { EXPENSE_CATEGORIES, CATEGORY_META } from '../constants/finance';
import { formatCurrency } from '../utils/formatters';
import TransactionList from './TransactionList';

export default function ExpenseTracker({
  expenses,
  currency,
  onAddExpense,
  onEditExpense,
  onDeleteExpense,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedClassification, setSelectedClassification] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc');

  const filteredExpenses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return [...expenses]
      .filter((item) => {
        if (selectedCategory !== 'All' && item.category !== selectedCategory) {
          return false;
        }
        if (
          selectedClassification !== 'All' &&
          item.classification !== selectedClassification
        ) {
          return false;
        }
        if (query) {
          const matchesTitle = item.title.toLowerCase().includes(query);
          const matchesPayment = item.paymentType.toLowerCase().includes(query);
          const matchesCategory = item.category.toLowerCase().includes(query);
          if (!matchesTitle && !matchesPayment && !matchesCategory) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'date-desc') return (b.date || '').localeCompare(a.date || '');
        if (sortBy === 'date-asc') return (a.date || '').localeCompare(b.date || '');
        if (sortBy === 'amount-desc') return Number(b.amount) - Number(a.amount);
        if (sortBy === 'amount-asc') return Number(a.amount) - Number(b.amount);
        return 0;
      });
  }, [expenses, searchQuery, selectedCategory, selectedClassification, sortBy]);

  const filteredTotal = useMemo(
    () => filteredExpenses.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [filteredExpenses]
  );

  const overallTotal = useMemo(
    () => expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [expenses]
  );

  const categoryTotals = useMemo(() => {
    const map = {};
    EXPENSE_CATEGORIES.forEach((cat) => {
      map[cat] = 0;
    });
    expenses.forEach((item) => {
      map[item.category] = (map[item.category] || 0) + Number(item.amount || 0);
    });
    return map;
  }, [expenses]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedClassification !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedClassification('All');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E2B24]">
            Expense Tracker
          </h1>
          <p className="text-sm text-[#5A6E62] mt-1">
            Track every purchase, filter by category, and separate needs from wants.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddExpense}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold px-4 py-2.5 shadow-sm transition-all active:scale-[0.99]"
        >
          <Plus className="w-4 h-4 text-[#E9D38A]" />
          Add Expense
        </button>
      </div>

      {/* Category-wise Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`rounded-xl border p-3 text-left transition-all ${
            selectedCategory === 'All'
              ? 'bg-[#254C3A] text-white border-[#254C3A] shadow-sm'
              : 'bg-white text-[#1E2B24] border-[#E6E3D8] hover:border-[#78977D]'
          }`}
        >
          <span
            className={`block text-[11px] font-medium ${
              selectedCategory === 'All' ? 'text-[#E9D38A]' : 'text-[#78977D]'
            }`}
          >
            All Categories
          </span>
          <span className="block text-sm font-bold tabular-nums mt-1">
            {formatCurrency(overallTotal, currency)}
          </span>
        </button>

        {EXPENSE_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          const meta = CATEGORY_META[category];
          const Icon = meta.icon;
          const amount = categoryTotals[category] || 0;

          return (
            <button
              key={category}
              type="button"
              onClick={() =>
                setSelectedCategory((prev) => (prev === category ? 'All' : category))
              }
              className={`rounded-xl border p-3 text-left transition-all ${
                isSelected
                  ? 'bg-[#EAF1EC] border-[#254C3A] shadow-xs'
                  : 'bg-white border-[#E6E3D8] hover:border-[#78977D]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-medium text-[#5A6E62] truncate">
                  {category}
                </span>
                <Icon className="w-3.5 h-3.5 text-[#78977D] shrink-0" />
              </div>
              <span className="block text-sm font-bold text-[#1E2B24] tabular-nums mt-1">
                {formatCurrency(amount, currency)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-[#E6E3D8] p-4 shadow-card space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#78977D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search expenses, payment method..."
              className="w-full rounded-xl border border-[#DFDDD2] bg-[#FAF9F4]/60 pl-10 pr-9 py-2.5 text-sm text-[#1E2B24] placeholder:text-[#9CB0A1] focus:bg-white focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78977D] hover:text-[#254C3A]"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Select */}
          <div className="md:col-span-3 relative">
            <Filter className="w-4 h-4 text-[#78977D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="w-full rounded-xl border border-[#DFDDD2] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
            >
              <option value="All">All Categories</option>
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Need vs Want Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedClassification}
              onChange={(e) => setSelectedClassification(e.target.value)}
              aria-label="Filter by Need or Want"
              className="w-full rounded-xl border border-[#DFDDD2] bg-white px-3.5 py-2.5 text-sm text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
            >
              <option value="All">Needs &amp; Wants</option>
              <option value="Need">Needs Only</option>
              <option value="Want">Wants Only</option>
            </select>
          </div>

          {/* Sort Select */}
          <div className="md:col-span-2 relative">
            <SlidersHorizontal className="w-4 h-4 text-[#78977D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort expenses"
              className="w-full rounded-xl border border-[#DFDDD2] bg-white pl-10 pr-3 py-2.5 text-sm text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
            >
              <option value="date-desc">Newest</option>
              <option value="date-asc">Oldest</option>
              <option value="amount-desc">Highest</option>
              <option value="amount-asc">Lowest</option>
            </select>
          </div>
        </div>

        {/* Active Filter Info */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#5A6E62]">
          <div className="flex items-center gap-2">
            <span>
              Showing <strong className="text-[#1E2B24]">{filteredExpenses.length}</strong>{' '}
              {filteredExpenses.length === 1 ? 'expense' : 'expenses'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[#254C3A] font-semibold underline underline-offset-2 hover:text-[#1B382A]"
              >
                Reset filters
              </button>
            )}
          </div>
          <div className="tabular-nums">
            {hasActiveFilters ? 'Filtered Total: ' : 'Total Spending: '}
            <strong className="text-[#254C3A] text-sm">
              {formatCurrency(filteredTotal, currency)}
            </strong>
          </div>
        </div>
      </div>

      {/* Transactions Table / Mobile Cards */}
      <div className="bg-white rounded-2xl border border-[#E6E3D8] shadow-card overflow-hidden">
        <TransactionList
          transactions={filteredExpenses}
          currency={currency}
          onEdit={onEditExpense}
          onDelete={onDeleteExpense}
          emptyTitle={
            hasActiveFilters ? 'No matching expenses found' : 'No expenses recorded yet'
          }
          emptyDescription={
            hasActiveFilters
              ? 'Try clearing your search query or switching category filters.'
              : 'Click "Add Expense" to log your first student expense.'
          }
        />
      </div>
    </div>
  );
}
