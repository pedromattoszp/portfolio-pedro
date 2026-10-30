// Local preview only. Vercel continues to serve the static files directly.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.argv[2] || 3000);
const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpeg': 'image/jpeg',
    '.jpg': 'image/jpeg',
    '.pdf': 'application/pdf'
};

const server = createServer(async (request, response) => {
    try {
        const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
        const file = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
        const segments = pathname.split(/[\\/]/);
        if (!file.startsWith(root + sep) || segments.some((part) => part.startsWith('.'))) {
            response.writeHead(403).end('Forbidden');
            return;
        }
        const body = await readFile(file);
        response.writeHead(200, {
            'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream',
            'Cache-Control': 'no-store'
        }).end(body);
    } catch (error) {
        response.writeHead(error instanceof URIError ? 400 : 404).end('Not found');
    }
});

server.on('error', (error) => {
    console.error(error.code === 'EADDRINUSE' ? `Porta ${port} ocupada. Escolha outra: node tools/serve.mjs 3001` : error.message);
    process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => console.log(`Portfólio local: http://127.0.0.1:${port}`));
