import React, { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from './src/firebase';
import { useAuth } from './src/hooks/useAuth';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ScheduleView from './components/ScheduleView';
import SettingsView from './components/SettingsView';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user, loading, isAuthorized, error } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'schedule':
        return <ScheduleView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <Dashboard />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <Loader2 className="h-10 w-10 text-blue-500 animate-spin" />
      </div>
    );
  }

  // If not logged in, OR logged in but not authorized (with error)
  if (!user || !isAuthorized) {
    return (
      <LoginPage
        onSuccess={() => { }} // Hook handles state update
        onError={(msg) => console.error(msg)}
        error={error}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-blue-500/30">
      <Sidebar activeTab={activeTab} setTab={setActiveTab} />

      <main className="pl-20 lg:pl-64 min-h-screen transition-all duration-300">
        <div className="max-w-[1600px] mx-auto min-h-screen flex flex-col">
          {/* Mobile Header */}
          <div className="lg:hidden h-16 bg-slate-900 border-b border-slate-800 flex items-center px-6 justify-between sticky top-0 z-40">
            <span className="font-bold text-lg">EduTime<span className="text-blue-500">Pro</span></span>
          </div>

          {/* Header with Logout */}
          <div className="flex justify-end p-4 items-center gap-4">
            <div className="text-sm text-slate-400">
              Hola, <span className="text-slate-200 font-medium">{user.displayName}</span>
            </div>
            <button onClick={handleLogout} className="text-sm text-slate-400 hover:text-white transition-colors bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-full">
              Cerrar Sesión
            </button>
          </div>

          {/* Dynamic Content */}
          <div className="flex-1 overflow-hidden">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;