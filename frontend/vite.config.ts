import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    nitro({ rollupConfig: { external: [/^@sentry\//] } }),
    tailwindcss(),
    tanstackStart({
      router: {
        entry: 'runtime/router.tsx',
        routesDirectory: '.',
        generatedRouteTree: 'runtime/routeTree.gen.ts',
        virtualRouteConfig: './src/runtime/routes.ts',
      },
    }),
    viteReact(),
  ],
})

export default config
