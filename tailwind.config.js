/** @type {import('tailwindcss').Config} */
export default {
content: [
'./index.html',
'./src/**/*.{vue,js,ts,jsx,tsx}',
],
theme: {
extend: {
colors: {
brand: {
50: '#faf7f2',
100: '#f3ece0',
200: '#e7d8bf',
300: '#d9c29b',
400: '#c7a971',
500: '#b08e4c',
600: '#946f34',
700: '#775528',
800: '#5e4321',
900: '#4f381d',
},
},
boxShadow: {
soft: '0 10px 30px rgba(0,0,0,0.06)'
}
},
},
plugins: [
require('@tailwindcss/forms'),
require('@tailwindcss/line-clamp'),
],
}