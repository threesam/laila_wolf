import adapter from '@sveltejs/adapter-vercel'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
	define: { 'import.meta.env.VITE_VERCEL_IMAGES': JSON.stringify(Boolean(process.env.VERCEL)) },
	plugins: [
		tailwindcss(),
		sveltekit({
			preprocess: vitePreprocess(),
			// Keep the newsletter endpoint on the same Node line as production.
			adapter: adapter({
				runtime: 'nodejs24.x',
				images: {
					sizes: [480],
					formats: ['image/avif', 'image/webp'],
					minimumCacheTTL: 2678400,
					domains: [],
					remotePatterns: [
						{
							protocol: 'https',
							hostname: 'cdn.sanity.io',
							pathname: '/images/4yxngtwt/production/*'
						}
					]
				}
			})
		})
	]
})
