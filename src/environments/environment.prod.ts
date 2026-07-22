import { secrets } from './secrets';

export const environment = {
  production: true,
  coingecko: {
    // Demo API key (CG-…) uses the public base URL + x_cg_demo_api_key.
    // Switch to pro-api.coingecko.com + x_cg_pro_api_key only with a Pro plan key.
    apiUrl: 'https://api.coingecko.com/api/v3',
    apiKey: secrets.coingeckoApiKey,
    apiKeyParam: 'x_cg_demo_api_key',
  },
};
