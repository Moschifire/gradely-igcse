// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                gradely: {
                    50: '#F0F6FF',
                    100: '#E0EDFF',
                    200: '#C7DDFF',
                    300: '#9EBEFF',
                    400: '#528BFF',
                    500: '#1463FF',
                    600: '#0C53E4',
                    700: '#0A42BA',
                    800: '#0B338D',
                    900: '#08142E',
                },
                accent: {
                    400: '#FFB800',
                    500: '#FF9F0A',
                    600: '#E68600',
                },
            },
        },
    },
    plugins: [],
};

export default config;