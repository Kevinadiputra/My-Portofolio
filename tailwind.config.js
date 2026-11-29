/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: '#0B0D12',
                secondary: '#11151E',
                tertiary: '#171C28',
                'tertiary-hover': '#1E2434',
                ink: '#F3F1EC',
                'ink-muted': '#B4B0A8',
                'ink-subtle': '#8A8780',
                accent: '#5CC9C1',
                'accent-hover': '#7CE0D9',
            },
            fontFamily: {
                display: ['var(--font-display)', 'system-ui', 'sans-serif'],
                body: ['var(--font-body)', 'system-ui', 'sans-serif'],
                mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
            },
        },
    },
    plugins: [],
};
