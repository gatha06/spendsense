import { getCurrentMonthDateISO } from '../utils/formatters';

export const DEFAULT_SETTINGS = {
  userName: 'Student',
  academicInfo: 'Undergraduate · Semester 4',
  monthlyAllowance: 15000,
  currency: 'INR',
  safetyBufferPercent: 15,
};

export function createSampleExpenses() {
  return [
    {
      id: 'exp_1',
      title: 'Hostel & Mess Monthly Share',
      amount: 5500,
      date: getCurrentMonthDateISO(1),
      category: 'Accommodation',
      paymentType: 'UPI',
      classification: 'Need',
    },
    {
      id: 'exp_2',
      title: 'Monthly Metro & Bus Pass',
      amount: 650,
      date: getCurrentMonthDateISO(2),
      category: 'Travel',
      paymentType: 'UPI',
      classification: 'Need',
    },
    {
      id: 'exp_3',
      title: 'DSA & Semester Reference Book',
      amount: 540,
      date: getCurrentMonthDateISO(4),
      category: 'Academics',
      paymentType: 'Debit Card',
      classification: 'Need',
    },
    {
      id: 'exp_4',
      title: 'Weekly Groceries & Fresh Fruit',
      amount: 720,
      date: getCurrentMonthDateISO(6),
      category: 'Food',
      paymentType: 'UPI',
      classification: 'Need',
    },
    {
      id: 'exp_5',
      title: 'Campus Cold Coffee & Snacks',
      amount: 140,
      date: getCurrentMonthDateISO(8),
      category: 'Food',
      paymentType: 'UPI',
      classification: 'Want',
    },
    {
      id: 'exp_6',
      title: 'Weekend Movie with Friends',
      amount: 360,
      date: getCurrentMonthDateISO(9),
      category: 'Entertainment',
      paymentType: 'UPI',
      classification: 'Want',
    },
    {
      id: 'exp_7',
      title: 'Campus Hoodie & Tote Bag',
      amount: 950,
      date: getCurrentMonthDateISO(10),
      category: 'Shopping',
      paymentType: 'Debit Card',
      classification: 'Want',
    },
    {
      id: 'exp_8',
      title: 'Lab Record & Project Printouts',
      amount: 210,
      date: getCurrentMonthDateISO(11),
      category: 'Academics',
      paymentType: 'Cash',
      classification: 'Need',
    },
    {
      id: 'exp_9',
      title: 'Canteen Lunch & Evening Tiffin',
      amount: 480,
      date: getCurrentMonthDateISO(12),
      category: 'Food',
      paymentType: 'UPI',
      classification: 'Need',
    },
    {
      id: 'exp_10',
      title: 'Laundry & Ironing Service',
      amount: 200,
      date: getCurrentMonthDateISO(13),
      category: 'Others',
      paymentType: 'Cash',
      classification: 'Need',
    },
  ];
}

export function createSampleEssentials() {
  return [
    {
      id: 'ess_1',
      name: 'Engineering Maths Workbook',
      estimatedPrice: 420,
      category: 'Academics',
      purchased: true,
    },
    {
      id: 'ess_2',
      name: 'Study Desk LED Lamp',
      estimatedPrice: 599,
      category: 'Accommodation',
      purchased: true,
    },
    {
      id: 'ess_3',
      name: 'Waterproof Rain Jacket',
      estimatedPrice: 1299,
      category: 'Shopping',
      purchased: false,
    },
    {
      id: 'ess_4',
      name: 'Steel Tiffin & Meal Prep Box',
      estimatedPrice: 450,
      category: 'Food',
      purchased: false,
    },
    {
      id: 'ess_5',
      name: 'Next Month Metro Card Recharge',
      estimatedPrice: 650,
      category: 'Travel',
      purchased: false,
    },
    {
      id: 'ess_6',
      name: 'Scientific Calculator',
      estimatedPrice: 1150,
      category: 'Academics',
      purchased: false,
    },
  ];
}
