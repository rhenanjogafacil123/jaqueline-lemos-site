import { cp, mkdir, rm, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Publica somente o site. Documentação, AGENTS.md e arquivos internos ficam fora.
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const out = join(root, 'dist');
const files = ['index.html', 'styles.css', 'mea-theme.css', 'app.js', 'site-data.js', 'planejamento.html'];
for (const name of files) await readFile(join(root, name));
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const name of files) await cp(join(root, name), join(out, name));
await cp(join(root, 'assets'), join(out, 'assets'), { recursive: true });
console.log('Build estático concluído: somente arquivos públicos em dist/.');
