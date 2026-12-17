import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
	build: {
		rolldownOptions: {
			output: {
				// Drop dependencies' JSDoc from the Worker bundle, keeping license comments
				comments: { jsdoc: false },
			},
		},
	},
	plugins: [cloudflare()],
})
