import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { processContactSubmission } from './server/contactHandler.js';

const MAX_BODY_BYTES = 32 * 1024;

function loadDevVars(rootDir) {
  const filePath = path.join(rootDir, '.dev.vars');
  if (!fs.existsSync(filePath)) return {};
  const vars = {};
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    vars[key] = value;
  }
  return vars;
}

function attachContactMiddleware(middlewares, runtimeEnv) {
  middlewares.use(async (req, res, next) => {
    const urlPath = (req.url || '').split('?')[0];
    if (urlPath !== '/api/contact') {
      next();
      return;
    }

    let bodyText = '';
    if (req.method === 'POST') {
      const chunks = [];
      let totalBytes = 0;
      let tooLarge = false;

      await new Promise((resolve) => {
        req.on('data', (chunk) => {
          totalBytes += chunk.length;
          if (totalBytes > MAX_BODY_BYTES) {
            tooLarge = true;
            return;
          }
          chunks.push(chunk);
        });
        req.on('end', resolve);
        req.on('error', resolve);
      });

      if (tooLarge) {
        res.statusCode = 413;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify({ ok: false, error: 'Payload too large.' }));
        return;
      }

      bodyText = Buffer.concat(chunks).toString('utf8');
    }

    const clientIp = req.socket?.remoteAddress || 'local';
    const result = await processContactSubmission({
      method: req.method,
      bodyText,
      clientIp,
      env: { ...runtimeEnv, ...process.env },
    });

    res.statusCode = result.status;
    for (const [k, v] of Object.entries(result.headers)) {
      res.setHeader(k, v);
    }
    res.end(result.body ? JSON.stringify(result.body) : undefined);
  });
}

function contactApiPlugin(runtimeEnv) {
  return {
    name: 'contact-api-nodemailer',
    configureServer(server) {
      attachContactMiddleware(server.middlewares, runtimeEnv);
    },
    configurePreviewServer(server) {
      attachContactMiddleware(server.middlewares, runtimeEnv);
    },
  };
}

export default defineConfig(({ mode }) => {
  const cwd = process.cwd();
  const runtimeEnv = {
    ...loadDevVars(cwd),
    ...loadEnv(mode, cwd, ''),
  };

  return {
    plugins: [react(), contactApiPlugin(runtimeEnv)],
  };
});
