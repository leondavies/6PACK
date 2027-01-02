/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#161616',
        // True neutrals: Tailwind's default grays are blue-tinted.
        gray: {
          50: '#f7f7f6',
          100: '#efefed',
          200: '#dededb',
          300: '#c4c4c0',
          400: '#94948f',
          500: '#6b6b67',
          600: '#525250',
          700: '#3b3b39',
          800: '#262625',
          900: '#161616',
          950: '#0c0c0c',
        },
        // Brand red. Use it for the brand, links and hover, not for health
        // results, where it reads as a warning.
        primary: {
          50: '#fdf2f1',
          100: '#fbe0de',
          200: '#f5bdb9',
          300: '#ec8f89',
          400: '#de5750',
          500: '#d3302b',
          600: '#c4201d',
          700: '#a31815',
          800: '#821411',
          900: '#64110f',
        },
      },
      borderRadius: {
        DEFAULT: '2px',
        md: '2px',
        lg: '3px',
        xl: '3px',
        '2xl': '3px',
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'Arial', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': '#2b2b2a',
            '--tw-prose-headings': '#161616',
            '--tw-prose-bold': '#161616',
            '--tw-prose-bullets': '#161616',
            '--tw-prose-counters': '#161616',
            '--tw-prose-quote-borders': '#c4201d',
            a: {
              color: '#161616',
              fontWeight: '500',
              textDecorationColor: '#c4201d',
              textDecorationThickness: '2px',
              textUnderlineOffset: '3px',
              '&:hover': { color: '#a31815' },
            },
            'h1, h2, h3, h4': { fontStretch: '80%', fontWeight: '800', letterSpacing: '-0.005em', lineHeight: '1.15' },
            'blockquote p:first-of-type::before': { content: 'none' },
            'blockquote p:last-of-type::after': { content: 'none' },
            blockquote: { fontStyle: 'normal' },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
