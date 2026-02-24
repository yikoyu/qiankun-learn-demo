import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

import qiankun from "vite-plugin-qiankun"

// https://vite.dev/config/
export default defineConfig({
  base: 'http://localhost:8002/subapp-vue/',
  plugins: [
    vue(),
    qiankun("subapp-vue", {
      useDevMode: false,
    }) as any,
  ],
  build: {
    outDir: 'dist/subapp-vue',
    emptyOutDir: true
  },
  server: {
    origin: 'http://localhost:8002',
    port: 8002,
    cors: true
  }
})
