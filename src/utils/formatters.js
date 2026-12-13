import { CURRENCIES } from '../constants/finance';

/**
 * Format numeric amounts cleanly according to selected currency.
 */
export function formatCurrency(amount, currencyCode = 'INR') {
  const numeric = Number(amount) || 0;
  const currency = CURRENCIES[currencyCode] || CURRENCIES.INR;
  const locale = currencyCode === 'INR' ? 'en-IN' : 'en-US';

  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: Number.isInteger(numeric) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(numeric));

  return `${numeric < 0 ? '-' : ''}${currency.symbol}${formatted}`;
}

/**
 * Format YYYY-MM-DD date string into a readable short label like "Dec 12".
 */
export function formatShortDate(dateString) {
  if (!dateString) return '—';
  const [year, month, day] = dateString.split('-').map(Number);
  if (!year || !month || !day) return dateString;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Get current month and year display string (e.g. "December 2026").
 */
export function getCurrentMonthLabel() {
  return new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Get today's date as YYYY-MM-DD in local time.
 */
export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Return a YYYY-MM-DD date within the current month clamped to today.
 */
export function getCurrentMonthDateISO(preferredDay) {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const safeDay = Math.min(Math.max(1, preferredDay), now.getDate());
  return `${y}-${m}-${String(safeDay).padStart(2, '0')}`;
}

/**
 * Return remaining days in the current calendar month (including today).
 */
export function getRemainingDaysInMonth() {
  const now = new Date();
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  return Math.max(1, lastDay - now.getDate() + 1);
}

/**
 * Generate a lightweight unique ID for client-side records.
 */
export function generateId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}
