import {defineConfig} from '@hey-api/openapi-ts';

export default defineConfig({
  input: './node_modules/loopback4-example-shopping/openapi.yaml',
  output: {
    lint: 'biome',
    path: './src/client',
  },
  plugins: [
    '@hey-api/schemas',
    {
      dates: true,
      name: '@hey-api/transformers',
    },
    {
      enums: 'javascript',
      name: '@hey-api/typescript',
    },
    {
      name: '@hey-api/sdk',
      transformer: true,
    },
    {
      name: '@tanstack/react-query',
    },
  ],
});
