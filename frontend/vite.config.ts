import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'

// start.sh writes the generated Graft's package name here (it changes on every gateway restart).
const { name: graftPackage } = JSON.parse(
  readFileSync(new URL('./graft-package.json', import.meta.url), 'utf8'),
)

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { 'graft-client': graftPackage } },
  build: { target: 'esnext' }, // the generated package uses top-level await
  optimizeDeps: { esbuildOptions: { target: 'esnext' } },
  server: { port: 5173 },
})
