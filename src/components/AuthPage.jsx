import React, { useState } from 'react';
import {
  Leaf,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react';

export default function AuthPage({
  initialMode = 'login',
  onBack,
  onLogin,
  onSignup,
}) {
  const [mode, setMode] = useState(initialMode); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    password: '',
    academicInfo: '',
    monthlyAllowance: '15000',
    includeSampleData: false,
  });
  const [error, setError] = useState('');

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const cleanEmail = formState.email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!formState.password || formState.password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    if (mode === 'signup') {
      if (!formState.name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      const allowance = parseFloat(formState.monthlyAllowance);
      if (Number.isNaN(allowance) || allowance <= 0) {
        setError('Please enter a valid monthly allowance in ₹ greater than 0.');
        return;
      }

      const result = onSignup({
        name: formState.name.trim(),
        email: cleanEmail,
        password: formState.password,
        academicInfo: formState.academicInfo.trim() || 'Student',
        monthlyAllowance: Math.round(allowance),
        includeSampleData: formState.includeSampleData,
      });

      if (result?.error) {
        setError(result.error);
      }
    } else {
      const result = onLogin({
        email: cleanEmail,
        password: formState.password,
      });

      if (result?.error) {
        setError(result.error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#1E2B24] flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="max-w-md w-full mx-auto space-y-6">
        {/* Top Back Link & Logo */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#54675B] hover:text-[#254C3A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#254C3A] flex items-center justify-center">
              <Leaf className="w-4 h-4 text-[#E9D38A]" />
            </div>
            <span className="text-base font-bold text-[#254C3A]">SpendSense</span>
          </div>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl border border-[#E6E3D8] p-6 sm:p-8 shadow-card-hover space-y-6">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#FAF9F4] border border-[#EAE6DA]">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`py-2 rounded-lg text-sm font-semibold transition-all ${
                mode === 'login'
                  ? 'bg-[#254C3A] text-white shadow-xs'
                  : 'text-[#5A6E62] hover:text-[#254C3A]'
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`py-2 rounded-lg text-sm font-semibold transition-all ${
                mode === 'signup'
                  ? 'bg-[#254C3A] text-white shadow-xs'
                  : 'text-[#5A6E62] hover:text-[#254C3A]'
              }`}
            >
              Create Account
            </button>
          </div>

          <div>
            <h1 className="text-xl font-bold text-[#1E2B24]">
              {mode === 'login'
                ? 'Log in to your account'
                : 'Create your student account'}
            </h1>
            <p className="text-xs text-[#78977D] mt-1">
              {mode === 'login'
                ? 'Enter your email and password to manage your monthly ₹ expenses.'
                : 'Enter your details and monthly ₹ allowance to start tracking your own expenses.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm text-[#1E2B24] placeholder:text-[#9CB0A1] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                placeholder="you@example.com"
                value={formState.email}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm text-[#1E2B24] placeholder:text-[#9CB0A1] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="At least 4 characters"
                  value={formState.password}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, password: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#DFDDD2] pl-3.5 pr-10 py-2.5 text-sm text-[#1E2B24] placeholder:text-[#9CB0A1] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78977D] hover:text-[#254C3A]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="auth-course"
                      className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
                    >
                      Course / Year
                    </label>
                    <input
                      id="auth-course"
                      type="text"
                      placeholder="e.g., B.Tech · Year 2"
                      value={formState.academicInfo}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          academicInfo: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm text-[#1E2B24] placeholder:text-[#9CB0A1] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="auth-allowance"
                      className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
                    >
                      Monthly Allowance (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#78977D]">
                        ₹
                      </span>
                      <input
                        id="auth-allowance"
                        type="number"
                        min="0"
                        step="any"
                        value={formState.monthlyAllowance}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            monthlyAllowance: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[#DFDDD2] pl-8 pr-3.5 py-2.5 text-sm tabular-nums text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
                      />
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-[#5A6E62] cursor-pointer select-none pt-1">
                  <input
                    type="checkbox"
                    checked={formState.includeSampleData}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        includeSampleData: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 rounded border-[#DFDDD2] text-[#254C3A] focus:ring-[#254C3A]"
                  />
                  <span>Include sample ₹ expenses to explore (optional)</span>
                </label>
              </>
            )}

            {error && (
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold py-3 px-4 shadow-sm transition-all active:scale-[0.99]"
            >
              <span>
                {mode === 'login' ? 'Log In to My Account' : 'Create My Account'}
              </span>
              <ArrowRight className="w-4 h-4 text-[#E9D38A]" />
            </button>
          </form>

          {/* Footer Switch Link */}
          <div className="pt-4 border-t border-[#F0EDE3] text-center space-y-2">
            <p className="text-xs text-[#5A6E62]">
              {mode === 'login' ? (
                <>
                  Don&apos;t have an account yet?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-semibold text-[#254C3A] hover:underline underline-offset-2"
                  >
                    Create one now
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-semibold text-[#254C3A] hover:underline underline-offset-2"
                  >
                    Log in instead
                  </button>
                </>
              )}
            </p>
            <p className="text-[11px] text-[#78977D]">
              Your account and expenses are saved privately in your browser.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
