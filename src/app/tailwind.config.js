/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            minWidth: {
                '100': '100px',
            },
            maxHeight: {
                '72': '18rem',
            },
            boxShadow: {
                'lg': '0 4px 20px rgba(0, 0, 0, 0.5)',
            },
        },
    },
    plugins: [],
}
