/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#245C36',
          50: '#F4F8F4',
          100: '#E6EFE7',
          200: '#CFDFD1',
          300: '#A4C3A9',
          400: '#6FA378',
          500: '#367C4B',
          600: '#245C36',
          700: '#1D4A2B',
          800: '#163821',
          900: '#0F2616',
        },
        brand: {
          primary: '#245C36',
          secondary: '#367C4B',
          accent: '#8DBF69',
          bg: '#F7F8F4',
          surface: '#FFFFFF',
          text: '#1F2937',
          muted: '#6B7280',
          border: '#E5E7EB',
        },
        forest: {
          DEFAULT: '#245C36',
          900: '#0F2616',
          800: '#163821',
          700: '#1D4A2B',
          600: '#245C36',
        },
        fresh: {
          DEFAULT: '#367C4B',
          light: '#8DBF69',
          dark: '#245C36',
        },
        sage: {
          DEFAULT: '#F7F8F4',
          light: '#FAFAF8',
          dark: '#EAECE4',
        },
        accent: {
          DEFAULT: '#8DBF69',
          light: '#A4CFA6',
          dark: '#6DA348',
        },
        offwhite: '#F7F8F4',
        charcoal: '#1F2937',
        secondary: '#6B7280',
        bordercolor: '#E5E7EB',
        ambercustom: '#D97706',
        redcustom: '#DC2626',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        card: '0 1px 3px 0 rgba(31, 41, 55, 0.05), 0 1px 2px -1px rgba(31, 41, 55, 0.04)',
        elevation: '0 4px 6px -1px rgba(31, 41, 55, 0.07), 0 2px 4px -2px rgba(31, 41, 55, 0.04)',
        premium: '0 10px 25px -5px rgba(36, 92, 54, 0.08), 0 8px 10px -6px rgba(36, 92, 54, 0.04)',
      },
      borderRadius: {
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [],
}
