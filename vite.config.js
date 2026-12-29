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
			prerender: {
				// This image endpoint only exists on the deployed Vercel CDN.
				handleHttpError({ path, referrer, status, message }) {
					if (process.env.VERCEL && referrer === '/' && path === '/_vercel/image' && status === 404)
						return
					throw new Error(message)
				}
			},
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
