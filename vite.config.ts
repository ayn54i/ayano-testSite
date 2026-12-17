import { defineConfig } from 'vite'

export default defineConfig({
  base: '/ayano-testSite/',
  build: {
    // バックアップ用フォルダは公開対象外。index.html だけをエントリにする
    rollupOptions: { input: 'index.html' },
  },
})
