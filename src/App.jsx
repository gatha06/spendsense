import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EXPENSE_CATEGORIES, STORAGE_KEYS } from './constants/finance';
import {
  DEFAULT_SETTINGS,
  createSampleExpenses,
  createSampleEssentials,
} from './data/sampleData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateId } from './utils/formatters';

import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ExpenseTracker from './components/ExpenseTracker';
import SpendingAnalytics from './components/SpendingAnalytics';
import EssentialsPlanner from './components/EssentialsPlanner';
import AffordabilityChecker from './components/AffordabilityChecker';
import BudgetSettings from './components/BudgetSettings';
import ProfileSettings from './components/ProfileSettings';
import ExpenseForm from './components/ExpenseForm';

function getUserStorageKey(email) {
  return `spendsense_user_data_${email.toLowerCase()}`;
}

function loadUserWorkspace(user) {
  if (!user?.email) {
    return {
      settings: { ...DEFAULT_SETTINGS },
      expenses: [],
      essentials: [],
    };
  }

  try {
    const raw = window.localStorage.getItem(getUserStorageKey(user.email));
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
        expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
        essentials: Array.isArray(parsed.essentials) ? parsed.essentials : [],
      };
    }
  } catch (err) {
    console.warn('Failed to load user workspace:', err);
  }

  return {
    settings: {
      ...DEFAULT_SETTINGS,
      userName: user.name || 'Student',
      academicInfo: user.academicInfo || DEFAULT_SETTINGS.academicInfo,
      monthlyAllowance: user.monthlyAllowance || DEFAULT_SETTINGS.monthlyAllowance,
      currency: 'INR',
    },
    expenses: user.includeSampleData !== false ? createSampleExpenses() : [],
    essentials: user.includeSampleData !== false ? createSampleEssentials() : [],
  };
}

export default function App() {
  const [users, setUsers] = useLocalStorage(STORAGE_KEYS.USERS, []);
  const [session, setSession] = useLocalStorage(STORAGE_KEYS.SESSION, null);

  const [publicView, setPublicView] = useState('landing');
  const [authMode, setAuthMode] = useState('login');
  const [activeScreen, setActiveScreen] = useState('dashboard');

  const [workspace, setWorkspace] = useState(() => loadUserWorkspace(session));

  useEffect(() => {
    if (session?.email) {
      setWorkspace(loadUserWorkspace(session));
    }
  }, [session?.email]);

  useEffect(() => {
    if (!session?.email) return;
    try {
      window.localStorage.setItem(
        getUserStorageKey(session.email),
        JSON.stringify(workspace)
      );
    } catch (err) {
      console.warn('Failed to persist user workspace:', err);
    }
  }, [session?.email, workspace]);

  const { settings, expenses, essentials } = workspace;

  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = useCallback((message) => {
    setToastMessage(message);
    window.clearTimeout(window.__spendSenseToastTimer);
    window.__spendSenseToastTimer = window.setTimeout(() => {
      setToastMessage('');
    }, 2600);
  }, []);

  // Auth Handlers
  const handleOpenAuth = (mode = 'login') => {
    setAuthMode(mode);
    setPublicView('auth');
  };

  const handleSignup = ({
    name,
    email,
    password,
    academicInfo,
    monthlyAllowance,
    includeSampleData,
  }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { error: 'An account with this email already exists. Try logging in.' };
    }

    const newUser = {
      id: generateId('usr'),
      name,
      email,
      password,
      academicInfo,
      monthlyAllowance,
      includeSampleData,
    };

    const initialWorkspace = loadUserWorkspace(newUser);
    try {
      window.localStorage.setItem(
        getUserStorageKey(newUser.email),
        JSON.stringify(initialWorkspace)
      );
    } catch (err) {
      console.warn('Failed to initialize workspace:', err);
    }

    setUsers((prev) => [...prev, newUser]);
    setSession({
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      academicInfo: newUser.academicInfo,
      monthlyAllowance: newUser.monthlyAllowance,
    });
    setWorkspace(initialWorkspace);
    setActiveScreen('dashboard');
    showToast(`Welcome, ${name.split(' ')[0]}!`);
    return { ok: true };
  };

  const handleLogin = ({ email, password }) => {
    const matched = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!matched) {
      return { error: 'Invalid email or password. Please check and try again.' };
    }

    const activeSession = {
      id: matched.id,
      email: matched.email,
      name: matched.name,
      academicInfo: matched.academicInfo,
      monthlyAllowance: matched.monthlyAllowance,
    };
    setSession(activeSession);
    setWorkspace(loadUserWorkspace(activeSession));
    setActiveScreen('dashboard');
    showToast(`Welcome back, ${matched.name.split(' ')[0]}!`);
    return { ok: true };
  };

  const handleDemoLogin = () => {
    const demoEmail = 'demo@spendsense.in';
    let demoUser = users.find((u) => u.email === demoEmail);
    if (!demoUser) {
      demoUser = {
        id: 'usr_demo',
        name: 'Aarav Verma',
        email: demoEmail,
        password: 'demo',
        academicInfo: 'B.Tech CSE · Semester 4',
        monthlyAllowance: 15000,
        includeSampleData: true,
      };
      setUsers((prev) => [...prev, demoUser]);
    }

    const demoSession = {
      id: demoUser.id,
      email: demoUser.email,
      name: demoUser.name,
      academicInfo: demoUser.academicInfo,
      monthlyAllowance: demoUser.monthlyAllowance,
    };
    setSession(demoSession);
    setWorkspace(loadUserWorkspace(demoSession));
    setActiveScreen('dashboard');
    showToast('Signed in to Demo Student Account');
  };

  const handleLogout = () => {
    setSession(null);
    setPublicView('landing');
    setActiveScreen('dashboard');
  };

  // Derived financial metrics
  const totalExpenses = useMemo(
    () => expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [expenses]
  );

  const remainingBalance = useMemo(
    () => Number(settings.monthlyAllowance || 0) - totalExpenses,
    [settings.monthlyAllowance, totalExpenses]
  );

  const utilizationPercent = useMemo(() => {
    const allowance = Number(settings.monthlyAllowance || 0);
    if (allowance <= 0) return totalExpenses > 0 ? 100 : 0;
    return (totalExpenses / allowance) * 100;
  }, [settings.monthlyAllowance, totalExpenses]);

  const categoryBreakdown = useMemo(() => {
    const totals = {};
    EXPENSE_CATEGORIES.forEach((cat) => {
      totals[cat] = 0;
    });
    expenses.forEach((item) => {
      const cat = EXPENSE_CATEGORIES.includes(item.category)
        ? item.category
        : 'Others';
      totals[cat] += Number(item.amount || 0);
    });
    return EXPENSE_CATEGORIES.map((category) => ({
      category,
      amount: totals[category],
    })).sort((a, b) => b.amount - a.amount);
  }, [expenses]);

  // Expense handlers
  const handleOpenAddExpense = () => {
    setEditingExpense(null);
    setIsExpenseModalOpen(true);
  };

  const handleOpenEditExpense = (expense) => {
    setEditingExpense(expense);
    setIsExpenseModalOpen(true);
  };

  const handleSaveExpense = (expenseData) => {
    if (expenseData.id) {
      setWorkspace((prev) => ({
        ...prev,
        expenses: prev.expenses.map((item) =>
          item.id === expenseData.id ? expenseData : item
        ),
      }));
      showToast('Expense updated');
    } else {
      const newExpense = { ...expenseData, id: generateId('exp') };
      setWorkspace((prev) => ({
        ...prev,
        expenses: [newExpense, ...prev.expenses],
      }));
      showToast('Expense added');
    }
  };

  const handleDeleteExpense = (id) => {
    setWorkspace((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((item) => item.id !== id),
    }));
    showToast('Expense removed');
  };

  // Essentials handlers
  const handleAddEssential = (itemData) => {
    const newItem = { ...itemData, id: generateId('ess') };
    setWorkspace((prev) => ({
      ...prev,
      essentials: [newItem, ...prev.essentials],
    }));
    showToast('Essential item added');
  };

  const handleUpdateEssential = (updatedItem) => {
    setWorkspace((prev) => ({
      ...prev,
      essentials: prev.essentials.map((item) =>
        item.id === updatedItem.id ? updatedItem : item
      ),
    }));
    showToast('Essential item updated');
  };

  const handleDeleteEssential = (id) => {
    setWorkspace((prev) => ({
      ...prev,
      essentials: prev.essentials.filter((item) => item.id !== id),
    }));
    showToast('Essential item deleted');
  };

  const handleToggleEssentialPurchased = (id) => {
    setWorkspace((prev) => ({
      ...prev,
      essentials: prev.essentials.map((item) =>
        item.id === id ? { ...item, purchased: !item.purchased } : item
      ),
    }));
  };

  // Settings & Data handlers
  const handleSaveSettings = (nextSettings) => {
    setWorkspace((prev) => ({
      ...prev,
      settings: nextSettings,
    }));
    if (session?.email) {
      setUsers((prev) =>
        prev.map((u) =>
          u.email.toLowerCase() === session.email.toLowerCase()
            ? {
                ...u,
                name: nextSettings.userName,
                academicInfo: nextSettings.academicInfo,
                monthlyAllowance: nextSettings.monthlyAllowance,
              }
            : u
        )
      );
    }
    showToast('Changes saved');
  };

  const handleResetMonthlyExpenses = () => {
    setWorkspace((prev) => ({
      ...prev,
      expenses: [],
    }));
    showToast('Monthly expenses cleared');
  };

  const handleRestoreSampleData = () => {
    setWorkspace((prev) => ({
      ...prev,
      expenses: createSampleExpenses(),
      essentials: createSampleEssentials(),
    }));
    showToast('Sample ₹ data restored');
  };

  if (!session) {
    if (publicView === 'auth') {
      return (
        <AuthPage
          initialMode={authMode}
          onBack={() => setPublicView('landing')}
          onLogin={handleLogin}
          onSignup={handleSignup}
          onDemoLogin={handleDemoLogin}
        />
      );
    }
    return <LandingPage onOpenAuth={handleOpenAuth} />;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#1E2B24] flex flex-col lg:flex-row">
      <Sidebar
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
        userName={settings.userName}
        academicInfo={settings.academicInfo}
        utilizationPercent={utilizationPercent}
        onQuickAddExpense={handleOpenAddExpense}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 pb-24 md:pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-7 sm:py-10">
          {activeScreen === 'dashboard' && (
            <Dashboard
              settings={settings}
              expenses={expenses}
              essentials={essentials}
              totalExpenses={totalExpenses}
              remainingBalance={remainingBalance}
              utilizationPercent={utilizationPercent}
              onAddExpense={handleOpenAddExpense}
              onNavigate={setActiveScreen}
            />
          )}

          {activeScreen === 'expenses' && (
            <ExpenseTracker
              expenses={expenses}
              currency={settings.currency}
              onAddExpense={handleOpenAddExpense}
              onEditExpense={handleOpenEditExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          )}

          {activeScreen === 'analytics' && (
            <SpendingAnalytics
              expenses={expenses}
              totalExpenses={totalExpenses}
              categoryBreakdown={categoryBreakdown}
              currency={settings.currency}
              onNavigate={setActiveScreen}
            />
          )}

          {activeScreen === 'essentials' && (
            <EssentialsPlanner
              essentials={essentials}
              currency={settings.currency}
              onAddEssential={handleAddEssential}
              onUpdateEssential={handleUpdateEssential}
              onDeleteEssential={handleDeleteEssential}
              onTogglePurchased={handleToggleEssentialPurchased}
            />
          )}

          {activeScreen === 'affordability' && (
            <AffordabilityChecker
              settings={settings}
              totalExpenses={totalExpenses}
              remainingBalance={remainingBalance}
              essentials={essentials}
            />
          )}

          {activeScreen === 'budget' && (
            <BudgetSettings
              settings={settings}
              totalExpenses={totalExpenses}
              remainingBalance={remainingBalance}
              expenseCount={expenses.length}
              onSaveSettings={handleSaveSettings}
              onResetMonthlyExpenses={handleResetMonthlyExpenses}
              onRestoreSampleData={handleRestoreSampleData}
            />
          )}

          {activeScreen === 'profile' && (
            <ProfileSettings
              settings={settings}
              userEmail={session.email}
              onSaveSettings={handleSaveSettings}
              onLogout={handleLogout}
            />
          )}
        </div>
      </main>

      {/* Add / Edit Expense Modal */}
      <ExpenseForm
        isOpen={isExpenseModalOpen}
        onClose={() => {
          setIsExpenseModalOpen(false);
          setEditingExpense(null);
        }}
        onSubmit={handleSaveExpense}
        editingExpense={editingExpense}
        currency={settings.currency}
      />

      {/* Floating Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 rounded-xl bg-[#254C3A] text-white text-xs sm:text-sm font-medium px-4 py-2.5 shadow-lg border border-white/10">
          <CheckCircle2 className="w-4 h-4 text-[#E9D38A] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
