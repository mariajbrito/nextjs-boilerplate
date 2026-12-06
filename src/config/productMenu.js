/**
 * Os grupos do menu "Produtos", por tema.
 *
 * Fica num ficheiro proprio porque tem dois consumidores que nao podem
 * divergir: a lista que abre no cabecalho (src/components/Header.jsx), que
 * serve tambem a gaveta do telemovel, e a coluna "Produtos" do rodape
 * (src/components/Footer.jsx).
 *
 * Os grupos agrupam por problema, nao por tecnologia, e por isso ha produtos
 * que aparecem em dois: o ComfortSun aquece no exterior e no interior, o
 * ClimateCoating trata a humidade e melhora o conforto termico. Repetem-se de
 * proposito, sempre com o mesmo endereco, que e o que esta aqui.
 *
 * badge e a etiqueta que o cabecalho mostra a direita do nome. O rodape nao
 * tem lugar para ela e junta-a ao nome, por isso o texto tem de ler bem das
 * duas maneiras ("Solamagic" + "Premium" da "Solamagic Premium").
 */
export const PRODUCT_GROUPS = [
  {
    group: 'Aquecimento Exterior',
    items: [
      { label: 'Solamagic', path: '/products/solamagic', badge: 'Premium' },
      { label: 'ComfortSun', path: '/products/comfortsun', badge: 'Polivalente' },
      { label: 'SRP eWave', path: '/products/srp-ewave', badge: 'Novidade' },
    ],
  },
  {
    group: 'Aquecimento Interior',
    items: [
      { label: 'Duotherm Radiante', path: '/products/duotherm' },
      { label: 'ComfortSun', path: '/products/comfortsun', badge: 'Polivalente' },
      { label: 'Piso radiante elétrico', path: '/products/piso-radiante' },
      { label: 'Biolareiras Herkell', path: '/products/eco-fireplaces' },
    ],
  },
  {
    group: 'Humidade nas Paredes',
    items: [
      { label: 'Drymat Anti-Humidade', path: '/products/drymat' },
      { label: 'ClimateCoating', path: '/products/climatecoating' },
    ],
  },
  {
    group: 'Conforto Térmico',
    items: [
      { label: 'ClimateCoating', path: '/products/climatecoating' },
      { label: 'Bioclimatizadores', path: '/products/bioclimatizadores' },
    ],
  },
  {
    group: 'Água Quente',
    items: [
      { label: 'Esquentadores elétricos Clage', path: '/products/esquentadores' },
    ],
  },
];

/**
 * Os grupos achatados numa lista de entradas, como o menu do cabecalho a quer:
 * um cabecalho de grupo seguido dos seus produtos. "Todos os Produtos" fica no
 * topo, fora dos grupos, porque leva a grelha completa em /products.
 */
export const PRODUCT_MENU = [
  { label: 'Todos os Produtos', path: '/products' },
  ...PRODUCT_GROUPS.flatMap(({ group, items }) => [{ group }, ...items]),
];
