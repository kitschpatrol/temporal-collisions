import { bindings, defineConfig, triggers } from 'cf/config'

export default defineConfig({
	worker: {
		compatibilityDate: '2026-07-01',
		compatibilityFlags: ['nodejs_compat'],
		entrypoint: 'cloudflare/worker.ts',
		env: {
			// eslint-disable-next-line ts/naming-convention -- Binding name is the environment variable that src/index.ts reads.
			FLICKR_API_KEY: bindings.secret(),
		},
		name: 'temporal-collisions',
		observability: {
			enabled: true,
		},
		triggers: [
			triggers.fetch({
				pattern: 'frontiernerds.com/api/temporal-collisions*',
			}),
		],
	},
})
