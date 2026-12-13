import React from 'react';
import {
  Leaf,
  ArrowRight,
  Wallet,
  Receipt,
  CheckSquare,
  Scale,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Wallet,
    title: 'Monthly Allowance Pulse',
    description:
      'See your ₹ allowance, total expenses, remaining balance, and daily safe spend at a single glance.',
  },
  {
    icon: Receipt,
    title: 'Needs vs. Wants Tracking',
    description:
      'Categorise UPI, card, and cash transactions across Food, Travel, Academics, Hostel, and more.',
  },
  {
    icon: CheckSquare,
    title: 'Essentials Planner',
    description:
      'Plan upcoming textbooks, lab gear, and metro passes so must-have costs never catch you off guard.',
  },
  {
    icon: Scale,
    title: 'Instant Affordability Check',
    description:
      'Test any purchase before you pay to see whether it is Affordable, Consider Carefully, or Over Budget.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Create your student profile',
    description:
      'Sign up in seconds and set your monthly pocket money or stipend in Indian Rupees (₹).',
  },
  {
    step: '02',
    title: 'Log daily UPI & cash spends',
    description:
      'Tag purchases as Need or Want and watch your category chart and budget bar update live.',
  },
  {
    step: '03',
    title: 'Check before impulse buying',
    description:
      'Use the Affordability Checker and Essentials list to protect your month-end balance.',
  },
];

export default function LandingPage({ onOpenAuth }) {
  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#1E2B24] flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-[#FAF9F4]/90 backdrop-blur-md border-b border-[#E6E3D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#254C3A] flex items-center justify-center shadow-sm">
              <Leaf className="w-4 h-4 text-[#E9D38A]" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-[#254C3A] block leading-none">
                SpendSense
              </span>
              <span className="text-[11px] font-medium text-[#78977D] block mt-0.5">
                Student Budget Planner
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#54675B]">
            <a href="#features" className="hover:text-[#254C3A] transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#254C3A] transition-colors">
              How It Works
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-[#254C3A] hover:bg-[#EAF1EC] transition-colors"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold shadow-sm transition-all"
            >
              Get Started
              <ArrowRight className="w-4 h-4 text-[#E9D38A]" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EAF1EC] border border-[#C9DDD0] text-[#254C3A] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#78977D]" />
                <span>Designed for Students · Tracked in ₹ INR</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1E2B24] leading-[1.12]">
                Make your monthly allowance last all month—without the guesswork.
              </h1>

              <p className="text-base sm:text-lg text-[#5A6E62] leading-relaxed">
                SpendSense turns your hostel rent, canteen chai, UPI spends, and textbook
                plans into one calm, student-friendly workspace.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm sm:text-base font-semibold px-6 py-3 shadow-sm hover:shadow transition-all active:scale-[0.99]"
                >
                  Create Student Account
                  <ArrowRight className="w-4 h-4 text-[#E9D38A]" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-[#EAF1EC]/60 text-[#254C3A] border border-[#DFDDD2] text-sm sm:text-base font-semibold px-6 py-3 transition-all"
                >
                  Log In
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-[#5A6E62]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#254C3A]" />
                  100% private in your browser
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#254C3A]" />
                  No bank linking required
                </span>
              </div>
            </div>

            {/* Live Preview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white border border-[#E6E3D8] p-5 sm:p-6 shadow-card-hover space-y-5">
                <div className="flex items-center justify-between border-b border-[#F0EDE3] pb-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#78977D]">
                      Monthly Snapshot
                    </span>
                    <p className="text-lg font-bold text-[#1E2B24] mt-0.5">
                      Student Budget Overview
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#FCF6E2] text-[#876719] text-xs font-semibold border border-[#E9D38A]">
                    INR (₹)
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-[#254C3A] text-white p-4">
                    <span className="text-[11px] text-[#CFE0D5] font-medium block">
                      Allowance
                    </span>
                    <span className="text-base sm:text-lg font-bold tabular-nums mt-1 block">
                      ₹15,000
                    </span>
                  </div>
                  <div className="rounded-2xl bg-[#FAF9F4] border border-[#E6E3D8] p-4">
                    <span className="text-[11px] text-[#78977D] font-medium block">
                      Spent
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#1E2B24] tabular-nums mt-1 block">
                      ₹9,750
                    </span>
                  </div>
                  <div className="rounded-2xl bg-[#EAF1EC] border border-[#C9DDD0] p-4">
                    <span className="text-[11px] text-[#254C3A] font-medium block">
                      Balance
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#254C3A] tabular-nums mt-1 block">
                      ₹5,250
                    </span>
                  </div>
                </div>

                {/* Progress Preview */}
                <div className="rounded-2xl bg-[#FAF9F4] border border-[#EAE6DA] p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#4D6155]">Budget Utilisation</span>
                    <span className="text-[#254C3A] tabular-nums">65% used</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#E6E3D8] rounded-full overflow-hidden">
                    <div className="h-full w-[65%] bg-[#254C3A] rounded-full" />
                  </div>
                </div>

                {/* Affordability Preview */}
                <div className="rounded-2xl bg-[#EAF1EC]/70 border border-[#C9DDD0] p-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5A6E62] block">
                      Affordability Check · Rain Jacket
                    </span>
                    <p className="text-sm font-bold text-[#254C3A] mt-0.5">
                      Affordable — ₹3,951 left after purchase
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-xl bg-[#254C3A] text-[#E9D38A] text-xs font-bold tabular-nums shrink-0">
                    ₹1,299
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="bg-white border-y border-[#E6E3D8] py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#78977D]">
                Everything you need
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E2B24] mt-1">
                Built like a student productivity tool, not a boring bank app.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl bg-[#FAF9F4] border border-[#E6E3D8] p-5 hover:border-[#78977D] hover:shadow-card transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#EAF1EC] text-[#254C3A] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#1E2B24]">{feature.title}</h3>
                    <p className="text-sm text-[#5A6E62] mt-1.5 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#78977D]">
                Simple Workflow
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E2B24] mt-1">
                Ready in under a minute.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#254C3A] hover:underline underline-offset-4"
            >
              Launch your dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-[#E6E3D8] p-6 shadow-card"
              >
                <span className="inline-block px-2.5 py-1 rounded-lg bg-[#FCF6E2] text-[#876719] text-xs font-bold tabular-nums mb-4">
                  Step {item.step}
                </span>
                <h3 className="text-base font-bold text-[#1E2B24]">{item.title}</h3>
                <p className="text-sm text-[#5A6E62] mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E6E3D8] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#78977D]">
          <div className="flex items-center gap-2 font-semibold text-[#254C3A]">
            <Leaf className="w-4 h-4 text-[#78977D]" />
            <span>SpendSense</span>
          </div>
          <p>Student Budgeting &amp; Expense Management · Local-first in your browser</p>
        </div>
      </footer>
    </div>
  );
}
