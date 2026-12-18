import { SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from '@/lib/site';

export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: SITE_TITLE,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#efeee9',
    theme_color: '#efeee9',
    categories: ['business', 'finance', 'education'],
    icons: [
      { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
  };
}
