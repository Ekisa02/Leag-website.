import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules/firebase'))
                        return 'firebase';
                    if (id.includes('node_modules/recharts'))
                        return 'charts';
                    if (id.includes('node_modules/framer-motion'))
                        return 'motion';
                    if (id.includes('node_modules/react') || id.includes('react-router-dom'))
                        return 'react-vendor';
                },
            },
        },
    },
});
