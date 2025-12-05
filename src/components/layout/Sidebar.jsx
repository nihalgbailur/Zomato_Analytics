import { LayoutDashboard, MessageSquare, Wallet, Settings, LogOut } from 'lucide-react';
import { useState } from 'react';

export const Sidebar = ({ activeTab, onTabChange }) => {
    const menuItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'ai-insights', icon: MessageSquare, label: 'AI Insights' },
        { id: 'budget', icon: Wallet, label: 'Budget' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="w-64 h-screen bg-white/90 dark:bg-black/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-800 flex flex-col p-6">
            <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 bg-zomato-red rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-zomato-red/30">
                    Z
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-zomato-red to-zomato-orange bg-clip-text text-transparent">
                    Analytics
                </h1>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
              ${activeTab === item.id
                                ? 'bg-zomato-red text-white shadow-lg shadow-zomato-red/30 scale-105'
                                : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5 hover:text-zomato-red'
                            }`}
                    >
                        <item.icon size={20} className={activeTab === item.id ? 'animate-pulse' : ''} />
                        <span className="font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-zomato-red hover:bg-red-50 transition-colors">
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};
