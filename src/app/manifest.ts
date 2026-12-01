import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'CGPA Calci',
    short_name: 'CGPA Calci',
    description:
      'Live SGPA and CGPA calculator for VIT B.Tech Information Technology (NEP R-2024).',
    start_url: '/calculator',
    display: 'standalone',
    background_color: '#09090B',
    theme_color: '#09090B',
    icons: [
      {
        src: '/icon',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
