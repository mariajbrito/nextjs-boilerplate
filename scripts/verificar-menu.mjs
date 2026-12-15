/**
 * Confirma que as ligacoes dos menus do cabecalho chegam ao HTML de cada rota.
 *
 * Porque isto existe: os tres menus com filhos estavam dentro de {open && ...}
 * e de {mobileOpen && ...}. No pre-render esse estado e sempre falso, por isso
 * o HTML servido trazia so os botoes e nenhuma das ligacoes. Agora as listas
 * sao renderizadas sempre e escondidas com a classe hidden. A forma de essa
 * garantia se perder de novo sem ninguem reparar e alguem voltar a por o
 * {open && ...}: o site continuava a funcionar no browser e o HTML voltava a
 * sair vazio. Este script falha nesse caso.
 *
 * Correr depois de "npm run build":
 *   node scripts/verificar-menu.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');

const { PRODUCT_MENU } = await import(pathToFileURL(path.join(root, 'src/config/productMenu.js')).href);

/* Os filhos de "Solucoes" e "Regioes" sao lidos do proprio Header, para o
   script nao ter uma copia da lista que pudesse ficar dessincronizada. */
const header = await fs.readFile(path.join(root, 'src/components/Header.jsx'), 'utf8');
const nav = header.slice(header.indexOf('const NAV = ['), header.indexOf('\n];', header.indexOf('const NAV = [')));
function filhosDe(rotulo, seguinte) {
  const t = nav.slice(nav.indexOf(`label: '${rotulo}'`), nav.indexOf(`label: '${seguinte}'`));
  const i = t.indexOf('children: [');
  return i === -1 ? [] : [...t.slice(i).matchAll(/path: '([^']+)'/g)].map((m) => m[1]);
}

const MENUS = {
  Produtos: PRODUCT_MENU.filter((x) => x.path).map((x) => x.path),
  'Soluções': filhosDe('Soluções', 'Regiões'),
  'Regiões': filhosDe('Regiões', 'Blogue'),
};

const EN = [
  '/en/solutions/eliminate-moisture',
  '/en/solutions/reduce-heating-costs',
  '/en/solutions/outdoor-comfort',
  '/en/solutions/sustainable-business',
  '/en/solutions/natural-cooling',
];

/* Todos os index.html de dist/ */
const paginas = [];
async function varrer(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await varrer(p);
    else if (e.name === 'index.html') {
      const rel = path.relative(distDir, path.dirname(p)).split(path.sep).join('/');
      paginas.push({ rota: rel === '' ? '/' : '/' + rel, html: await fs.readFile(p, 'utf8') });
    }
  }
}
await varrer(distDir);

const erros = [];

/* 1. o numero de paginas nao mudou */
if (paginas.length !== 53) erros.push(`esperava 53 paginas em dist/, encontrei ${paginas.length}`);

/* 2. cada URL do menu esta em todas as paginas, como <a href> */
const todos = [...new Set(Object.values(MENUS).flat())];
for (const [grupo, urls] of Object.entries(MENUS)) {
  for (const u of new Set(urls)) {
    const semEle = paginas.filter((p) => !p.html.includes(`href="${u}"`)).map((p) => p.rota);
    if (semEle.length) {
      erros.push(
        `${grupo}: ${u} falta em ${semEle.length} pagina(s)` +
          (semEle.length <= 6 ? ': ' + semEle.join(', ') : '')
      );
    }
  }
}

/* 3. os paineis fechados estao escondidos por classe, nao por outra via */
const amostra = paginas.find((p) => p.rota === '/lisboa') ?? paginas[0];
const escondidos = (amostra.html.match(/class="hidden"/g) || []).length;
if (escondidos < 8) erros.push(`esperava pelo menos 8 paineis com class="hidden" em ${amostra.rota}, encontrei ${escondidos}`);
if (amostra.html.includes('aria-hidden="false"')) erros.push(`${amostra.rota}: tem aria-hidden="false", que nao devia existir`);

/* 4. as cinco paginas inglesas deixaram de ser orfas */
for (const u of EN) {
  const de = paginas.filter((p) => p.rota !== u && p.html.includes(`href="${u}"`)).map((p) => p.rota);
  if (de.length === 0) erros.push(`${u}: continua orfa, nenhuma pagina lhe liga`);
}

/* Relatorio */
console.log(`paginas em dist/:            ${paginas.length}`);
console.log(`URLs distintos nos menus:    ${todos.length}`);
for (const [g, urls] of Object.entries(MENUS)) {
  console.log(`  ${g}: ${new Set(urls).size} URLs distintos`);
}
console.log(`paineis escondidos em ${amostra.rota}: ${escondidos} com class="hidden"`);
console.log(`aria-hidden="false":         ${amostra.html.includes('aria-hidden="false"') ? 'PRESENTE' : 'nenhum'}`);
console.log('\nligacoes recebidas pelas paginas inglesas:');
for (const u of EN) {
  const de = paginas.filter((p) => p.rota !== u && p.html.includes(`href="${u}"`)).map((p) => p.rota);
  console.log(`  ${u.padEnd(40)} ${String(de.length).padStart(2)}  ${de.join(', ') || '(ORFA)'}`);
}

if (erros.length) {
  console.log(`\nERROS (${erros.length}):`);
  for (const e of erros) console.log(`  - ${e}`);
  process.exitCode = 1;
} else {
  console.log('\ntudo certo: todas as ligacoes dos menus estao nas 53 paginas.');
}
