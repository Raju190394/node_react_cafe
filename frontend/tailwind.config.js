/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#D2691E', // Chocolate
                secondary: '#8B4513', // SaddleBrown
                accent: '#F4A460', // SandyBrown
                background: '#FFF8DC', // Cornsilk
                text: '#3E2723' // Dark Brown
            }
        },
    },
    plugins: [],
}
