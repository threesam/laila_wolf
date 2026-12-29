import { defineEnvVars } from '@sveltejs/kit/env'

// Leave missing configuration to the existing guard in the newsletter endpoint.
export const variables = defineEnvVars({
	LISTMONK_URL: { schema: (input) => input ?? '' },
	LISTMONK_LIST_UUID: { schema: (input) => input ?? '' }
})
