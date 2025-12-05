import { EuriClient } from 'euri';
import { storage, STORAGE_KEYS } from './storageService';

// Initialize client
let client = null;

// Try to auto-initialize on module load (async)
(async () => {
    const savedKey = await storage.get(STORAGE_KEYS.API_KEY);
    if (savedKey) initAI(savedKey);
})();

export const initAI = (apiKey) => {
    if (!apiKey) return;
    client = new EuriClient({
        apiKey: apiKey
    });
};

export const generateInsight = async (prompt) => {
    // If client is null, try to load key one last time quickly
    if (!client) {
        const savedKey = await storage.get(STORAGE_KEYS.API_KEY);
        if (savedKey) initAI(savedKey);
    }

    if (!client) {
        // Mock response for demo
        return new Promise(resolve => {
            setTimeout(() => {
                resolve("This is a simulated insight. Value of orders this week: ₹1,200. Please configure your Euron API Key in Settings for real-time analysis.");
            }, 1000);
        });
    }

    try {
        const response = await client.createChatCompletion({
            model: "gpt-4.1-nano",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7
        });
        return response.choices[0].message.content;
    } catch (error) {
        console.error("AI Error:", error);
        return "Error connecting to AI service. Please check your API key in Settings.";
    }
};
