// En desarrollo, sirve api/contact.ts igual que lo hará el alojamiento.
import { loadEnv } from 'vite';
export default () => ({
  name: 'api-local',
  hooks: {
    'astro:server:setup': ({ server }) => {
      const env = loadEnv('development', server.config.root, ['RESEND_', 'CONTACT_']);
      for (const key in env) process.env[key] ??= env[key];
      server.middlewares.use('/api/contact', async (req, res) => {
        if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const { POST } = await server.ssrLoadModule('/api/contact.ts');
          const answer = await POST(new Request(`http://${req.headers.host}/api/contact`, { method: 'POST', headers: req.headers, body: Buffer.concat(chunks) }));
          res.writeHead(answer.status, Object.fromEntries(answer.headers));
          res.end(await answer.text());
        } catch (error) { console.error(error); res.statusCode = 500; res.end(); }
      });
    },
  },
});
