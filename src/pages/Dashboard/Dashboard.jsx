import { Card } from '../../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Calendar, TrendingUp, IndianRupee, Clock } from 'lucide-react';

const spendingData = [
    { name: 'Jan', amount: 2400 },
    { name: 'Feb', amount: 1398 },
    { name: 'Mar', amount: 9800 },
    { name: 'Apr', amount: 3908 },
    { name: 'May', amount: 4800 },
    { name: 'Jun', amount: 3800 },
];

export const Dashboard = () => {
    return (
        <div className="p-8 space-y-8 h-full overflow-y-auto pb-24">
            {/* Hero Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-zomato-red to-red-600 text-white border-none relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-red-100 font-medium text-xs flex items-center gap-1"><Clock size={12} /> Monthly Spent</p>
                        <h2 className="text-2xl font-bold mt-1">₹4,800</h2>
                        <p className="text-red-100 text-xs mt-2 bg-white/20 px-1.5 py-0.5 rounded inline-block">
                            +12% vs last mo
                        </p>
                    </div>
                    <IndianRupee className="absolute -bottom-4 -right-4 text-white/10 w-24 h-24" />
                </Card>

                <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
                    <p className="text-gray-500 font-medium text-xs flex items-center gap-1"><Calendar size={12} /> Yearly Spent</p>
                    <h2 className="text-2xl font-bold mt-1 text-gray-800 dark:text-white">₹52,400</h2>
                    <p className="text-gray-400 text-xs mt-2">2024</p>
                </Card>

                <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
                    <p className="text-gray-500 font-medium text-xs flex items-center gap-1"><TrendingUp size={12} /> Total Lifetime</p>
                    <h2 className="text-2xl font-bold mt-1 text-gray-800 dark:text-white">₹1,42,000</h2>
                    <p className="text-gray-400 text-xs mt-2">Since 2021</p>
                </Card>

                <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
                    <p className="text-gray-500 font-medium text-xs">Orders</p>
                    <h2 className="text-2xl font-bold mt-1 text-gray-800 dark:text-white">86</h2>
                    <p className="text-green-500 text-xs mt-2 font-medium">Avg ₹342</p>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">Spending Trend (6 Months)</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={spendingData}>
                                <defs>
                                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#E23744" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#E23744" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="amount" stroke="#E23744" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">Top Categories</h3>
                    <div className="space-y-5">
                        {['Biryani', 'Pizza', 'Desserts', 'Healthy'].map((cuisine, idx) => (
                            <div key={cuisine} className="flex items-center gap-3">
                                <div className="w-full">
                                    <div className="flex justify-between mb-1.5">
                                        <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">{cuisine}</span>
                                        <span className="text-gray-500 text-xs">{40 - idx * 8}%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5">
                                        <div className="bg-zomato-red rounded-full h-1.5" style={{ width: `${40 - idx * 8}%`, opacity: 1 - idx * 0.1 }}></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};
