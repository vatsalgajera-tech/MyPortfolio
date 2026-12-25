/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        serif: ['"Instrument Serif"', 'serif'],
      },
      colors: {
        bg: 'var(--bg-0)',
        surface: 'var(--surface)',
        fg: 'var(--txt)',
        muted: 'var(--muted)',
        dim: 'var(--dim)',
        line: 'var(--line)',
        'line-strong': 'var(--line-strong)',
        ember: 'var(--accent)',
        'ember-2': 'var(--accent-2)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
