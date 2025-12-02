module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        secondary: '#FF8C42',
        accent: '#FFB347',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        background: '#FFFFFF',
        textPrimary: '#1F2937',
        textSecondary: '#6B7280',
      },
      maxWidth: {
        '7xl': '80rem',
      },
      spacing: {
        '2px': '2px',
      },
    },
  },
  plugins: [],
}
