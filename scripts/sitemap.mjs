/**
 * Gera public/sitemap.xml a partir de src/config/routes.js e
 * public/sitemap-videos.xml a partir de src/content/videos/videos.js.
 *
 * Antes o sitemap era escrito a mao e tinha de ser lembrado a cada pagina nova.
 * Passando a ser gerado, uma rota nova entra no sitemap sozinha.
 *
 * O sitemap de videos e um segundo ficheiro, e nao mais umas linhas no
 * primeiro, porque o Google so le os campos de video (miniatura, leitor,
 * duracao) num sitemap que declare o espaco de nomes de video. As paginas dos
 * videos continuam tambem no sitemap normal: um URL em dois sitemaps nao e
 * problema, e assim nenhum dos dois fica com um buraco.
 *
 * O lastmod diz quando cada pagina mudou de facto. Antes levava a data do
 * build, o que punha as 52 rotas com a data de hoje a cada publicacao, mesmo
 * as que nao tinham mudado numa letra. Um sitemap que anuncia tudo como novo
 * nao da informacao nenhuma, e o Google aprende a ignorar o campo.
 *
 * Nada aqui depende da data em que o build corre: duas publicacoes do mesmo
 * commit produzem ficheiros identicos.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { ROUTES } = await import(pathToFileURL(path.join(root, 'src', 'config', 'routes.js')).href);
const videos = await import(pathToFileURL(path.join(root, 'src', 'content', 'videos', 'videos.js')).href);
const posts = await import(pathToFileURL(path.join(root, 'src', 'content', 'blog', 'posts.js')).href);

const BASE = 'https://www.evolucom.pt';

/** Escapa o que nao pode ir cru dentro de um elemento XML. */
const esc = (texto) =>
  String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/* ---------------------------------------------------------------------------
   Datas
   --------------------------------------------------------------------------- */

/** Corre git e devolve a saida limpa, ou null se o comando falhar. */
function git(...args) {
  try {
    return execFileSync('git', args, {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

/**
 * O historico de git da para datar as paginas?
 *
 * Em desenvolvimento da sempre. No build do Vercel nao e garantido: a
 * plataforma clona em profundidade reduzida, e num clone shallow o
 * "git log -1" de qualquer ficheiro devolve o unico commit que veio, isto e, a
 * data da publicacao outra vez, agora disfarcada de data da pagina. Era o
 * mesmo erro de que este ficheiro se livrou, so por outro caminho.
 *
 * Quando o historico nao serve, as paginas datadas por commit saem sem
 * lastmod. O campo e opcional no protocolo, e nao declarar nada e melhor do
 * que declarar uma data falsa. Os artigos do blogue e os videos nao dependem
 * disto, as datas deles vem do conteudo e aparecem sempre.
 */
const HISTORICO_FIAVEL =
  git('rev-parse', '--git-dir') !== null &&
  git('rev-parse', '--is-shallow-repository') === 'false';

const cacheGit = new Map();

/** Data do ultimo commit que alterou um ficheiro, ou null. */
function dataDeCommit(ficheiro) {
  if (!HISTORICO_FIAVEL) return null;
  if (!cacheGit.has(ficheiro)) {
    const saida = git('log', '-1', '--format=%cs', '--', ficheiro);
    cacheGit.set(ficheiro, /^\d{4}-\d{2}-\d{2}$/.test(saida ?? '') ? saida : null);
  }
  return cacheGit.get(ficheiro);
}

/** A mais recente de um conjunto de datas ISO, ignorando as vazias. */
const maisRecente = (...datas) => datas.filter(Boolean).sort().at(-1) ?? null;

/* ---------------------------------------------------------------------------
   Que ficheiro desenha cada rota
   --------------------------------------------------------------------------- */

/**
 * Mapa rota -> ficheiro da pagina, lido de src/AppShell.jsx.
 *
 * Lido e nao repetido a mao aqui pela mesma razao que as rotas do blogue sao
 * derivadas em routes.js: uma lista repetida e uma lista que fica
 * dessincronizada. O AppShell ja diz, numa linha por rota, que componente a
 * desenha e de que ficheiro vem.
 *
 * Se a leitura falhar, nenhuma rota fica sem ser notada: o build para com a
 * lista das rotas sem ficheiro, em vez de publicar um sitemap sem datas.
 */
const appShell = await fs.readFile(path.join(root, 'src', 'AppShell.jsx'), 'utf8');

const FICHEIRO_POR_ROTA = (() => {
  const componentes = new Map();
  for (const [, nome, caminho] of appShell.matchAll(
    /const (\w+) = lazy\(\(\) => import\('@\/(pages\/[^']+)'\)\)/g
  )) {
    componentes.set(nome, `src/${caminho}.jsx`);
  }
  for (const [, nome, caminho] of appShell.matchAll(
    /^import (\w+) from '@\/(pages\/[^']+)';$/gm
  )) {
    componentes.set(nome, `src/${caminho}.jsx`);
  }

  const mapa = new Map();
  for (const [, rota, componente] of appShell.matchAll(
    /<Route path="([^"]+)" element=\{<(\w+)/g
  )) {
    if (componentes.has(componente)) mapa.set(rota, componentes.get(componente));
  }
  return mapa;
})();

/* ---------------------------------------------------------------------------
   lastmod de cada rota
   --------------------------------------------------------------------------- */

const { VIDEOS, VIDEOS_BASE, videoPath, videoCover, videoEmbedUrl, videoIsoDate } = videos;
const { POSTS, BLOG_BASE } = posts;

/** Data de publicacao, ou de revisao quando existe, de cada artigo e video. */
const dataDoItem = (item) => item.updated || item.date;

/** Essas datas indexadas pela rota respetiva. */
const DATA_DO_CONTEUDO = new Map([
  ...POSTS.map((p) => [`${BLOG_BASE}/${p.slug}`, dataDoItem(p)]),
  ...VIDEOS.map((v) => [`${VIDEOS_BASE}/${v.slug}`, dataDoItem(v)]),
]);

const semFicheiro = [];

/**
 * Quando a pagina de uma rota mudou, ou null se nao se souber.
 *
 * Os artigos e os videos sao datados pelo conteudo. As listagens /blogue e
 * /videos contam tambem com o item mais recente, porque o que as muda aos
 * olhos de quem as le e um artigo novo, e esse entra por posts.js e nao pelo
 * ficheiro da listagem. As restantes paginas vao pelo ultimo commit que lhes
 * mexeu no ficheiro.
 */
function lastmodDe(rota) {
  if (DATA_DO_CONTEUDO.has(rota)) return DATA_DO_CONTEUDO.get(rota);

  const ficheiro = FICHEIRO_POR_ROTA.get(rota);
  if (!ficheiro) {
    semFicheiro.push(rota);
    return null;
  }
  const doFicheiro = dataDeCommit(ficheiro);

  if (rota === BLOG_BASE) return maisRecente(doFicheiro, ...POSTS.map(dataDoItem));
  if (rota === VIDEOS_BASE) return maisRecente(doFicheiro, ...VIDEOS.map(dataDoItem));
  return doFicheiro;
}

/* ---------------------------------------------------------------------------
   Sitemap das paginas
   --------------------------------------------------------------------------- */

const entradas = ROUTES.map((rota) => ({ ...rota, lastmod: lastmodDe(rota.path) }));

if (semFicheiro.length) {
  throw new Error(
    'Rotas sem ficheiro de pagina conhecido, por isso sem data possivel:\n' +
      semFicheiro.map((r) => `  ${r}`).join('\n') +
      '\nConfirma que a rota esta em src/AppShell.jsx na forma ' +
      '<Route path="..." element={<Componente />} /> e que o componente vem de ' +
      'um import de @/pages/...'
  );
}

const body = entradas
  .map(({ path: p, priority, changefreq, lastmod }) => {
    const loc = p === '/' ? `${BASE}/` : `${BASE}${p}`;
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Gerado por scripts/sitemap.mjs a partir de src/config/routes.js. Nao editar a mao. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

await fs.writeFile(path.join(root, 'public', 'sitemap.xml'), xml, 'utf8');

const semData = entradas.filter((e) => !e.lastmod).length;
console.log(
  `sitemap.xml gerado com ${entradas.length} URLs` +
    (semData
      ? `, ${semData} sem lastmod${HISTORICO_FIAVEL ? '' : ' (historico de git indisponivel ou shallow)'}`
      : '')
);

/* ---------------------------------------------------------------------------
   Sitemap de videos
   --------------------------------------------------------------------------- */

const corpoVideos = VIDEOS.map((v) => {
  const capa = videoCover(v);
  return [
    '  <url>',
    `    <loc>${BASE}${videoPath(v.slug)}</loc>`,
    `    <lastmod>${dataDoItem(v)}</lastmod>`,
    '    <video:video>',
    `      <video:thumbnail_loc>${esc(capa.startsWith('http') ? capa : BASE + capa)}</video:thumbnail_loc>`,
    `      <video:title>${esc(v.title)}</video:title>`,
    `      <video:description>${esc(v.description)}</video:description>`,
    `      <video:player_loc>${esc(videoEmbedUrl(v))}</video:player_loc>`,
    `      <video:publication_date>${videoIsoDate(v)}</video:publication_date>`,
    '      <video:family_friendly>yes</video:family_friendly>',
    '      <video:requires_subscription>no</video:requires_subscription>',
    '      <video:live>no</video:live>',
    `      <video:platform relationship="allow">web mobile tv</video:platform>`,
    '    </video:video>',
    '  </url>',
  ].join('\n');
}).join('\n');

const xmlVideos = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Gerado por scripts/sitemap.mjs a partir de src/content/videos/videos.js. Nao editar a mao. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${corpoVideos}
</urlset>
`;

await fs.writeFile(path.join(root, 'public', 'sitemap-videos.xml'), xmlVideos, 'utf8');
console.log(`sitemap-videos.xml gerado com ${VIDEOS.length} videos`);
