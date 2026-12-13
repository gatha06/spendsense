import React from 'react';

const TONE_CLASSES = {
  forest: {
    card: 'bg-[#254C3A] text-white border-[#254C3A]',
    label: 'text-[#CFE0D5]',
    value: 'text-white',
    subtext: 'text-[#E9D38A]',
    iconWrap: 'bg-white/10 text-[#E9D38A]',
  },
  default: {
    card: 'bg-white text-[#1E2B24] border-[#E6E3D8]',
    label: 'text-[#5A6E62]',
    value: 'text-[#1E2B24]',
    subtext: 'text-[#78977D]',
    iconWrap: 'bg-[#EAF1EC] text-[#254C3A]',
  },
  butter: {
    card: 'bg-white text-[#1E2B24] border-[#E6E3D8]',
    label: 'text-[#5A6E62]',
    value: 'text-[#1E2B24]',
    subtext: 'text-[#876719]',
    iconWrap: 'bg-[#FCF6E2] text-[#876719]',
  },
  danger: {
    card: 'bg-white text-[#1E2B24] border-rose-200',
    label: 'text-[#5A6E62]',
    value: 'text-rose-600',
    subtext: 'text-rose-500',
    iconWrap: 'bg-rose-50 text-rose-600',
  },
};

export default function SummaryCard({
  title,
  value,
  subtext,
  icon: Icon,
  tone = 'default',
  badge,
}) {
  const styles = TONE_CLASSES[tone] || TONE_CLASSES.default;

  return (
    <div
      className={`rounded-2xl border p-5 shadow-card hover:shadow-card-hover transition-all duration-200 ${styles.card}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={`text-xs font-medium uppercase tracking-wider ${styles.label}`}>
            {title}
          </p>
          <p className={`mt-2 text-2xl sm:text-[26px] font-bold tracking-tight tabular-nums ${styles.value}`}>
            {value}
          </p>
        </div>

        {Icon && (
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${styles.iconWrap}`}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {(subtext || badge) && (
        <div className="mt-3 pt-3 border-t border-current/10 flex items-center justify-between gap-2 text-xs">
          <span className={`font-medium truncate ${styles.subtext}`}>{subtext}</span>
          {badge && (
            <span className="shrink-0 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#E9D38A]/30 text-current">
              {badge}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
