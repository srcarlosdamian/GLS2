import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const now = new Date();
const formattedBuildTime = new Intl.DateTimeFormat('es-MX', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
}).format(now);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/GLS2/',
  define: {
    __LAST_UPDATED__: JSON.stringify(formattedBuildTime),
  },
});
