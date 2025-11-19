import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import monacoEditorPluginCjs from 'vite-plugin-monaco-editor'
const monacoEditorPlugin = (monacoEditorPluginCjs as unknown as { default?: any }).default ?? (monacoEditorPluginCjs as unknown as any)

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [
    react(),
    monacoEditorPlugin({
      languageWorkers: ['json']
    })
  ],
  build: {
    outDir: 'dist'
  }
})
