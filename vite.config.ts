import { defineConfig } from 'vite';
import path from 'path';

// ESM では __dirname が使えないので import.meta.dirname を使う
const projectDir = import.meta.dirname;

export default defineConfig({
  root: path.resolve(projectDir, 'src'),
  build: {
    outDir: path.resolve(projectDir, 'dist'),
    // outDir が root (src) の外にあるため、明示しないと古いファイルが残る
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(projectDir, 'src', 'index.html')
    }
  },
  base: '/24_08_05_08_45_36_047.glb-viewer/',
  server: {
    open: true
  }
});
