/** Servidor de desenvolvimento local, sem dependências. Não é um CMS. */
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3000);
const host = '127.0.0.1';
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT deve estar entre 1 e 65535.');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (!['GET', 'HEAD'].includes(req.method || '')) {
    res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end('Método não permitido.');
  }
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url || '/', `http://${host}`).pathname); }
  catch { res.writeHead(400); return res.end('Caminho inválido.'); }
  if (pathname.includes('\0') || pathname.split('/').some(p => p.startsWith('.'))) {
    res.writeHead(403); return res.end('Acesso não permitido.');
  }
  const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + sep)) { res.writeHead(403); return res.end('Acesso não permitido.'); }
  try {
    const info = await stat(file);
    if (!info.isFile()) { res.writeHead(404); return res.end('Arquivo não encontrado.'); }
    const bytes = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Content-Length': bytes.length, 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch (error) {
    const missing = error?.code === 'ENOENT' || error?.code === 'ENOTDIR';
    res.writeHead(missing ? 404 : 500); res.end(missing ? 'Arquivo não encontrado.' : 'Não foi possível ler o arquivo.');
  }
});
server.on('error', error => { console.error(`Não foi possível iniciar o servidor: ${error.message}`); process.exitCode = 1; });
server.listen(port, host, () => console.log(`Site local: http://${host}:${port}\nEncerre com Ctrl+C.`));
