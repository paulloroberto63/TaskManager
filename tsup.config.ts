import { defineConfig } from 'tsup'

export default defineConfig({
  entry: [
    'src/app.ts',
    'src/server.ts',
    'src/env.ts',
    'src/configs/auth.ts',
    'src/controllers/**/*.ts',
    'src/routes/**/*.ts',
    'src/middlewares/**/*.ts',
    'src/utils/**/*.ts',
    'src/types/**/*.ts',
    'src/database/prisma.ts',
    'src/tests/**/*.ts',

  ],
  outDir: 'dist',
  clean: true,
  dts: true,
  format: ['cjs', 'esm'],
  external: [
    '@prisma/client',
    'prisma', // marca prisma como externo
  ],
})
