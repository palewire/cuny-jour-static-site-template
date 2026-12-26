/**
 * vite.config.js  Vite and SvelteKit Configuration
 *
 * Vite is the build tool that powers SvelteKit. It handles:
 * - Running the development server (`npm run dev`)
 * - Bundling your code for production (`npm run build`)
 * - Hot module replacement (instant updates when you save files)
 *
 * SvelteKit 3 no longer reads a separate svelte.config.js file. All of its
 * settings are passed to the sveltekit() plugin below.
 *
 * The most important setting is the "adapter", which determines what kind of
 * output is created when you run `npm run build`. We use
 * @sveltejs/adapter-static, which creates plain HTML/CSS/JS files that can be
 * hosted on any static file server (like GitHub Pages).
 *
 * Learn more: https://vite.dev/config/ and https://svelte.dev/docs/kit/configuration
 */
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { svelte, vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import ViteYaml from '@modyfi/vite-plugin-yaml';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  plugins: [
    mode === 'test'
      ? svelte({ hot: false, preprocess: vitePreprocess() })
      : sveltekit({
          // Enable SCSS preprocessing in <style lang="scss"> blocks
          preprocess: vitePreprocess(),
          // The static adapter builds your site as plain HTML/CSS/JS files
          // These can be hosted anywhere (GitHub Pages, Netlify, etc.)
          adapter: adapter({
            pages: 'build', // Output directory for HTML pages
            assets: 'build', // Output directory for static assets
            fallback: '404.html', // Fallback page for GitHub Pages 404 handling
            precompress: false, // Don't pre-compress files
            strict: true, // Fail if any routes can't be prerendered
          }),
          // SvelteKit 3 removed the built-in $lib shortcut. This keeps
          // `import ... from '$lib/...'` working in components and SCSS.
          alias: { $lib: 'src/lib' },
          // The base path is set via environment variable during build
          // This is configured automatically in .github/workflows/deploy.yml
          // It's needed because GitHub Pages serves from a subdirectory
          paths: {
            base: process.env.BASE_PATH || '',
            relative: false,
          },
        }),
    ViteYaml(),
  ],
  ...(mode === 'test' ? { resolve: { conditions: ['browser'] } } : {}),
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.js'],
    setupFiles: ['src/tests/setup.js'],
    alias: {
      $lib: fileURLToPath(new URL('./src/lib', import.meta.url)),
      '$app/paths': fileURLToPath(
        new URL('./src/lib/__mocks__/$app/paths.js', import.meta.url)
      ),
    },
  },
}));
