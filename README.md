
# 🍔 Zomato Analytics & AI Insights
> **Unlock deep insights into your food habits with AI-powered analytics.**

![Dashboard Preview](assets/dashboard_preview.png)

## 🚀 Overview
**Zomato Analytics** is a premium Chrome Extension that transforms your order history into actionable insights. Built with a stunning **Glassmorphism UI** and powered by **Euron AI**, it helps you track spending, visualize trends, and make smarter food choices.

### ✨ Key Features
- 📊 **Interactive Dashboard**: Visualize your monthly and yearly spending with beautiful charts.
- 🤖 **AI-Powered Insights**: Chat with your data using the `Euron` AI model. Ask "How much did I spend on Biryani this year?" and get instant answers.
- 💰 **Budget Management**: Set monthly limits and track your progress (Coming Soon).
- 🏆 **Top Cuisines**: See exactly where your money goes with category breakdowns.
- 🔒 **Privacy First**: Your data stays local. We scrape your history securely and only process it for you.

---

## 📸 Visual Tour

| **Smart Dashboard** | **AI Companion** |
|:---:|:---:|
| ![Dashboard](assets/dashboard_preview.png) <br> *Track spending trends & top categories* | ![AI Chat](assets/ai_chat_preview.png) <br> *Get personalized food insights instantly* |

---

## 🛠️ Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/nihalgbailur/Zomato_Analytics.git
    cd Zomato_Analytics
    ```
2.  **Install Dependencies**
    ```bash
    npm install
    ```
3.  **Build the Extension**
    ```bash
    npm run build
    ```
4.  **Load in Chrome**
    - Open `chrome://extensions`
    - Enable **Developer Mode** (top right toggle)
    - Click **Load unpacked**
    - Select the `dist` folder from your project directory.

---

## ⚙️ Configuration (AI Features)
To enable the AI Chat features, you need a Euron API Key.

1.  Open the extension and click on the **Settings** (Gear Icon) tab.
2.  Paste your **Euron API Key**.
3.  Click **Save**. You're ready to chat!

---

## 🏗️ Tech Stack
- **Frontend**: React 18, Vite
- **Styling**: TailwindCSS (Custom Glassmorphism Design System)
- **Charts**: Recharts
- **AI Integration**: Euron SDK (`euri`)
- **Build Tool**: CRXJS (Chrome Extension HMR)

---

## 🤝 Contributing
Contributions are welcome! Please fork the repo and submit a Pull Request.

---

<p align="center">
  Made with ❤️ for Foodies
</p>
