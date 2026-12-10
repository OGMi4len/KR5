import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/KR5/' : '/',
  esbuild: { jsx: 'automatic' },
}))
