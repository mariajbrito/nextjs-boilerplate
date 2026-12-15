/**
 * Confirma que as ligacoes dos menus do cabecalho chegam ao HTML de cada rota.
 *
 * Porque isto existe: os tres menus com filhos do computador estavam dentro de
 * {open && ...}. No pre-render esse estado e sempre falso, por isso o HTML
 * servido trazia so os botoes e nenhuma das ligacoes. Agora a lista e sempre
 * renderizada e, fechada, leva a classe hidden, que e display:none.
 *
 * A gaveta do telemovel continua montada so quando abre, de proposito: as
 * ligacoes dela sao as mesmas, e duplica-las so engordava as 53 paginas. Por
 * isso o {mobileOpen && ...} nao e erro, e o {open && ...} e.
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

/* 3. os tres paineis do computador estao sempre montados e escondidos */
const nMenus = Object.keys(MENUS).length;
for (const p of paginas) {
  const escondidos = (p.html.match(/class="hidden"/g) || []).length;
  if (escondidos !== nMenus) {
    erros.push(`${p.rota}: esperava ${nMenus} paineis com class="hidden", encontrei ${escondidos}`);
  }
  if (p.html.includes('aria-hidden="false"')) erros.push(`${p.rota}: tem aria-hidden="false"`);
}

/* 4. ninguem voltou a por o painel do computador dentro de {open && ...}.
      O {mobileOpen && ...} da gaveta e de proposito e nao conta. */
/* O padrao exige o parentese de abertura do JSX, "{open && (", para nao
   apanhar o "{open && ...}" que os comentarios deste ficheiro citam. */
if (/\{\s*open\s*&&\s*\(/.test(header)) {
  erros.push('Header.jsx: o painel do computador voltou a {open && ...}, e sai do HTML pre-renderizado');
}
if (!header.includes("className={open ? 'menu-surge' : 'hidden'}")) {
  erros.push('Header.jsx: o painel do computador deixou de usar className hidden quando fechado');
}

/* 5. as cinco paginas inglesas deixaram de ser orfas */
for (const u of EN) {
  const de = paginas.filter((p) => p.rota !== u && p.html.includes(`href="${u}"`));
  if (de.length === 0) erros.push(`${u}: continua orfa, nenhuma pagina lhe liga`);
}

/* 6. quantas ligacoes internas apontam para URLs do menu */
const urlsMenu = [...new Set(Object.values(MENUS).flat())];
let somaRecebidas = 0;
for (const u of urlsMenu) {
  somaRecebidas += paginas.filter((p) => p.rota !== u && p.html.includes(`href="${u}"`)).length;
}

/* Relatorio */
console.log(`paginas em dist/:              ${paginas.length}`);
console.log(`URLs distintos nos menus:      ${urlsMenu.length}`);
for (const [g, urls] of Object.entries(MENUS)) {
  console.log(`  ${g}: ${new Set(urls).size} URLs distintos, ${urls.length} entradas`);
}
console.log(`paineis por pagina:            ${nMenus}, todos com class="hidden" quando fechados`);
console.log(`gaveta do telemovel:           montada so quando abre ({mobileOpen && ...})`);
console.log(`aria-hidden="false":           ${paginas.some((p) => p.html.includes('aria-hidden="false"')) ? 'PRESENTE' : 'nenhum'}`);
console.log(`ligacoes internas para URLs do menu: ${somaRecebidas}`);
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
  console.log('\ntudo certo: todas as ligacoes dos menus estao nas 53 paginas, e os paineis fechados estao fora de cena.');
}
