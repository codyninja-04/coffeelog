import type { MetadataRoute } from 'next';

// PWA manifest so CoffeeLog installs to the home screen. Icons stay as the
// maskable brand mark rendered from the public folder.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'CoffeeLog',
    short_name: 'CoffeeLog',
    description:
      'A specialty coffee tasting journal with an interactive SCA flavour wheel, brew tracker and bean database.',
    start_url: '/journal',
    display: 'standalone',
    background_color: '#1A0F07',
    theme_color: '#1A0F07',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
    ],
  };
}
