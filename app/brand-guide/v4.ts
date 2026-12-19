// Amy's V4 palette, Figma 142:789. Keep exploratory swatches out of the public CSS export.
export const figma = 'https://www.figma.com/design/NI11VEs3hSXKG8ETEIaUSw/Alternate-Futures-Site-q4-2026?node-id=';

export type Swatch = { name: string; key: string; hex: string; use: string };

export const blues: Swatch[] = [
  { name: 'Brand Blue', key: 'brand-blue', hex: '#000AFF', use: 'Links, buttons and headline accents. Include it in every composition.' },
  { name: 'Dark Blue', key: 'dark-blue', hex: '#0000AF', use: 'Display type, quotes and full-width diagram panels.' },
  { name: 'Medium Blue', key: 'medium-blue', hex: '#A5B2FF', use: 'Captions on Dark Blue, progress tracks and rules.' },
  { name: 'Diagram line', key: 'diagram-line', hex: '#3A44FF', use: 'Idle paths in network diagrams. Label the active route separately.' },
];
export const neutrals: Swatch[] = [
  { name: 'Off White', key: 'off-white', hex: '#F9F5EE', use: 'Cards and section backgrounds. Also called Cream in the master artwork.' },
  { name: 'Page', key: 'page', hex: '#FAF8F5', use: 'The ground behind the website sections.' },
  { name: 'White', key: 'white', hex: '#FFFFFF', use: 'Button labels and copy on Brand Blue.' },
  { name: 'Ink', key: 'ink', hex: '#2B2B41', use: 'Body copy and small labels on light surfaces.' },
];
export const accents: Swatch[] = [
  { name: 'Terracotta', key: 'terracotta', hex: '#BE4200', use: 'Stats, small headings on light cards and the Clouds node.' },
  { name: 'Light Terracotta', key: 'light-terracotta', hex: '#FFE2D3', use: 'Affordability panels and stat cards.' },
  { name: 'Periwinkle Tint', key: 'periwinkle-tint', hex: '#E2E6FF', use: 'The Trustworthiness card.' },
  { name: 'Apricot', key: 'apricot', hex: '#FFC7AA', use: 'Flow pulses, tags and accents on Dark Blue.' },
  { name: 'Sky', key: 'sky', hex: '#C8E0E4', use: 'Statement sections, the Scalability card and the product lineup.' },
];
export const sky: Swatch[] = [
  { name: 'Sky top', key: 'sky-top', hex: '#C6DCF3', use: '0% stop' },
  { name: 'Upper sky', key: 'sky-upper', hex: '#D6E6F7', use: '45% stop' },
  { name: 'Lower sky', key: 'sky-lower', hex: '#E8F0F8', use: '80% stop' },
  { name: 'Horizon', key: 'sky-horizon', hex: '#EEF2F5', use: '100% stop' },
  { name: 'Warm haze', key: 'warm-haze', hex: '#FFD6BA', use: '38% opacity at the lower left, fading to clear.' },
];
export const greens: Swatch[] = [
  { name: 'Pine', key: 'pine', hex: '#23392B', use: 'Community Compute background.' },
  { name: 'Olive', key: 'olive', hex: '#637215', use: 'Map panel and labels on a light green ground.' },
  { name: 'Sage', key: 'sage', hex: '#B9C83C', use: 'Map tiles, chips and rules.' },
  { name: 'Lichen', key: 'lichen', hex: '#EEF1C3', use: 'Card backgrounds and copy on Pine.' },
  { name: 'Grass shadow', key: 'grass-shadow', hex: '#2D3F1E', use: 'Grass at the base.' },
  { name: 'Grass blade', key: 'grass-blade', hex: '#5F7137', use: 'Midtones.' },
  { name: 'Grass highlight', key: 'grass-highlight', hex: '#909E50', use: 'Sunlit tips.' },
];

export const heroSky = 'radial-gradient(ellipse at 10% 100%, rgb(255 214 186 / 38%), transparent 58%), linear-gradient(180deg, #C6DCF3 0%, #D6E6F7 45%, #E8F0F8 80%, #EEF2F5 100%)';
export const shadow = '0 18px 40px rgb(0 0 31 / 45%)';

export const tokens = `:root {
${[...blues, ...neutrals, ...accents, ...sky].map(({key, hex}) => `  --af-${key}: ${hex};`).join('\n')}
  --af-cream: var(--af-off-white);
  --af-hero-sky: ${heroSky};
  --af-card-shadow: ${shadow};
}`;

export const typeScale = [
  ['Hero title', 'Serif 400', '96', '0.95', '−2%'],
  ['Section title', 'Serif 400', '72', '1', '−1%'],
  ['Product title', 'Serif 400', '36', '1.05', 'Normal'],
  ['Introduction', 'Sans 400', '21', '1.5', 'Normal'],
  ['Diagram label', 'Sans 700', '17', '1.25', 'Normal'],
  ['Diagram tag', 'Sans 700', '15', '1.25', 'Uppercase'],
  ['Button', 'Sans 600', '15', '1.4', 'Normal'],
  ['Card detail', 'Sans 400', '15', '1.5', 'Normal'],
  ['Eyebrow', 'Sans 600', '14', '1.4', '+12%, uppercase'],
];

export const fontCSS = `@font-face {
  font-family: 'Instrument Serif';
  src: url('/fonts/InstrumentSerif-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
${['Regular', 'SemiBold', 'Bold'].map((name, i) => `@font-face {
  font-family: 'Instrument Sans';
  src: url('/fonts/InstrumentSans-${name}.woff2') format('woff2');
  font-weight: ${[400, 600, 700][i]};
  font-display: swap;
}`).join('\n')}`;

export function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r}, ${g}, ${b}`;
}

export function hexToHsl(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max === min) {
    h = 0;
    s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  return `${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%`;
}
