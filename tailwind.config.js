/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'soft-beige': '#F5E6D3',
                'ivory': '#FFFFF0',
                'blush-pink': '#FFD1DC',
                'muted-blue': '#B0C4DE',
                'off-white': '#FAF9F6',
                'pastel-green': '#C1E1C1',
                'pastel-purple': '#Dcd0ff',
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
