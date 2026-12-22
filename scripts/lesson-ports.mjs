import net from 'node:net';
import { once } from 'node:events';

export async function lessonPorts() {
  const servers = [];
  try {
    for (let i = 0; i < 2; i++) {
      const server = net.createServer();
      servers.push(server);
      server.listen(0, '127.0.0.1');
      await once(server, 'listening');
    }
    const [APP_PORT, CHAIN_PORT] = servers.map((server) => String(server.address().port));
    return { APP_PORT, CHAIN_PORT };
  } finally {
    await Promise.all(
      servers
        .filter((server) => server.listening)
        .map((server) => new Promise((resolve) => server.close(resolve))),
    );
  }
}
