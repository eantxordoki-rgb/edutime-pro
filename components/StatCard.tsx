import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  subValue?: string;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  colorClass?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subValue, trend, trendUp, icon: Icon, colorClass = "text-blue-500" }) => {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-lg relative overflow-hidden group">
      <div className="flex justify-between items-start z-10 relative">
        <div>
          <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
          {(subValue || trend) && (
            <div className="flex items-center gap-2 text-sm">
              {subValue && <span className="text-slate-400">{subValue}</span>}
              {trend && (
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${trendUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                  {trend}
                </span>
              )}
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl bg-slate-700/50 ${colorClass}`}>
          <Icon size={24} />
        </div>
      </div>
      {/* Decorative background glow */}
      <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-10 blur-2xl group-hover:opacity-20 transition-opacity duration-500 bg-current ${colorClass}`}></div>
    </div>
  );
};

export default StatCard;