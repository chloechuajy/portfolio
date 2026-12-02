import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function chloaiLocalApiPlugin() {
  return {
    name: 'chloai-local-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res, next) => {
        try {
          const { default: handler } = await server.ssrLoadModule('/api/chat.js');
          await handler(req, res);
        } catch (err) {
          next(err);
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Make non-VITE_ env vars (like GEMINI_API_KEY) from .env.local available to local /api/chat
  const env = loadEnv(mode, process.cwd(), '');
  for (const [k, v] of Object.entries(env)) {
    if (!(k in process.env)) {
      process.env[k] = v;
    }
  }

  return {
    plugins: [react(), chloaiLocalApiPlugin()],
  };
});
