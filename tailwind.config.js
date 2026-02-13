/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',

    },
    extend: {
      screens: {
        'screen1': '2100px',
      },
      fontFamily: {
        roboto: ['Roboto', 'sans-serif'],
        inter: ['Inter-Regular', 'sans-serif'],
        interMedium: ['Inter-Medium', 'sans-serif'],
        interSemibold: ['Inter-Semibold', 'sans-serif'],
        interBold: ['Inter-Bold', 'sans-serif'],
      },
      maxWidth: {
        customMaxWidth: '1920px'
      },
      scrollbar: {
        hide: 'scrollbar-width: none; -ms-overflow-style: none;',
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#C3375F',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: '#858D9D',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        customGray: '#747475',
        customRed: '#C3375F',
        customLightRed: '#FEECEB',
        customLightBlue2: '#E2E9FC',
        customBlueGray: '#5D6679',
        customPink: '#FFEEF1',
        customPink2: '#FFD0DD',
        customPink4: '#ffb3c1',
        customYellow: '#FFF8D4',
        checkBoxColor: '#DDE2E5',
        customLightBlue: '#A9C1FF',
        customLightGray: '#F0F0F0',
        customGreen: '#0D824B',
        customGreen4: '#80ffc3',
        customDarkGray: '#303031',
        customMint: '#B6E9D1',
        customOffWhite: '#EEF0F2',
        customBlack: '#151718',
        customSlate: '#858D9D',
        customSlate2: '#495057',
        customGreen2: '#D4FFEB',
        customGreen3: '#179D5F',
        customPink3: '#FFF6FA',
        customBrightRed: '#D11648',
        customVeryLightGray: '#EAEAEA',
        customVeryLightGray2: '#C4C4C4',
        customBlack2: '#030712',
        customGray2: "#5B5B5B",
        buttonColor: "#737373",
        popupTitle: "#E8F1FD",
        placeholderColor: "#C4C4C4",
        cancleButton: "#111827",
        customDarkGray2: '#3A3A3B',
        customBlack3: '#161616',
        PaginationTextcol: '#667085',
        customBlack4: '#0B0B0C',

      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      dropShadow: {
        'custom': '2px 2px 1px rgba(244, 152, 170, 1)', 
      },
      boxShadow: {
        'custom': '2px 2px 1px 0px rgba(244, 152, 170, 1)', // Adjusted to RGBA for transparency
      }
    },
  },
  plugins: [require('tailwindcss-animate')],
};