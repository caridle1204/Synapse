import React from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'primary' | 'accent' | 'emerald';
}

export const MetricCard: React.FC<MetricCardProps> = ({ label, value, subValue, trend, color = 'primary' }) => {
  const colorClasses = {
    primary: 'text-primary-400',
    accent: 'text-accent-400',
    emerald: 'text-emerald-400',
  };

  return (
    <div className="glass-panel p-4 rounded-xl flex flex-col items-start justify-between min-h-[100px]">
      <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</span>
      <div className="mt-2">
        <span className={`text-3xl font-bold font-mono ${colorClasses[color]}`}>
          {value}
        </span>
        {subValue && (
          <span className="ml-2 text-xs text-slate-500">{subValue}</span>
        )}
      </div>
    </div>
  );
};