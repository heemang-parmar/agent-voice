import path from 'node:path';

// Builds a self-contained server for container hosting.
const config = {
  output: 'standalone',
  outputFileTracingRoot: path.join(import.meta.dirname, '../..'),
};

export default config;
