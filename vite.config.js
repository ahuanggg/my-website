import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Migrated off Create React App (react-scripts) to Vite.
export default defineConfig({
    plugins: [react()],
    build: {
        // Keep CRA's output directory so the deploy workflow and the
        // `gh-pages -d build` script keep working unchanged.
        outDir: 'build',
    },
    // The codebase keeps JSX inside plain .js files (a CRA leftover). Tell
    // esbuild to parse src/**/*.js(x) with the JSX loader, for both source
    // transforms and dependency pre-bundling, so we don't have to rename files.
    esbuild: {
        loader: 'jsx',
        include: /src\/.*\.jsx?$/,
        exclude: [],
    },
    optimizeDeps: {
        esbuildOptions: {
            loader: { '.js': 'jsx' },
        },
    },
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/setupTests.js',
        // Don't process CSS in tests — matches CRA's Jest behavior. With CSS on,
        // jsdom applies `.window--minimized { display: none }` and hides the
        // minimized window's controls from the a11y tree, breaking role queries.
        css: false,
    },
});
