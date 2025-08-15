module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(var(--primary))',
        accent: 'hsl(var(--accent))',
        bg: 'hsl(var(--bg))',
        surface: 'hsl(var(--surface))',
        textPrimary: 'hsl(var(--text-primary))',
        textSecondary: 'hsl(var(--text-secondary))',
        border: 'hsl(var(--border))',
        success: 'hsl(142 76% 36%)',
        warning: 'hsl(48 96% 53%)',
        error: 'hsl(0 84% 60%)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1.1', fontWeight: '700' }],
        'headline': ['1.875rem', { lineHeight: '1.2', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.75', fontWeight: '400' }],
        'caption': ['0.875rem', { lineHeight: '1.25', fontWeight: '400' }],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      spacing: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.20)',
        glow: '0 0 20px hsla(240, 80%, 60%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.2s ease-out',
        'pulse-glow': 'pulseGlow 2s infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { transform: 'translateY(10px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px hsla(240, 80%, 60%, 0.3)' },
          '50%': { boxShadow: '0 0 20px hsla(240, 80%, 60%, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
