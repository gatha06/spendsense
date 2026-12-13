import React, { useState, useEffect } from 'react';
import { User, Save, LogOut, Check } from 'lucide-react';

function getInitials(name = '') {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'SS'
  );
}

export default function ProfileSettings({
  settings,
  userEmail,
  onSaveSettings,
  onLogout,
}) {
  const [userName, setUserName] = useState(settings.userName);
  const [academicInfo, setAcademicInfo] = useState(settings.academicInfo);
  const [error, setError] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setUserName(settings.userName);
    setAcademicInfo(settings.academicInfo);
  }, [settings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userName.trim()) {
      setError('Please enter your display name.');
      return;
    }

    setError('');
    onSaveSettings({
      ...settings,
      userName: userName.trim(),
      academicInfo: academicInfo.trim() || 'Student',
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E2B24]">
          Student Profile
        </h1>
        <p className="text-sm text-[#5A6E62] mt-1">
          Manage your personal details and session.
        </p>
      </div>

      {/* Profile Summary Banner */}
      <div className="bg-white rounded-2xl border border-[#E6E3D8] p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#E9D38A] text-[#254C3A] font-bold text-lg flex items-center justify-center shrink-0">
            {getInitials(settings.userName)}
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#1E2B24]">{settings.userName}</h2>
            <p className="text-xs text-[#78977D] mt-0.5">{settings.academicInfo}</p>
            {userEmail && (
              <p className="text-xs font-medium text-[#5A6E62] mt-1">{userEmail}</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFDDD2] bg-[#FAF9F4] hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-[#254C3A] text-xs font-semibold px-4 py-2.5 transition-colors self-start sm:self-center"
        >
          <LogOut className="w-4 h-4" />
          Log Out
        </button>
      </div>

      {/* Edit Profile Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-[#E6E3D8] p-6 shadow-card space-y-5"
      >
        <div className="flex items-center gap-2 pb-3 border-b border-[#F0EDE3]">
          <User className="w-4 h-4 text-[#254C3A]" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#254C3A]">
            Profile Details
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="prof-name"
              className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
            >
              Full Name
            </label>
            <input
              id="prof-name"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
            />
          </div>

          <div>
            <label
              htmlFor="prof-academic"
              className="block text-xs font-semibold text-[#3C4F43] mb-1.5"
            >
              Course / Year
            </label>
            <input
              id="prof-academic"
              type="text"
              placeholder="e.g., B.Tech CSE · Year 2"
              value={academicInfo}
              onChange={(e) => setAcademicInfo(e.target.value)}
              className="w-full rounded-xl border border-[#DFDDD2] px-3.5 py-2.5 text-sm text-[#1E2B24] focus:border-[#254C3A] focus:outline-none focus:ring-2 focus:ring-[#254C3A]/15"
            />
          </div>
        </div>

        {error && (
          <p className="text-xs font-medium text-rose-600 bg-rose-50 px-3 py-2 rounded-xl">
            {error}
          </p>
        )}

        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EDE3]">
          {savedBanner ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#254C3A]">
              <Check className="w-4 h-4" />
              Profile saved
            </span>
          ) : (
            <span className="text-xs text-[#78977D]">
              Saved locally in your browser
            </span>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#254C3A] hover:bg-[#1B382A] text-white text-sm font-semibold px-5 py-2.5 shadow-sm transition-all"
          >
            <Save className="w-4 h-4 text-[#E9D38A]" />
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
}
