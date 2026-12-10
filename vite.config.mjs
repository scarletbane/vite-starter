import { defineConfig } from 'vite';
import purgeCSS from '@fullhuman/postcss-purgecss';
import stylelint from 'vite-plugin-stylelint';

export default defineConfig(({ command }) => ({
    root: 'src',
    build: {
        minify: 'esbuild',
        emptyOutDir: true,
        outDir: '../dist',
    },
    server: {
        hot: true,
        open: true
    },
    css: {
        postcss: {
            // Remove unused CSS from production builds only, matched against
            // the HTML and JS in src (replaces vite-plugin-purgecss).
            plugins: command === 'build'
                ? [purgeCSS({ content: ['./src/**/*.html', './src/**/*.js'] })]
                : []
        }
    },
    plugins: [
        stylelint({
            cache: false
        })
    ]
}));
