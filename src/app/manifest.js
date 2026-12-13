import { assetPath, BASE_PATH } from '@/lib/seo'

export const dynamic = 'force-static'

export default function manifest() {
  return {
    name: 'SEARCH Rural Development Society',
    short_name: 'SEARCH NGO',
    description:
      'Restoring rural watersheds, WASH infrastructure, sustainable livelihoods, and youth skills across Andhra Pradesh and Telangana since 1995.',
    start_url: `${BASE_PATH}/`,
    display: 'standalone',
    background_color: '#F8FAFC',
    theme_color: '#0056B3',
    icons: [
      {
        src: assetPath('/images/logo.webp'),
        sizes: '96x101',
        type: 'image/webp',
      },
    ],
  }
}
