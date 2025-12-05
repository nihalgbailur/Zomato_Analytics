import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { AIInsights } from './pages/AIInsights/AIInsights';
import { Settings } from './pages/Settings/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-[#fafbfc] dark:bg-black font-sans text-gray-900">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 h-screen overflow-hidden relative">
        <div className="absolute inset-0 bg-zomato-red/5 pointer-events-none rounded-tl-3xl z-0" />

        <div className="relative z-10 h-full overflow-y-auto">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'ai-insights' && <AIInsights />}
          {activeTab === 'budget' && <div className="p-8"><h2 className="text-2xl font-bold">Budget (Coming Soon)</h2></div>}
          {activeTab === 'settings' && <Settings />}
        </div>
      </main>
    </div>
  );
}

export default App;
