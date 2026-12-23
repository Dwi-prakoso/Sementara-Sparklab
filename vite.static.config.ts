import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        tailwindcss(),
        vue(),
        {
            name: 'hapus-file-php-laravel-di-dist',
            closeBundle() {
                const distDir = path.resolve(__dirname, 'dist');
                for (const file of ['index.php', '.htaccess']) {
                    const target = path.join(distDir, file);
                    if (fs.existsSync(target)) {
                        fs.rmSync(target, { force: true });
                    }
                }
            },
        },
    ],
    publicDir: 'public',
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'resources/js'),
        },
    },
    build: {
        outDir: 'dist',
        emptyOutDir: true,
    },
});
