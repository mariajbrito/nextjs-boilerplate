/**
 * Confirma que o texto pre-preenchido dos links de contacto chegou mesmo ao
 * HTML pre-renderizado, pagina a pagina.
 *
 * Porque isto existe: a frase e calculada durante o render do servidor, e a
 * forma de a partir sem dar por isso seria mover esse calculo para um
 * useEffect. O HTML continuaria a ser gerado, mas sairia sem o texto, e so se
 * notaria em producao. Este script le os ficheiros de dist/ e falha o build
 * mental antes disso: compara o que esta no disco com o que src/config/
 * contactos.js diz que devia estar.
 *
 * Correr depois de "npm run build":
 *   node scripts/verificar-contactos.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');

const carregar = (p) => import(pathToFileURL(path.join(root, p)).href);
const { ROUTES } = await carregar('src/config/routes.js');
const { COMPANY } = await carregar('src/config/company.js');
const { whatsappDe, emailDe, fraseDe, assuntoDe } = await carregar('src/config/contactos.js');

const WA_NUMERO = COMPANY.phoneBare.replace(/\D/g, '');

/** '/' -> 'index.html'; '/products/drymat' -> 'products/drymat/index.html' */
function ficheiroDe(rota) {
  return rota === '/' ? 'index.html' : path.join(rota.replace(/^\//, ''), 'index.html');
}

/**
 * Todos os href de contacto da empresa presentes no HTML, ja descodificados.
 *
 * Os botoes de partilha do blogue tambem apontam para wa.me, mas sem numero
 * (wa.me/?text=), por isso o padrao exige o numero e nao os apanha.
 */
function linksDaPagina(html) {
  const wa = [...html.matchAll(new RegExp(`https://wa\\.me/${WA_NUMERO}\\?text=([^"'\\s]*)`, 'g'))]
    .map((m) => decodeURIComponent(m[1]));

  const email = [...html.matchAll(/mailto:[^"'?\s]+\?subject=([^"'&\s]*)&amp;body=([^"'\s]*)/g)]
    .map((m) => ({ assunto: decodeURIComponent(m[1]), corpo: decodeURIComponent(m[2]) }));

  const tel = [...html.matchAll(/href="(tel:[^"]*)"/g)].map((m) => m[1]);

  return { wa, email, tel };
}

const erros = [];
const avisos = [];
let verificadas = 0;
let totalWa = 0;
let totalEmail = 0;
let totalTel = 0;

for (const { path: rota } of ROUTES) {
  const ficheiro = path.join(distDir, ficheiroDe(rota));

  let html;
  try {
    html = await fs.readFile(ficheiro, 'utf8');
  } catch {
    erros.push(`${rota}: ficheiro em falta (${path.relative(root, ficheiro)})`);
    continue;
  }

  verificadas++;
  const { wa, email, tel } = linksDaPagina(html);
  totalWa += wa.length;
  totalEmail += email.length;
  totalTel += tel.length;

  const fraseEsperada = fraseDe(rota);
  const assuntoEsperado = assuntoDe(rota);

  // 1. A frase certa esta presente, pelo menos uma vez.
  if (wa.length === 0) {
    erros.push(`${rota}: nenhum link de WhatsApp com ?text=`);
  } else if (!wa.includes(fraseEsperada)) {
    erros.push(`${rota}: WhatsApp sem a frase esperada\n      esperado: ${fraseEsperada}\n      obtido:   ${wa[0]}`);
  }

  if (email.length === 0) {
    erros.push(`${rota}: nenhum link de email com ?subject= e &body=`);
  } else if (!email.some((e) => e.assunto === assuntoEsperado && e.corpo === fraseEsperada)) {
    erros.push(
      `${rota}: email sem o assunto ou o corpo esperados\n` +
        `      esperado: ${assuntoEsperado} | ${fraseEsperada}\n` +
        `      obtido:   ${email[0].assunto} | ${email[0].corpo}`
    );
  }

  // 2. Nenhuma frase de outra pagina. Varias rotas partilham a mesma frase de
  //    proposito (as genericas, e as duas que se chamam "Reduzir Custos de
  //    Aquecimento"), por isso a regra e por valor, nao por rota.
  for (const f of new Set(wa)) {
    if (f !== fraseEsperada) erros.push(`${rota}: WhatsApp com a frase de outra pagina: ${f}`);
  }
  for (const e of email) {
    if (e.corpo !== fraseEsperada) erros.push(`${rota}: email com a frase de outra pagina: ${e.corpo}`);
    if (e.assunto !== assuntoEsperado) erros.push(`${rota}: email com o assunto de outra pagina: ${e.assunto}`);
  }

  // 3. O link de telefone continua a existir e sem texto, que o tel: nao leva.
  if (tel.length === 0) avisos.push(`${rota}: sem link de telefone`);
  for (const t of tel) {
    if (t.includes('?')) erros.push(`${rota}: link de telefone com parametros: ${t}`);
  }

  // 4. O numero do wa.me ficou normalizado, sem o +.
  if (html.includes('wa.me/+')) erros.push(`${rota}: ainda existe um link wa.me/+`);
}

// 5. Varrimento global, para apanhar paginas fora de ROUTES.
const comMais = [];
async function varrer(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await varrer(p);
    else if (e.name.endsWith('.html')) {
      const html = await fs.readFile(p, 'utf8');
      if (html.includes('wa.me/+')) comMais.push(path.relative(distDir, p));
    }
  }
}
await varrer(distDir);
for (const f of comMais) erros.push(`${f}: link wa.me/+ fora das rotas verificadas`);

console.log(`rotas em routes.js:      ${ROUTES.length}`);
console.log(`paginas verificadas:     ${verificadas}`);
console.log(`links de WhatsApp:       ${totalWa}`);
console.log(`links de email:          ${totalEmail}`);
console.log(`links de telefone:       ${totalTel}`);

if (avisos.length) {
  console.log(`\navisos (${avisos.length}):`);
  for (const a of avisos) console.log(`  - ${a}`);
}

if (erros.length) {
  console.log(`\nERROS (${erros.length}):`);
  for (const e of erros) console.log(`  - ${e}`);
  process.exitCode = 1;
} else {
  console.log('\ntudo certo: cada pagina tem a sua frase, nenhuma tem a de outra.');
}
