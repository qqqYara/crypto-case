import { secrets } from './secrets';

export const environment = {
  production: false,
  coingecko: {
    apiUrl: 'https://api.coingecko.com/api/v3',
    apiKey: secrets.coingeckoApiKey,
    apiKeyParam: 'x_cg_demo_api_key',
  },
};
