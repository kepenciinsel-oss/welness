/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF9F6',
        espresso: '#1A1410',
        rose: '#C4A4A0',
        taupe: '#E8E2DC',
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        'hero': ['120px', { lineHeight: '1.0', letterSpacing: '-2px' }],
        'hero-md': ['80px', { lineHeight: '1.0', letterSpacing: '-1px' }],
        'hero-sm': ['56px', { lineHeight: '1.05', letterSpacing: '-1px' }],
        'section': ['72px', { lineHeight: '1.1' }],
        'section-md': ['56px', { lineHeight: '1.15' }],
        'section-sm': ['40px', { lineHeight: '1.15' }],
        'sub': ['48px', { lineHeight: '1.15' }],
        'sub-sm': ['32px', { lineHeight: '1.2' }],
        'card-title': ['36px', { lineHeight: '1.2' }],
        'card-title-sm': ['24px', { lineHeight: '1.25' }],
        'numeral': ['80px', { lineHeight: '1.0' }],
        'numeral-sm': ['48px', { lineHeight: '1.0' }],
        'transition': ['120px', { lineHeight: '1.0' }],
        'transition-md': ['80px', { lineHeight: '1.0' }],
        'transition-sm': ['64px', { lineHeight: '1.0' }],
        'quote': ['32px', { lineHeight: '1.4' }],
      },
      spacing: {
        'section': '180px',
        'section-mobile': '100px',
      },
      maxWidth: {
        'content': '1280px',
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        'card': '0 8px 40px rgba(26,20,16,0.08)',
        'card-hover': '0 16px 60px rgba(26,20,16,0.12)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "scroll-indicator": {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(40px)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        "scroll-indicator": "scroll-indicator 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
