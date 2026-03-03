import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import staticPlugin from '@fastify/static';
import path from 'path';
import { fileURLToPath } from 'url';
import { chatRoutes } from './routes/chatRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = process.env.NODE_ENV !== 'production';

const app = Fastify({
  logger: {
    transport: isDev
      ? { target: 'pino-pretty', options: { colorize: true } }
      : undefined,
  },
});

// CORS apenas em dev (em prod o frontend é servido pelo próprio Fastify)
if (isDev) {
  await app.register(cors, { origin: 'http://localhost:5173' });
}

// Serve frontend em produção via web/dist
if (!isDev) {
  const webDistPath = path.join(__dirname, '../../web/dist');

  await app.register(staticPlugin, {
    root: webDistPath,
    prefix: '/',
  });

  // SPA fallback — redireciona tudo que não for /api para o index.html
  app.setNotFoundHandler((_req, reply) => {
    reply.sendFile('index.html');
  });
}

// Rotas de API
await app.register(chatRoutes);

const PORT = Number(process.env.PORT ?? 3001);
const HOST = process.env.HOST ?? '0.0.0.0';

try {
  await app.listen({ port: PORT, host: HOST });
  app.log.info(`FiltroExpert rodando em http://localhost:${PORT}`);
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
