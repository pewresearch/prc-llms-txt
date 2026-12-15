import apiFetch from '@wordpress/api-fetch';

export const config = window.prcLlmsTxtSettings;
apiFetch.use(apiFetch.createNonceMiddleware(config.nonce));
apiFetch.use(apiFetch.createRootURLMiddleware(config.restUrl));
export const settingsPath = '/prc-llms-txt/v1/settings';
