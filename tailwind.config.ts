import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        "secondary-container": "#fed488",
        "surface-variant": "#e4e2e1",
        "on-secondary-fixed": "#261900",
        "on-secondary": "#ffffff",
        "on-primary-fixed-variant": "#354c3b",
        "secondary-fixed": "#ffdea5",
        "surface-container-lowest": "#ffffff",
        "primary-fixed": "#cfe9d2",
        "primary": "#051b0e",
        "inverse-on-surface": "#f3f0f0",
        "on-tertiary-fixed-variant": "#474744",
        "primary-fixed-dim": "#b3cdb7",
        "surface-container": "#f0eded",
        "tertiary-container": "#2b2c29",
        "tertiary": "#171815",
        "on-tertiary-fixed": "#1b1c19",
        "on-surface-variant": "#434843",
        "secondary": "#775a19",
        "error-container": "#ffdad6",
        "inverse-surface": "#303030",
        "on-tertiary": "#ffffff",
        "tertiary-fixed-dim": "#c8c6c2",
        "surface-tint": "#4c6452",
        "on-secondary-fixed-variant": "#5d4201",
        "outline-variant": "#c3c8c1",
        "on-primary": "#ffffff",
        "secondary-fixed-dim": "#e9c176",
        "on-secondary-container": "#785a1a",
        "on-primary-container": "#809985",
        "on-primary-fixed": "#0a2012",
        "outline": "#737972",
        "surface-bright": "#fcf9f8",
        "on-surface": "#1b1c1c",
        "background": "#fcf9f8",
        "error": "#ba1a1a",
        "inverse-primary": "#b3cdb7",
        "surface-container-high": "#eae7e7",
        "surface": "#fcf9f8",
        "surface-container-highest": "#e4e2e1",
        "surface-container-low": "#f6f3f2",
        "primary-container": "#1a3021",
        "on-error-container": "#93000a",
        "on-tertiary-container": "#94938f",
        "tertiary-fixed": "#e4e2dd",
        "on-error": "#ffffff",
        "surface-dim": "#dcd9d9",
        "on-background": "#1b1c1c"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      spacing: {
        "container-max": "1280px",
        "unit": "8px",
        "margin-mobile": "20px",
        "margin-desktop": "64px",
        "gutter": "32px",
        "section-gap": "120px"
      },
      fontFamily: {
        "headline-sm": ["var(--font-playfair)", "serif"],
        "label-caps": ["var(--font-jakarta)", "sans-serif"],
        "body-md": ["var(--font-jakarta)", "sans-serif"],
        "body-lg": ["var(--font-jakarta)", "sans-serif"],
        "display-lg-mobile": ["var(--font-playfair)", "serif"],
        "headline-md": ["var(--font-playfair)", "serif"],
        "display-lg": ["var(--font-playfair)", "serif"]
      },
      fontSize: {
        "headline-sm": ["24px", { "lineHeight": "1.4", "fontWeight": "600" }],
        "label-caps": ["12px", { "lineHeight": "1.0", "letterSpacing": "0.1em", "fontWeight": "600" }],
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "display-lg-mobile": ["40px", { "lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "700" }],
        "headline-md": ["32px", { "lineHeight": "1.3", "fontWeight": "600" }],
        "display-lg": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }]
      }
    }
  }
};
export default config;
