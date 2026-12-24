import { Be_Vietnam_Pro, Inter } from 'next/font/google';

export const headingFont = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  variable: '--font-be-vietnam',
  display: 'swap',
});

export const bodyFont = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
  display: 'swap',
});
