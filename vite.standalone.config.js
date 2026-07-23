import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: 'standalone-build',
    emptyOutDir: true,
    minify: 'esbuild',
    lib: {
      entry: 'src/standalone-entry.jsx',
      formats: ['iife'],
      name: 'ReturnOptApp',
      fileName: 'app',
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
