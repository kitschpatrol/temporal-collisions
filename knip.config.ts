import { knipConfig } from '@kitschpatrol/knip-config'

export default knipConfig({
	entry: ['cloudflare.config.ts', 'cloudflare/worker.ts'],
})
