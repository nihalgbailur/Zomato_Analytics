export const STORAGE_KEYS = {
    API_KEY: 'zomato_ext_api_key',
    USER_DATA: 'zomato_ext_user_data',
    BUDGET: 'zomato_ext_budget',
};

// Wrapper for storage to support both Chrome Extension context and local dev
export const storage = {
    get: async (key) => {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
            const result = await chrome.storage.local.get([key]);
            return result[key];
        }
        return localStorage.getItem(key);
    },

    set: async (key, value) => {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
            await chrome.storage.local.set({ [key]: value });
        } else {
            localStorage.setItem(key, value);
        }
    },

    remove: async (key) => {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
            await chrome.storage.local.remove([key]);
        } else {
            localStorage.removeItem(key);
        }
    }
};
