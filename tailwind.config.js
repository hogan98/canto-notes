import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                primary: {
                    50:  '#fff4f4',
                    100: '#ffe1e1',
                    200: '#ffb9b9',
                    300: '#ff8a8a',
                    400: '#f04d4d',
                    500: '#d91818',
                    600: '#B3000D', // main header red
                    700: '#8C000A', // dark red
                    800: '#660007',
                    900: '#3f0004',
                },
                accent: {
                    gold: '#D4A017',   // icon + button gold
                },
                neutral: {
                    cream: '#FFF8E8',  // background
                    softwhite: '#FFF5EB', // text white
                }
            }
        },
    },

    plugins: [forms],
};
