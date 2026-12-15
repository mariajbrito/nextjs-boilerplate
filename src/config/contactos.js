/**
 * Texto pre-preenchido dos links de contacto, por pagina.
 *
 * Porque isto existe: os links de WhatsApp e de email eram iguais em todo o
 * site, por isso uma conversa que chegava nao dizia de onde vinha. Com uma
 * frase diferente por pagina, a propria mensagem identifica a origem, sem
 * instalar nenhuma ferramenta de analise e sem recolher dados de ninguem.
 *
 * Tudo o que se edita para mudar uma frase esta neste ficheiro. As paginas nao
 * escrevem texto nenhum: pedem os links ao hook useContactos().
 *
 * Importante para o pre-render: estas funcoes sao puras e sincronas, e o hook
 * le a rota com useLocation(). Como scripts/prerender.mjs renderiza cada rota
 * dentro de <StaticRouter>, o href ja sai calculado no HTML estatico, sem
 * depender de o JavaScript correr no browser. Nunca mover isto para um
 * useEffect nem usar window aqui, que e o que partiria essa garantia.
 */
import { useLocation } from 'react-router-dom';
import { COMPANY } from './company.js';

/** Numero do WhatsApp so com digitos, que e a forma documentada do wa.me. */
const WA_NUMERO = COMPANY.phoneBare.replace(/\D/g, '');

/**
 * Nome de cada rota, tal como aparece entre aspas na frase.
 *
 * null significa "usar a frase generica": paginas onde nomear a pagina nao
 * ajudaria a perceber o que a pessoa quer (a entrada do site, os contactos, as
 * paginas legais) e os dois artigos de opiniao, cujo titulo nao e um assunto
 * sobre o qual alguem peca um orcamento.
 *
 * Os nomes vem do h1 publicado, encurtados quando o h1 traz dois pontos e uma
 * frase explicativa. Onde o h1 sozinho nao identificava a pagina usou-se o
 * title: e o caso de /about, /real-estate e dos quatro ComfortSun, cujos h1
 * sao apenas "Deluxe", "Especializado", "Polivalente" e "Profissional".
 */
export const NOMES = {
  '/': null,

  // Paginas orientadas ao problema
  '/humidade-nas-paredes': 'Humidade nas Paredes',
  '/aquecimento-sem-obras': 'Aquecimento Sem Obras',
  '/casa-quente-no-verao': 'Casa Quente no Verão',
  '/reduzir-custos-aquecimento': 'Reduzir Custos de Aquecimento',
  '/aquecimento-exterior': 'Aquecedores de Esplanada, Terraço e Varanda',
  '/isolamento-termico': 'Melhoramento Térmico Sem Obras',

  // Produtos
  '/products': 'Os Nossos Produtos',
  '/products/piso-radiante': 'Piso Radiante Elétrico',
  '/products/esquentadores': 'Esquentador Elétrico Sem Gás',
  '/products/climatecoating': 'ClimateCoating®',
  '/products/drymat': 'Drymat®',
  '/products/duotherm': 'Duotherm',
  '/products/bioclimatizadores': 'Bioclimatizadores',
  '/products/solamagic': 'Solamagic',
  '/products/srp-ewave': 'SRP eWave',
  '/products/comfortsun': 'ComfortSun',
  '/products/comfortsun/professional': 'ComfortSun Profissional',
  '/products/comfortsun/deluxe': 'ComfortSun Deluxe',
  '/products/comfortsun/especializado': 'ComfortSun Especializado',
  '/products/comfortsun/polivalente': 'ComfortSun Polivalente',
  '/products/eco-fireplaces': 'Biolareiras Herkell',

  // Solucoes
  '/solutions': 'Soluções de Conforto Térmico e Anti-Humidade',
  '/solutions/eliminate-moisture': 'Eliminar Humidade nas Paredes',
  '/solutions/reduce-heating-costs': 'Reduzir Custos de Aquecimento',
  '/solutions/outdoor-comfort': 'Conforto em Esplanadas e Terraços',
  '/solutions/sustainable-business': 'Negócios Sustentáveis',
  '/solutions/natural-cooling': 'Arrefecimento Natural sem Ar Condicionado',

  // Solucoes em ingles
  '/en/solutions': 'Thermal Comfort and Anti-Moisture Solutions',
  '/en/solutions/eliminate-moisture': 'Eliminate Wall Moisture',
  '/en/solutions/reduce-heating-costs': 'Reduce Heating Costs',
  '/en/solutions/outdoor-comfort': 'Outdoor Patio & Terrace Comfort',
  '/en/solutions/sustainable-business': 'Sustainable Business',
  '/en/solutions/natural-cooling': 'Natural Cooling Without Air Conditioning',

  // Simulador e regioes
  '/simulador': 'Simulador de Pintura',
  '/algarve': 'Algarve',
  '/lisboa': 'Lisboa',
  '/porto': 'Porto',
  '/madeira-acores': 'Açores e Madeira',

  // Blogue: a listagem e uma pagina, os artigos sao artigos
  '/blogue': 'Blogue',
  '/blogue/aquecimento-esplanadas-infravermelhos-ou-gas':
    'Aquecimento para esplanadas: o que funciona mesmo no inverno',
  '/blogue/piso-radiante-eletrico-preco-consumo-instalacao':
    'Piso radiante elétrico: preço, consumo e instalação',
  '/blogue/o-cliente-e-rei-ou-sera-que-nao': null,
  '/blogue/mais-um-blogue-e-este-fazia-mesmo-falta': null,

  // Videos: a listagem e uma pagina, os videos sao videos
  '/videos': 'Vídeos',
  '/videos/piso-radiante-eletrico-como-funciona-consumo-preco':
    'Piso radiante elétrico: como funciona, consumo e preço',
  '/videos/esta-a-comparar-o-que-exatamente': 'Está a comparar o quê exatamente?',

  // Institucionais
  '/about': 'Sobre a Evoluímos Comércio',
  '/contact': null,
  '/real-estate': 'Eduardo Catarino, Consultor Imobiliário',
  '/faqs': 'Perguntas Frequentes',
  '/privacy-policy': null,
  '/terms': null,
};

/** As paginas em ingles falam em ingles. */
function emIngles(rota) {
  return rota === '/en' || rota.startsWith('/en/');
}

/**
 * Como se chama o conteudo na frase. Um artigo do blogue e um "artigo", um
 * video e um "vídeo", tudo o resto e uma "página". As listagens /blogue e
 * /videos sao paginas, por isso a regra olha para o prefixo com barra final.
 */
function tipoDe(rota) {
  if (rota.startsWith('/blogue/')) return 'artigo';
  if (rota.startsWith('/videos/')) return 'vídeo';
  return 'página';
}

/** "a página", "o artigo", "o vídeo". */
const ARTIGO_DEFINIDO = { 'página': 'a', 'artigo': 'o', 'vídeo': 'o' };

/**
 * Frase do WhatsApp e do corpo do email.
 *
 * Uma rota que nao esteja em NOMES cai na frase generica, de proposito: uma
 * pagina nova nunca fica com um link partido, no maximo fica generica ate
 * alguem a acrescentar ao mapa.
 */
export function fraseDe(rota) {
  const nome = NOMES[rota] ?? null;

  if (emIngles(rota)) {
    return nome
      ? `Hi, I saw the «${nome}» page on evolucom.pt and I would like to know more.`
      : 'Hi, I saw the evolucom.pt website and I would like to know more.';
  }

  if (!nome) return 'Olá, vi o site evolucom.pt e gostava de saber mais.';

  const tipo = tipoDe(rota);
  return `Olá, vi ${ARTIGO_DEFINIDO[tipo]} ${tipo} «${nome}» em evolucom.pt e gostava de saber mais.`;
}

/** Assunto do email: curto, porque a frase inteira vai no corpo. */
export function assuntoDe(rota) {
  const nome = NOMES[rota] ?? null;

  if (emIngles(rota)) {
    return nome ? `Page «${nome}» on evolucom.pt` : 'Enquiry via the evolucom.pt website';
  }

  if (!nome) return 'Contacto através do site evolucom.pt';

  const tipo = tipoDe(rota);
  const Tipo = tipo.charAt(0).toUpperCase() + tipo.slice(1);
  return `${Tipo} «${nome}» em evolucom.pt`;
}

/** Link do WhatsApp com a frase da rota ja codificada. */
export function whatsappDe(rota) {
  return `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(fraseDe(rota))}`;
}

/** Link de email com assunto curto e a frase no corpo, ja codificados. */
export function emailDe(rota) {
  const subject = encodeURIComponent(assuntoDe(rota));
  const body = encodeURIComponent(fraseDe(rota));
  return `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
}

/**
 * Links de contacto da pagina onde o componente esta a ser renderizado.
 *
 * Sincrono e puro: durante o pre-render ja devolve o valor final, por isso o
 * texto certo entra no HTML estatico de cada rota.
 *
 * Os links de telefone ficam de fora porque o padrao tel: nao tem forma de
 * levar texto. Continuam a ser escritos com COMPANY.phoneBare.
 */
export function useContactos() {
  const { pathname } = useLocation();
  // Uma rota com barra final e a mesma rota: /lisboa/ e /lisboa.
  const rota = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  return {
    rota,
    whatsapp: whatsappDe(rota),
    email: emailDe(rota),
  };
}
