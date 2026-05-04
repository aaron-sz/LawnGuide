import type { Config } from 'tailwindcss';

/**
 * Almanac Tailwind config — derived from the prototype's theme.jsx.
 * Drop into the Next.js root, replacing the generated tailwind.config.ts.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand accents — switchable via CSS var in <html data-accent="...">
        // Default = grass; see globals.css for [data-accent="fairway"] etc.
        accent: {
          DEFAULT: 'var(--accent)',
          soft: 'var(--accent-soft)',
          deep: 'var(--accent-deep)',
        },

        // Grass family — direct hex if you need to bypass the var
        grass:    { DEFAULT: '#22a44a', soft: '#bfe9c9', deep: '#157a36' },
        fairway:  { DEFAULT: '#3eb655', soft: '#cdeed1', deep: '#1f7d36' },
        emerald:  { DEFAULT: '#0a9956', soft: '#b5e6cd', deep: '#06703f' },

        // Apple-leaning ink + paper neutrals
        ink: {
          DEFAULT: '#1d1d1f',  // primary text
          muted:   '#515154',  // secondary text
          faint:   '#86868b',  // disabled / fine print
        },
        paper: {
          DEFAULT: '#ffffff',  // primary surface
          warm:    '#f5f5f7',  // secondary surface
          dark:    '#1d1d1f',  // dark tile
          dark2:   '#272729',  // dark tile alt
        },
        line: {
          DEFAULT: 'rgba(0, 0, 0, 0.08)',
          strong:  'rgba(0, 0, 0, 0.14)',
        },

        // Task category accents — used by Chip + TaskCard
        cat: {
          mow:     '#22a44a',
          feed:    '#a17c2c',
          weed:    '#c4633a',
          water:   '#3a7ca5',
          observe: '#7a6f9b',
          plan:    '#515154',
          rest:    '#86868b',
        },
      },

      fontFamily: {
        // Display = headlines. Default is sans (Inter); serif variant via [data-display="serif"].
        display: ['var(--font-display)', 'Inter', 'system-ui', 'sans-serif'],
        body:    ['Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },

      fontSize: {
        // Scale from the prototype, tightened for web
        'eyebrow':    ['11px', { lineHeight: '1.4', letterSpacing: '0.08em', fontWeight: '500' }],
        'micro':      ['12px', { lineHeight: '1.4' }],
        'body':       ['15px', { lineHeight: '1.55', letterSpacing: '-0.01em' }],
        'lead':       ['18px', { lineHeight: '1.5',  letterSpacing: '-0.015em' }],
        'h3':         ['24px', { lineHeight: '1.25', letterSpacing: '-0.02em',  fontWeight: '600' }],
        'h2':         ['36px', { lineHeight: '1.1',  letterSpacing: '-0.025em', fontWeight: '600' }],
        'h1':         ['64px', { lineHeight: '1.0',  letterSpacing: '-0.03em',  fontWeight: '700' }],
        'display':    ['96px', { lineHeight: '0.95', letterSpacing: '-0.035em', fontWeight: '700' }],
      },

      borderRadius: {
        'card':  '18px',
        'tile':  '24px',
        'pill':  '9999px',
      },

      boxShadow: {
        'card':  '0 1px 2px rgba(0,0,0,0.04), 0 1px 0 rgba(0,0,0,0.02)',
        'pop':   '0 8px 24px rgba(0,0,0,0.08)',
      },

      backgroundImage: {
        'season-spring': 'radial-gradient(at 20% -10%, #d8f3df 0%, transparent 55%), radial-gradient(at 90% 10%, #eaf8ec 0%, transparent 60%)',
        'season-summer': 'radial-gradient(at 15% -10%, #c9eecf 0%, transparent 55%), radial-gradient(at 95% 5%,  #fff8d6 0%, transparent 55%)',
        'season-fall':   'radial-gradient(at 25% -10%, #e6f1d2 0%, transparent 55%), radial-gradient(at 95% 10%, #fae6c8 0%, transparent 60%)',
        'season-winter': 'radial-gradient(at 30% -10%, #e3eef2 0%, transparent 55%), radial-gradient(at 95% 10%, #f0f3f6 0%, transparent 55%)',
      },

      animation: {
        'fade-in': 'fadeIn 0.4s ease both',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

export default config;
