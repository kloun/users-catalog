import path from 'path';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

const config = defineConfig({
    plugins: [tsconfigPaths()],
  test: {
    globals: true,
    environment: 'node',
    setupFiles: ['dotenv/config'],
    isolate: true,
    env: {
      DOTENV_CONFIG_PATH: '.env.example',
    },
    setupFiles: ['./tests/dbcreator.ts']
  },
});

export default config;
