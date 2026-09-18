import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import chatHandler from './api/chat.js';

/**
 * Vite Plugin for local API route execution during `npm run dev`
 */
function localApiPlugin(env) {
  return {
    name: 'local-api-handler',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        // Strip query string for matching
        const url = req.url.split('?')[0];
        
        if (url === '/api/chat') {
          if (req.method === 'OPTIONS') {
            res.statusCode = 200;
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
            res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
            res.end();
            return;
          }

          if (req.method === 'POST') {
            let body = '';
            req.on('data', (chunk) => {
              body += chunk;
            });

            req.on('end', async () => {
              try {
                req.body = body ? JSON.parse(body) : {};
              } catch {
                req.body = {};
              }

              // Ensure res helper functions exist for local middleware
              if (!res.status) {
                res.status = function (code) {
                  res.statusCode = code;
                  return res;
                };
              }

              if (!res.json) {
                res.json = function (data) {
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify(data));
                  return res;
                };
              }

              // Inject env variables into process.env if loaded from .env/.env.local
              if (env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY) {
                process.env.OPENAI_API_KEY = env.OPENAI_API_KEY;
              }

              try {
                await chatHandler(req, res);
              } catch (err) {
                console.error('Local dev /api/chat error:', err);
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Internal Server Error' }));
              }
            });
            return;
          }
        }

        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), localApiPlugin(env)],
  };
});
