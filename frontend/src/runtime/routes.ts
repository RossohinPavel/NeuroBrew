import { index, rootRoute, route } from '@tanstack/virtual-file-routes'

export const routes = rootRoute('runtime/__root.tsx', [
  index('pages/home.tsx'),
  route('/about', 'pages/about.tsx'),
])
