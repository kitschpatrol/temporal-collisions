import { cloudflare } from '@cloudflare/vite-plugin'
import mtow from '@kitschpatrol/unplugin-mtow/vite'
import { getMetadata } from 'metascope'
import { defineConfig } from 'vite'

const versionInfo = await getMetadata({ path: '.', template: 'versionJson' })

export default defineConfig({
	build: {
		rolldownOptions: {
			output: {
				// Drop dependencies' JSDoc from the Worker bundle, keeping license comments
				comments: { jsdoc: false },
			},
		},
	},
	define: {
		// eslint-disable-next-line ts/naming-convention -- Build-time constant read by cloudflare/worker.ts
		VERSION_INFO: JSON.stringify(versionInfo),
	},
	plugins: [cloudflare(), mtow({ tier: 'paid' })],
})
