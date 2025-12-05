import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { storage, STORAGE_KEYS } from '../../services/storageService';
import { initAI } from '../../services/aiService';
import { useState, useEffect } from 'react';
import { Key, CheckCircle, AlertCircle } from 'lucide-react';

export const Settings = () => {
    const [apiKey, setApiKey] = useState('');
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadKey = async () => {
            const key = await storage.get(STORAGE_KEYS.API_KEY);
            if (key) setApiKey(key);
        };
        loadKey();
    }, []);

    const handleSave = async () => {
        if (!apiKey.trim()) {
            setError('Please enter a valid API key');
            return;
        }

        try {
            await storage.set(STORAGE_KEYS.API_KEY, apiKey);
            initAI(apiKey);
            setSaved(true);
            setError('');
            setTimeout(() => setSaved(false), 3000);
        } catch (err) {
            setError('Failed to save API key');
            console.error(err);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold mb-6">Settings</h2>

            <Card>
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                        <Key size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold">Euron API Configuration</h3>
                        <p className="text-sm text-gray-500">Required for AI Insights and recommendations</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
                        <input
                            type="password"
                            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zomato-red/20 font-mono text-sm"
                            placeholder="sk-..."
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                        <Button onClick={handleSave} disabled={saved}>
                            {saved ? (
                                <>
                                    <CheckCircle size={18} />
                                    Saved Successfully
                                </>
                            ) : 'Save Configuration'}
                        </Button>

                        {error && (
                            <div className="text-red-500 text-sm flex items-center gap-2">
                                <AlertCircle size={16} />
                                {error}
                            </div>
                        )}
                    </div>
                </div>
            </Card>

            <div className="text-center text-gray-400 text-sm mt-8">
                <p>Zomato Analytics Extension v1.0.0</p>
            </div>
        </div>
    );
};
