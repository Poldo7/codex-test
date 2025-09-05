import Fastify from 'fastify';
import pino from 'pino';

const server = Fastify({ logger: pino() });

server.get('/health', async () => ({ ok: true }));

server.listen({ port: 3000 }, (err, address) => {
  if (err) {
    server.log.error(err);
    process.exit(1);
  }
  server.log.info(`API running at ${address}`);
});
