import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves this project from /Math-Practice/.
  base: '/Math-Practice/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
