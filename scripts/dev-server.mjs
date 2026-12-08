import { createServer, preview } from 'vite';

const isProduction = process.env.NODE_ENV === 'production';
const port =
  process.env.PORT === undefined
    ? isProduction
      ? 4173
      : 5173
    : Number(process.env.PORT);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`Invalid PORT: ${process.env.PORT}`);
}

if (isProduction) {
  await preview({
    preview: {
      host: '0.0.0.0',
      port,
      strictPort: true,
    },
  });
} else {
  const server = await createServer({
    server: {
      host: '0.0.0.0',
      port,
      strictPort: true,
    },
  });

  await server.listen();
  server.printUrls();
}
