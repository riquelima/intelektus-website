/* ==========================================================
   sync-jogo · copia o jogo para dentro do site principal

   O jogo vive em game/ (fonte única da verdade), dentro deste repositório.
   Este script o publica em public/jogo/, de onde o Vite o
   copia para dist/jogo/ — assim o site principal serve
   /jogo/ no mesmo deploy, sem duplicar o código no repositório.

   Uso: node scripts/sync-jogo.mjs
   ========================================================== */
import { cp, rm, mkdir, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = resolve(aqui, '..');
const origem = resolve(raiz, 'game');
const destino = join(raiz, 'public', 'jogo');

const IGNORAR = new Set(['node_modules', '.git', '.DS_Store']);

if (!existsSync(origem)) {
  console.error(`[sync-jogo] origem não encontrada: ${origem}`);
  process.exit(1);
}

await rm(destino, { recursive: true, force: true });
await mkdir(destino, { recursive: true });

await cp(origem, destino, {
  recursive: true,
  filter: (src) => {
    const nome = src.split('/').pop();
    return !IGNORAR.has(nome);
  },
});

async function contar(dir) {
  let n = 0;
  for (const item of await readdir(dir)) {
    const p = join(dir, item);
    const s = await stat(p);
    if (s.isDirectory()) n += await contar(p);
    else n++;
  }
  return n;
}

const arquivos = await contar(destino);
console.log(`[sync-jogo] ${arquivos} arquivos copiados para public/jogo/`);
