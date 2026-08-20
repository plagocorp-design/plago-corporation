/** @type {import('tailwindcss').Config} */
// Tokens derivados del CSS compilado del sitio publicado (assets/index-S2Dxk7cr.css)
// y verificados en vivo inyectando clases en el DOM de plago.co.
//
// OJO: en la versión publicada `bg-neon-dark` ya NO existe (devuelve transparente);
// todo migró a `bg-black`. Aquí lo definimos como #000000 para que los componentes
// heredados de febrero rindan exactamente igual que la web publicada.
export default {
  content: ['./index.html', './App.tsx', './index.tsx', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        spartan: ['"League Spartan"', 'sans-serif'],
      },
      colors: {
        neon: {
          red: '#ff0033',
          dark: '#000000',
          charcoal: '#121212',
          silver: '#C0C0C0',
        },
      },
      boxShadow: {
        neon: '0 0 20px rgba(255, 0, 51, 0.4)',
        'neon-strong': '0 0 30px rgba(255, 0, 51, 0.6)',
      },
      animation: {
        'spin-slow': 'spin 6s linear infinite',
      },
    },
  },
  plugins: [],
};
