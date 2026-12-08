import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    // Base path. Defaults to '/' for the mtblifts.com domain.
    // For GitHub Pages project sites (user.github.io/repo) set
    // VITE_BASE_URL=/repo/ when building.
    base: env.VITE_BASE_URL || '/',
    plugins: [react()],
    server: {
      // Allow ngrok host and any other external proxies
      allowedHosts: true,
    },
    build: {
      chunkSizeWarningLimit: 800,
      cssCodeSplit: true,
    },
  };
});

