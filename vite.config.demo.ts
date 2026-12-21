import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: resolve(__dirname, 'demo'),
  // Both GitHub Pages project paths and custom domains can serve this build.
  base: './',
  plugins: [react(), tailwindcss(), {
    name: 'demo-license-notices',
    generateBundle() {
      for (const [fileName, sourcePath] of [
        ['LICENSE.txt', 'LICENSE'],
        ['OFL-Noto-Sans-KR.txt', 'node_modules/@fontsource-variable/noto-sans-kr/LICENSE'],
      ]) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(resolve(__dirname, sourcePath)) });
      }
    },
  }],
  server: { host: '127.0.0.1', port: 5177 },
  resolve: {
    alias: {
      'thinking-orbs': resolve(__dirname, 'src/index.ts'),
    },
  },
  build: {
    outDir: resolve(__dirname, 'dist-demo'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'demo/index.html'),
        simple: resolve(__dirname, 'demo/simple.html'),
      },
    },
  },
});
