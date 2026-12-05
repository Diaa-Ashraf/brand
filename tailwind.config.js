import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.js',
        './public/assets/**/*.js',
    ],

    theme: {
        extend: {
            colors: {
                // Atelier fashion palette: Terracotta primary + Olive secondary + Sand accent + Cream surface + Warm Charcoal ink
                primary: {
                    50: '#FDF5F2',
                    100: '#FAE7E0',
                    200: '#F4CBC0',
                    300: '#EAA491',
                    400: '#D8775A',
                    500: '#C55E3D',
                    600: '#B5502F',
                    700: '#9A4124',
                    800: '#8A3A20',
                    900: '#6D2E1A',
                    DEFAULT: '#B5502F',
                    dark: '#8A3A20',
                    light: '#D8775A',
                },
                secondary: {
                    50: '#F4F6EE',
                    100: '#E5EAD8',
                    200: '#CBD5B3',
                    300: '#ABB988',
                    400: '#88995F',
                    500: '#5E6B3A',
                    600: '#4E5A2F',
                    700: '#3E4825',
                    800: '#31391E',
                    900: '#262C18',
                    DEFAULT: '#5E6B3A',
                },
                accent: {
                    50: '#FBF8F3',
                    100: '#F5EFE3',
                    200: '#EADCC4',
                    300: '#D9B98C',
                    400: '#CCA471',
                    500: '#B98D56',
                    600: '#9A7240',
                    700: '#785730',
                    DEFAULT: '#D9B98C',
                },
                canvas: {
                    base: '#F6F0E6',
                    subtle: '#EFE7DA',
                    dark: '#E3D7C5',
                },
                surface: {
                    card: '#FFFFFF',
                    base: '#FFFFFF',
                    hover: '#FAF6EE',
                    border: '#E3D7C5',
                    subtle: '#F6F0E6',
                    champagne: '#EFE7DA',
                },
                charcoal: {
                    heading: '#262220',
                    DEFAULT: '#3D3632',
                    secondary: '#59504A',
                    muted: '#6E655F',
                    light: '#9E938B',
                },
                // Legacy compatibility tokens mapped to Atelier palette
                gold: {
                    champagne: '#E3CAA5',
                    satin: '#D9B98C',
                    bronze: '#B98D56',
                    dark: '#785730',
                    DEFAULT: '#D9B98C',
                },
                obsidian: {
                    DEFAULT: '#262220',
                    secondary: '#59504A',
                    muted: '#6E655F',
                },
                espresso: {
                    main: '#262220',
                    secondary: '#59504A',
                    muted: '#6E655F',
                },
                emerald: {
                    wa: '#25D366',
                },
                rose: {
                    promo: '#B5502F',
                },
            },
            fontFamily: {
                sans: ['Cairo', 'Alexandria', 'Readex Pro', ...defaultTheme.fontFamily.sans],
                arabic: ['Cairo', 'Alexandria', 'Readex Pro', 'sans-serif'],
                display: ['Cairo', 'Alexandria', 'sans-serif'],
                royal: ['Cairo', 'serif'],
            },
            borderRadius: {
                card: '1rem',
                btn: '0.75rem',
                pill: '9999px',
            },
            boxShadow: {
                'card-soft': '0 2px 12px -2px rgba(38, 34, 32, 0.06), 0 4px 16px -2px rgba(181, 80, 47, 0.05)',
                'card-hover': '0 12px 28px -4px rgba(38, 34, 32, 0.12), 0 8px 16px -4px rgba(181, 80, 47, 0.08)',
                'maroon-glow': '0 4px 20px -2px rgba(181, 80, 47, 0.35)',
                'amber-glow': '0 4px 20px -2px rgba(217, 185, 140, 0.45)',
                'card-luxury': '0 4px 20px rgba(38, 34, 32, 0.05)',
                'gold-subtle': '0 4px 16px rgba(217, 185, 140, 0.25)',
            },
            keyframes: {
                'marquee-scroll': {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                'pulse-subtle': {
                    '0%, 100%': { transform: 'scale(1)', opacity: '1' },
                    '50%': { transform: 'scale(1.05)', opacity: '0.92' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-6px)' },
                },
                'glow-pulse': {
                    '0%, 100%': { transform: 'scale(1)', opacity: '1' },
                    '50%': { transform: 'scale(1.03)', opacity: '0.92' },
                },
                shimmer: {
                    '100%': { transform: 'translateX(100%)' },
                },
            },
            animation: {
                marquee: 'marquee-scroll 25s linear infinite',
                'pulse-subtle': 'pulse-subtle 2s infinite ease-in-out',
                float: 'float 3s ease-in-out infinite',
                glow: 'glow-pulse 2s infinite ease-in-out',
            },
        },
    },

    plugins: [forms({ strategy: 'class' })],
};
