import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Send, Bot, User } from 'lucide-react';
import { useState } from 'react';

export const AIInsights = () => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi! I\'m Euron. Ask me anything about your food spending or restaurant recommendations.' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages([...messages, { role: 'user', content: input }]);
        // Mock response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'assistant', content: 'This is a demo response. AI integration coming soon.' }]);
        }, 1000);
        setInput('');
    };

    return (
        <div className="p-8 h-screen flex flex-col gap-6">
            <Card className="flex-1 flex flex-col min-h-0">
                <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 
                ${msg.role === 'assistant' ? 'bg-zomato-red text-white' : 'bg-gray-200 text-gray-700'}`}>
                                {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                            </div>
                            <div className={`max-w-[80%] p-3 rounded-2xl text-sm 
                ${msg.role === 'assistant'
                                    ? 'bg-gray-100 text-gray-800 rounded-tl-none'
                                    : 'bg-zomato-red text-white rounded-tr-none'}`}>
                                {msg.content}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask Euron..."
                        className="flex-1 bg-gray-50 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-zomato-red/20"
                    />
                    <Button onClick={handleSend} className="rounded-xl w-10 h-10 p-0 !flex !items-center !justify-center">
                        <Send size={18} />
                    </Button>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-blue-50 border-blue-100">
                    <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                        <Bot size={16} /> Weekly Insight
                    </h4>
                    <p className="text-sm text-blue-600">You spent 15% less on Pizza this week compared to last month. Great job sticking to your budget!</p>
                </Card>
            </div>
        </div>
    );
};
