import {
  Utensils,
  Bus,
  ShoppingBag,
  BookOpen,
  Film,
  Home,
  MoreHorizontal,
} from 'lucide-react';

export const EXPENSE_CATEGORIES = [
  'Food',
  'Travel',
  'Shopping',
  'Academics',
  'Entertainment',
  'Accommodation',
  'Others',
];

export const CATEGORY_META = {
  Food: {
    icon: Utensils,
    color: '#254C3A',
    badgeBg: 'bg-[#EAF1EC]',
    badgeText: 'text-[#254C3A]',
    border: 'border-[#C9DDD0]',
  },
  Travel: {
    icon: Bus,
    color: '#5C836B',
    badgeBg: 'bg-[#EDF3EF]',
    badgeText: 'text-[#395D48]',
    border: 'border-[#CFE0D5]',
  },
  Shopping: {
    icon: ShoppingBag,
    color: '#D4A843',
    badgeBg: 'bg-[#FCF6E2]',
    badgeText: 'text-[#876719]',
    border: 'border-[#EFE1AF]',
  },
  Academics: {
    icon: BookOpen,
    color: '#3B6E8C',
    badgeBg: 'bg-[#EAF2F6]',
    badgeText: 'text-[#2D5871]',
    border: 'border-[#C6DCE8]',
  },
  Entertainment: {
    icon: Film,
    color: '#9A7AA0',
    badgeBg: 'bg-[#F4EEF5]',
    badgeText: 'text-[#6D4E73]',
    border: 'border-[#DFD0E2]',
  },
  Accommodation: {
    icon: Home,
    color: '#C07A57',
    badgeBg: 'bg-[#FAEFE9]',
    badgeText: 'text-[#8E4F30]',
    border: 'border-[#EBD0C1]',
  },
  Others: {
    icon: MoreHorizontal,
    color: '#78977D',
    badgeBg: 'bg-[#F1F3F0]',
    badgeText: 'text-[#4F6353]',
    border: 'border-[#D7DDD6]',
  },
};

export const PAYMENT_TYPES = [
  'UPI',
  'Debit Card',
  'Cash',
  'Credit Card',
  'Bank Transfer',
];

export const CLASSIFICATION_TYPES = ['Need', 'Want'];

export const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', label: 'Indian Rupee (₹)' },
  USD: { code: 'USD', symbol: '$', label: 'US Dollar ($)' },
  EUR: { code: 'EUR', symbol: '€', label: 'Euro (€)' },
  GBP: { code: 'GBP', symbol: '£', label: 'British Pound (£)' },
};

export const STORAGE_KEYS = {
  EXPENSES: 'spendsense_expenses_v1',
  ESSENTIALS: 'spendsense_essentials_v1',
  SETTINGS: 'spendsense_settings_v1',
  USERS: 'spendsense_users_v2',
  SESSION: 'spendsense_session_v2',
};
