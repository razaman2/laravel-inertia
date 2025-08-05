import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import jsx from '@vitejs/plugin-vue-jsx';
import laravel from 'laravel-vite-plugin';
import { resolve } from 'node:path';
import path from 'path';
import IconResolver from 'unplugin-icons/resolver';
import Icons from 'unplugin-icons/vite';
import IconComponents from 'unplugin-vue-components/vite';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        jsx(),

        tailwindcss(),

        laravel({
            input: ['resources/js/app.ts'],
            ssr: 'resources/js/ssr.ts',
            refresh: true,
        }),

        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),

        Icons({ autoInstall: true }),

        IconComponents({
            resolvers: [IconResolver()],
        }),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './resources/js'),
            '@gist': path.resolve(__dirname, './resources/c842ffb15d48dc9be260353f0b3d19b6'),
            'ziggy-js': resolve(__dirname, 'vendor/tightenco/ziggy'),
        },
    },
});
