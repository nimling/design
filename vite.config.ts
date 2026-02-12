import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { resolve } from 'path'

export default defineConfig(({ mode }) => ({
  plugins: [svelte({
    compilerOptions: {
      runes: true,
      dev: mode === 'development'
    }
  })],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'src/components'),
      '@pages': resolve(__dirname, 'src/pages'),
      '@lib': resolve(__dirname, 'src/lib')
    }
  },
  build: {
    target: 'es2020',
    minify: false,
    sourcemap: true,
    rollupOptions: {
      output: {
        format: 'es'
      }
    }
  },
  esbuild: {
    target: 'es2020'
  }
}))
