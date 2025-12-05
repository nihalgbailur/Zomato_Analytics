/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                zomato: {
                    red: '#E23744',
                    gray: '#1C1C1C',
                    yellow: '#FFC700',
                    green: '#00B857',
                    orange: '#FF8C00',
                    danger: '#D32F2F',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
