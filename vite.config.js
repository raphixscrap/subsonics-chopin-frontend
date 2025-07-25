import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import VitePluginVueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), VitePluginVueDevTools()],
  resolve: {
    alias: {
        "@": path.resolve(__dirname, 'src'),
        "@public": path.resolve(__dirname, 'public'),
    }
  }
})