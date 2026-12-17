import { knipConfig } from '@kitschpatrol/knip-config'

export default knipConfig({
	entry: ['cloudflare.config.ts'],
	ignoreDependencies: [
		'wrangler', // Kept for wrangler.jsonc until that file is removed after the first `cf deploy`
	],
})
