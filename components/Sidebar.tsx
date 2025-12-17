import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Settings, 
  LogOut,
  Clock,
  StopCircle
} from 'lucide-react';
import { CURRENT_USER } from '../constants';

interface SidebarProps {
  activeTab: string;
  setTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setTab }) => {
  const [isClockedIn, setIsClockedIn] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Panel de Control', icon: LayoutDashboard },
    { id: 'schedule', label: 'Horarios', icon: CalendarDays },
    { id: 'settings', label: 'Configuración', icon: Settings },
  ];

  return (
    <div className="w-20 lg:w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between h-screen fixed left-0 top-0 z-50 transition-all duration-300">
      {/* Logo Area */}
      <div className="p-6 flex items-center justify-center lg:justify-start gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
          <Clock className="text-white" size={24} />
        </div>
        <div className="hidden lg:block">
          <h1 className="text-xl font-bold text-white tracking-tight">EduTime<span className="text-blue-500">Pro</span></h1>
          <p className="text-xs text-slate-500 font-medium">Gestión Académica</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 py-6 overflow-y-auto">
        {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative
                  ${isActive 
                    ? 'bg-blue-600/10 text-blue-500' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
              >
                {isActive && <div className="absolute left-0 w-1 h-8 bg-blue-500 rounded-r-full"></div>}
                <Icon size={22} className={isActive ? 'text-blue-500' : 'text-slate-400 group-hover:text-white'} />
                <span className={`hidden lg:block font-medium ${isActive ? 'font-semibold' : ''}`}>{item.label}</span>
              </button>
            )
        })}
      </nav>

      {/* Clock In / User Profile */}
      <div className="p-4 space-y-4 bg-slate-950/30">
        
        {/* Timer Button */}
        <button 
          onClick={() => setIsClockedIn(!isClockedIn)}
          className={`w-full flex items-center justify-center lg:justify-between p-4 rounded-2xl transition-all shadow-lg
            ${isClockedIn 
              ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/50' 
              : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:shadow-blue-500/20'
            }`}
        >
          <div className="flex items-center gap-3">
             <div className={`p-2 rounded-lg ${isClockedIn ? 'bg-amber-500 text-white' : 'bg-white/20 text-white'}`}>
                {isClockedIn ? <StopCircle size={20} /> : <Clock size={20} />}
             </div>
             <div className="hidden lg:block text-left">
               <p className={`text-xs font-semibold uppercase ${isClockedIn ? 'text-amber-500' : 'text-blue-100'}`}>
                 Estado Actual
               </p>
               <p className="text-lg font-bold text-white font-mono">
                 {isClockedIn ? 'ENTRADA' : 'SALIDA'}
               </p>
             </div>
          </div>
        </button>

        {/* User Mini Profile */}
        <div className="flex items-center gap-3 px-2 pt-2 border-t border-slate-800">
          <img 
            src={CURRENT_USER.avatarUrl} 
            alt="User" 
            className="w-10 h-10 rounded-full border-2 border-slate-700" 
          />
          <div className="hidden lg:block flex-1 overflow-hidden">
            <p className="text-sm font-bold text-white truncate">{CURRENT_USER.name}</p>
            <p className="text-xs text-slate-500 truncate">{CURRENT_USER.role}</p>
          </div>
          <button className="hidden lg:block p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;