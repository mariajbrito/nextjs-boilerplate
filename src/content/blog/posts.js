/**
 * Registo dos artigos do blogue.
 *
 * Este ficheiro e propositadamente JavaScript simples, sem JSX e sem o alias
 * "@/": alem do browser, e importado diretamente pelo Node em
 * scripts/sitemap.mjs e scripts/prerender.mjs, atraves de src/config/routes.js.
 * Meter JSX aqui partia o build.
 *
 * O texto de cada artigo vive num componente proprio em src/content/blog/,
 * associado ao slug pelo registo em src/content/blog/bodies.jsx.
 *
 * PARA PUBLICAR UM ARTIGO NOVO, bastam dois passos:
 *   1. acrescentar uma entrada no inicio de POSTS, aqui em baixo
 *   2. criar o ficheiro com o texto em src/content/blog/ e regista-lo em
 *      src/content/blog/bodies.jsx, com o mesmo slug
 *
 * A rota, o sitemap, a pagina pre-renderizada, a listagem e os dados
 * estruturados passam a existir sozinhos.
 *
 * Campos de cada artigo:
 *   slug         parte final do URL, /blogue/<slug>. So minusculas e hifens.
 *   title        titulo do artigo, usado no <h1> e na listagem
 *   seoTitle     titulo para o separador e para o Google. Ate 60 caracteres,
 *                acima disso o resultado de pesquisa corta. Omitir usa title.
 *   description  meta description, entre 120 e 160 caracteres
 *   excerpt      resumo mostrado no cartao da listagem
 *   date         data de publicacao em AAAA-MM-DD
 *   updated      data da ultima revisao, opcional
 *   author       nome do autor
 *   authorImage  retrato do autor, mostrado em pequeno junto ao nome
 *   image        imagem de destaque, caminho a partir de /public
 *   imageAlt     texto alternativo da imagem, descritivo e nao decorativo
 *   imageW/imageH  dimensoes reais do ficheiro, em pixeis. Servem para o
 *                browser reservar o espaco certo antes de a imagem carregar.
 *                Erradas, a pagina salta durante o carregamento, o que conta
 *                como Cumulative Layout Shift e penaliza o SEO.
 *   imageRatio   proporcao a que a capa e mostrada, opcional. Vale no topo do
 *                artigo e nos cartoes da listagem do blogue. Sem ela a imagem
 *                e cortada a 3/2, que serve a maioria das fotografias. Uma
 *                capa com texto perto das margens deve indicar aqui a sua
 *                proporcao real, por exemplo '16 / 9', senao o corte come as
 *                palavras dos lados.
 *   cardImage    segunda capa, so para o cartao em destaque da listagem e so
 *                a partir do md, opcional. Ali a imagem fica numa coluna alta
 *                ao lado do texto, e uma capa larga nao tem como encher esse
 *                espaco sem ser cortada. Uma versao mais quadrada da mesma
 *                arte resolve. Abaixo do md o cartao passa a ocupar a largura
 *                toda e volta a usar image com o imageRatio, por isso nenhum
 *                telemovel chega a descarregar este ficheiro. Sem o campo, o
 *                cartao usa image em todos os tamanhos, como sempre usou.
 *   tags         etiquetas curtas mostradas no cartao e no artigo
 *   readingMin   tempo de leitura estimado, em minutos
 *   faqs         perguntas e respostas do artigo, opcional. Texto simples, sem
 *                marcacao, porque e daqui que sai ao mesmo tempo a seccao
 *                visivel do artigo e o FAQPage dos dados estruturados. O Google
 *                exige que a resposta marcada esteja visivel na pagina, e ter
 *                uma unica origem e o que garante que as duas nunca divergem.
 */

export const BLOG_BASE = '/blogue';

export const POSTS = [
  {
    slug: 'aquecimento-esplanadas-infravermelhos-ou-gas',
    title: 'Aquecimento para esplanadas: o que funciona mesmo no inverno',
    seoTitle: 'Aquecimento para esplanadas: o que funciona no inverno',
    description:
      'Infravermelhos ou gás na esplanada? O que muda na instalação, na manutenção e no uso, e como escolher entre torres portáteis e aparelhos fixos.',
    excerpt:
      'Ao ar livre, aquecer o ar é dinheiro deitado fora: o calor sobe e vai-se embora. Como funcionam os infravermelhos, o que muda mesmo em relação ao gás e o que perguntar antes de equipar uma esplanada.',
    date: '2026-12-08',
    author: 'Eduardo Catarino',
    authorImage: '/eduardocatarino.jpg',
    image: '/aquecimento-esplanadas-capa-v2.webp',
    imageAlt:
      'Quatro pessoas à volta de uma mesa de madeira numa esplanada envidraçada, a rir e a beber vinho tinto, com um aquecedor de infravermelhos aceso montado num poste junto à mesa',
    imageW: 1600,
    imageH: 900,
    imageRatio: '16 / 9',
    cardImage: '/aquecimento-esplanadas-card-v2.webp',
    tags: ['Aquecimento exterior', 'Esplanadas', 'Aconselhamento técnico'],
    readingMin: 6,
    faqs: [
      {
        question: 'A esplanada é coberta ou está exposta à chuva?',
        answer:
          'É a primeira pergunta, porque muda o tipo de aparelho e a forma de o montar. Numa esplanada coberta, numa pérgola ou num alpendre cabem modelos fixos de parede ou de teto, como os SRP eWave, com classificação IP55 e certificação para interior e exterior. Num espaço aberto, sem nada por cima, as torres ComfortSun com IP 65 são práticas por serem móveis e por serem estanques ao pó. Quanto à água, o IP 65, o IP55 e o IP 25 têm todos o mesmo segundo dígito, por isso a proteção contra água é a mesma nos três: o que muda entre eles é a proteção contra o pó e contra o contacto.',
      },
      {
        question: 'Que área é preciso aquecer, e com quantos aparelhos?',
        answer:
          'O calor dos infravermelhos é direcional: aquece quem está à frente dele, não a esplanada toda. As torres ComfortSun de 2000 W e os modelos CS 2000BT e CS 2800BT cobrem até 14 m² cada um. Contar as mesas que quer servir dá logo uma ideia do número de aparelhos, e é esse número, e não a potência de um só, que resolve um espaço inteiro.',
      },
      {
        question: 'O aquecedor fica fixo ou muda de sítio?',
        answer:
          'As torres ComfortSun são de uso móvel, sem instalação permanente, e vão para onde a esplanada estiver nesse dia. Os modelos fixos montam-se em parede ou teto, e os SRP eWave têm inclinação regulável e caixa de ligação estanque já integrada no corpo do aparelho. Há ainda suportes móveis telescópicos até 210 cm de altura e braçadeiras para fixar ao tubo de um chapéu de sol, em secções até 40 mm.',
      },
      {
        question: 'A luz do aquecedor incomoda ao jantar?',
        answer:
          'Depende da tecnologia. Os infravermelhos de onda curta, como os Solamagic, dão luz, e é por isso que existe a opção Low Glare. Nos ComfortSun Deluxe a lâmpada Low Glare vem incluída e há opção Dark Glare. Se o ambiente noturno não pode mudar nada, os SRP eWave são de onda média e não emitem luz visível.',
      },
      {
        question: 'Que ligação elétrica existe no local?',
        answer:
          'Convém saber antes de escolher, não depois. Os ComfortSun da linha profissional têm opções de ficha simples, interruptor ou cabo integrado. Os SRP eWave vão de 1500 W a 4500 W e existem em versão monofásica ou trifásica. É a instalação elétrica do sítio que limita o que lá pode ser ligado, e não o contrário.',
      },
      {
        question: 'Quanta manutenção vou ter pela frente?',
        answer:
          'Nos aquecedores elétricos de infravermelhos não há peças móveis nem manutenção regular. Não há botijas para trocar nem queimador para inspecionar. Os SRP eWave têm anodização espessa e resistente à corrosão, com garantia de substituição completa do aparelho.',
      },
    ],
  },
  {
    slug: 'piso-radiante-eletrico-preco-consumo-instalacao',
    title: 'Piso radiante elétrico: preço, consumo e instalação',
    description:
      'Quanto custa o piso radiante elétrico, quanto consome e como se instala numa casa nova ou numa remodelação. Um guia do Eduardo Catarino.',
    excerpt:
      'Quanto custa o piso radiante elétrico, quanto consome e como se instala numa casa nova ou numa remodelação. As respostas às perguntas que mais ouço.',
    date: '2026-12-02',
    author: 'Eduardo Catarino',
    authorImage: '/eduardocatarino.jpg',
    image: '/capa-video-piso-radiante.webp',
    imageAlt:
      'Mulher descalça deitada sobre um tapete creme a escrever num papel, com uma caneca ao lado e o logótipo AHT, e por baixo do pavimento a malha de aquecimento do piso radiante elétrico',
    imageW: 1280,
    imageH: 720,
    imageRatio: '16 / 9',
    tags: ['Aquecimento', 'Piso radiante', 'Aconselhamento técnico'],
    readingMin: 4,
  },
  {
    slug: 'o-cliente-e-rei-ou-sera-que-nao',
    title: 'O cliente é rei… ou será que não?',
    seoTitle: 'O cliente é rei, ou será que não?',
    description:
      'Nem sempre dizer que sim é servir bem o cliente. Dois casos reais: uma pedra de 900 W para 50 m² e uma igreja com nove metros de pé-direito.',
    excerpt:
      'Uma sala de 50 m² com uma pedra de 900 W. Uma igreja de nove metros de pé-direito aquecida a ar condicionado portátil. Dois casos em que aceitar o pedido do cliente sem o alertar seria o pior serviço a prestar-lhe.',
    date: '2026-11-23',
    author: 'Eduardo Catarino',
    authorImage: '/eduardocatarino.jpg',
    image: '/oclienteerei.webp',
    imageAlt:
      'Homem de fato preto com uma coroa dourada na cabeça e ar surpreendido, ao lado do título «O cliente é rei, ou será que não?»',
    imageW: 1600,
    imageH: 900,
    imageRatio: '16 / 9',
    cardImage: '/clienterei.webp',
    tags: ['Aconselhamento técnico', 'Conforto térmico', 'Soluções à medida'],
    readingMin: 5,
  },
  {
    slug: 'mais-um-blogue-e-este-fazia-mesmo-falta',
    title: 'Mais um blogue, e este fazia mesmo falta!',
    seoTitle: 'Mais um blogue, e este fazia mesmo falta',
    description:
      'Trinta anos de experiência comercial com produtos fora da caixa. Seis soluções inovadoras e pouco conhecidas para aquecer, arrefecer e proteger a sua casa.',
    excerpt:
      'Porque é que mais um blogue faz falta? Porque há soluções que existem há vinte ou trinta anos, funcionam, e continuam desconhecidas da maioria das pessoas. Aqui ficam seis delas.',
    date: '2026-11-02',
    updated: '2026-12-17',
    author: 'Eduardo Catarino',
    authorImage: '/eduardocatarino.jpg',
    image: '/aquecimentopolivalente.webp',
    imageAlt:
      'Sala de estar clara com janela para o jardim e um aquecedor de infravermelhos junto ao sofá',
    imageW: 1024,
    imageH: 1024,
    tags: ['Soluções inovadoras', 'Conforto térmico', 'Eficiência energética'],
    readingMin: 3,
  },
];

/** Caminho publico de um artigo, por exemplo /blogue/o-meu-artigo */
export function postPath(slug) {
  return `${BLOG_BASE}/${slug}`;
}

/** Artigos do mais recente para o mais antigo. */
export function postsByDate() {
  return [...POSTS].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/** Um artigo pelo slug, ou undefined se nao existir. */
export function findPost(slug) {
  return POSTS.find((p) => p.slug === slug);
}

/** Titulo a usar nos metadados, que pode ser mais curto do que o do <h1>. */
export function postSeoTitle(post) {
  return post.seoTitle || post.title;
}

/**
 * Data por extenso em portugues, por exemplo "2 de novembro de 2026".
 *
 * Escrita a mao em vez de Intl.DateTimeFormat porque a pre-renderizacao corre
 * em Node, onde a locale pt-PT pode nao estar instalada, e o resultado tem de
 * ser igual no servidor e no browser para nao haver salto de hidratacao.
 */
const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

export function formatDate(iso) {
  const [ano, mes, dia] = iso.split('-').map(Number);
  return `${dia} de ${MESES[mes - 1]} de ${ano}`;
}
