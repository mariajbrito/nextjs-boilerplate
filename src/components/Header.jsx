import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCT_MENU } from '@/config/productMenu';
import { useContactos } from '@/config/contactos';

const NAV = [
  {
    label: 'Produtos',
    path: '/products',
    children: PRODUCT_MENU,
  },
  {
    label: 'Soluções',
    path: '/solutions',
    children: [
      { label: 'Todas as Soluções', path: '/solutions' },
      { group: 'Problemas e Intenção' },
      { label: 'Humidade nas Paredes', path: '/humidade-nas-paredes' },
      { label: 'Aquecimento Sem Obras', path: '/aquecimento-sem-obras' },
      { label: 'Casa Quente no Verão', path: '/casa-quente-no-verao' },
      { label: 'Reduzir Custos de Aquecimento', path: '/reduzir-custos-aquecimento' },
      { label: 'Aquecimento Exterior', path: '/aquecimento-exterior' },
      { label: 'Melhoramento Térmico', path: '/isolamento-termico' },
      { group: 'Por Categoria' },
      { label: 'Aquecer Esplanadas e Terraços', path: '/solutions/outdoor-comfort' },
      { label: 'Eliminar Humidade nas Paredes', path: '/solutions/eliminate-moisture' },
      { label: 'Arrefecimento Natural', path: '/solutions/natural-cooling' },
      // Rotulada pelo title da pagina, "Eficiencia Energetica em Edificios", e nao
      // por "Reduzir Custos de Aquecimento": esse rotulo ja esta acima, na pagina
      // de problema, e duas entradas iguais para URLs diferentes confundiam.
      { label: 'Eficiência Energética em Edifícios', path: '/solutions/reduce-heating-costs' },
      { label: 'Soluções para Empresas', path: '/solutions/sustainable-business' },
    ]
  },
  {
    label: 'Regiões',
    path: '/lisboa',
    children: [
      { label: 'Lisboa e Margem Sul', path: '/lisboa' },
      { label: 'Porto e Norte', path: '/porto' },
      { label: 'Algarve', path: '/algarve' },
      { label: 'Açores e Madeira', path: '/madeira-acores' },
    ]
  },
  { label: 'Blogue', path: '/blogue', matchPrefix: true },
  { label: 'Vídeos', path: '/videos', matchPrefix: true },
  { label: 'Imobiliário', path: '/real-estate' },
  { label: 'Sobre', path: '/about' },
  { label: 'FAQ', path: '/faqs' },
  { label: 'Contacto', path: '/contact' },
];

/**
 * Uma entrada do menu esta ativa quando o endereco atual e o dela. Com
 * matchPrefix, tambem quando e uma pagina abaixo dela, que e o caso do blogue:
 * ao ler /blogue/um-artigo, o menu deve continuar a marcar "Blogue".
 */
const isNavActive = (item, pathname) =>
  item.matchPrefix ? pathname === item.path || pathname.startsWith(item.path + '/') : pathname === item.path;

/**
 * Uma entrada da lista de produtos, partilhada pela lista do computador e
 * pela gaveta do telemovel.
 *
 * compact e a variante da gaveta. Ali os titulos de grupo estavam no mesmo
 * laranja forte e no mesmo tamanho do computador, e, empilhados numa coluna
 * estreita por cima do bloco de botoes, liam-se como as colunas do rodape em
 * vez de como divisoes de um submenu. Na gaveta ficam mais pequenos e cinzentos:
 * quem separa os grupos ali e o painel que os envolve, nao a cor do texto.
 */
/* focavel e false enquanto a lista do computador esta fechada: a ligacao fica no
   HTML mas fora da ordem de tabulacao, mesmo que o browser ignore o inert do
   painel. Na gaveta do telemovel nao se aplica, porque ali a lista so e montada
   quando abre, e por isso o valor por defeito e true. */
const DropItem = ({ item, onClose, compact = false, focavel = true }) => {
  const location = useLocation();
  if (item.group) return (
    <div style={{ padding: compact ? '12px 12px 6px' : '10px 14px 4px', fontSize: compact ? '10px' : '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: compact ? '#6A6460' : '#B84500', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {item.group}
    </div>
  );
  const active = location.pathname === item.path;
  return (
    <Link to={item.path} onClick={onClose} tabIndex={focavel ? undefined : -1}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 14px', margin: '1px 6px', borderRadius: '8px',
        fontSize: '14px', fontWeight: active ? 600 : 400,
        color: active ? '#F0A020' : '#B0A8A0',
        background: active ? 'rgba(184,69,0,0.1)' : 'transparent',
        textDecoration: 'none', transition: 'all 0.15s',
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#F0EBE3'; }}}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#B0A8A0'; }}}>
      {item.label}
      {item.badge && <span style={{ fontSize: '10px', background: '#B84500', color: '#fff', padding: '2px 8px', borderRadius: '999px', fontWeight: 700 }}>{item.badge}</span>}
    </Link>
  );
};

/**
 * Um dos menus do cabecalho com lista por baixo.
 *
 * A lista existe sempre no DOM, para entrar no HTML pre-renderizado: dentro de
 * {open && ...} nenhuma ligacao de Produtos, Solucoes ou Regioes chegava ao HTML
 * servido, e o Google nao via o menu. Fechada, continua la mas sai de cena por
 * tres vias ao mesmo tempo: aria-hidden tira-a aos leitores de ecra, inert tira-a
 * ao foco e ao rato, e o tabIndex -1 em cada ligacao e a rede de seguranca para
 * um browser que ignore o inert. Nao se usa display:none porque impediria a
 * animacao de altura.
 */
const DesktopDrop = ({ item, id }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const botaoRef = useRef(null);
  const painelRef = useRef(null);
  const painelId = `menu-painel-${id}`;
  const botaoId = `menu-botao-${id}`;
  const active = item.children?.some(c => c.path && location.pathname === c.path) || (item.path && location.pathname === item.path);

  /** Leva o foco a primeira ligacao da lista, depois de ela deixar de estar inerte. */
  const focarPrimeira = () => {
    requestAnimationFrame(() => painelRef.current?.querySelector('a[href]')?.focus());
  };

  /*
    O rato mantem-se como estava: entra e abre, sai e fecha, e o clique no botao
    navega para a pagina-mae. Para o teclado isso nao chegava, porque so o
    onMouseEnter abria a lista e quem navega com Tab nunca lhe chegava. Enter,
    Espaco e seta para baixo passam a abrir, com preventDefault para o Enter nao
    disparar o clique e a seta nao deslocar a pagina. O Escape fecha e devolve o
    foco ao botao, e o onBlur fecha quando o foco sai do conjunto.
  */
  const noTeclado = (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      if (e.key === 'ArrowDown') focarPrimeira();
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); botaoRef.current?.focus(); } }}>
      <button
        ref={botaoRef}
        id={botaoId}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={painelId}
        onClick={() => item.path && navigate(item.path)}
        onKeyDown={noTeclado}
        style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 10px', borderRadius: '8px', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '14px', fontWeight: 500, color: active ? '#F0A020' : '#A09890', transition: 'color 0.15s', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        onMouseEnter={e => { if (!active) e.currentTarget.style.color = '#F0EBE3'; }}
        onMouseLeave={e => { if (!active) e.currentTarget.style.color = '#A09890'; }}>
        {item.label}
        <ChevronDown style={{ width: '14px', height: '14px', transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'none' }} aria-hidden="true" />
      </button>
      {/*
        Os treze produtos, em cinco grupos, pedem cerca de 720 px. Numa
        janela de 768 px isso nao cabe, e sem travao as ultimas entradas
        caiam fora do ecra, sem maneira de la chegar. Com ele a lista
        encurta ao que cabe e desliza por dentro; nas janelas altas nada
        muda, porque o travao fica acima da altura pedida.

        Os 96 px sao o pior caso do topo da lista mais uma folga em baixo.
        A lista pende do botao e nao do cabecalho, por isso o topo fica nos
        58 px e nao nos 72 px que os 64 px do cabecalho mais os 8 px de
        margem dariam; o travao conta pelos 72 px, que e o limite, e os 24
        px restantes afastam-na da aresta de baixo.

        overscroll-behavior impede que o fim da lista passe o deslocamento
        a pagina atras dela.

        Fechada, a lista fica com altura zero, opacidade zero e sem receber
        rato: a 248 px de largura, a borda e a sombra de uma caixa de altura
        zero ainda apanhariam cliques e desenhariam um risco por baixo do
        botao. O inert leva um "" e nao um booleano porque este projeto esta
        no React 18, que so passa atributos desconhecidos quando sao cadeias.
      */}
      <motion.div
        ref={painelRef}
        id={painelId}
        aria-labelledby={botaoId}
        aria-hidden={!open}
        inert={open ? undefined : ''}
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.15 }}
        style={{ position: 'absolute', top: '100%', left: 0, marginTop: '8px', width: '248px', background: '#1A1816', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '8px 0', zIndex: 100, boxShadow: '0 24px 48px rgba(0,0,0,0.5)', maxHeight: 'calc(100vh - 96px)', overflowY: open ? 'auto' : 'hidden', overscrollBehavior: 'contain', pointerEvents: open ? 'auto' : 'none' }}>
        {item.children.map((c, i) => (
          <DropItem key={i} item={c} onClose={() => setOpen(false)} focavel={open} />
        ))}
      </motion.div>
    </div>
  );
};

export default function Header() {
  const contactos = useContactos();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => { setMobileOpen(false); setExpanded(null); }, [location.pathname]);

  return (
    <>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, height: '64px', background: scrolled ? 'rgba(13,13,15,0.96)' : 'rgba(13,13,15,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.07)', transition: 'all 0.3s', fontFamily: "'Plus Jakarta Sans', sans-serif", boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.4)' : 'none' }}>
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Evoluimos Comércio página inicial" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
            <img src="/logobranco.png" alt="Evoluimos Comércio" style={{ height: '40px', width: 'auto', display: 'block' }} />
          </Link>

          {/*
            O menu em barra tem tres patamares, medidos em largura de viewport,
            que e a janela menos a barra de deslocamento (cerca de 15 px):

              abaixo de 1152 px: hamburguer. Nem com os atalhos todos encolhidos
                os nove itens cabem, que a 1024 px pediriam 1045 px numa caixa de 976 px.
              1152 a 1279 px: menu completo, sem Facebook e Instagram (ficam no
                rodape) e com o WhatsApp so a mostrar o icone. Pede 1045 px.
              1280 px e acima: tudo visivel. Pede 1206 px e a caixa util ai e
                de 1232 px, porque o max-w-7xl trava a coluna nos 1280 px.

            O espaco entre itens e zero e o enchimento lateral de cada um e de
            10 px por causa deste ultimo patamar: com os 12 px e os 2 px de antes
            o cabecalho pedia 1258 px e transbordava a coluna em 26 px em todas
            as larguras, o que cortava o "Pedir Orcamento" abaixo de 1300 px de
            janela e desalinhava os botoes do resto da pagina acima disso.
          */}
          <nav aria-label="Navegação principal" className="hidden min-[1152px]:flex items-center gap-0 flex-1 justify-center">
            {NAV.map((item, i) => item.children
              ? <DesktopDrop key={i} item={item} id={i} />
              : (
                <Link key={i} to={item.path}
                  style={{ padding: '8px 10px', borderRadius: '8px', fontSize: '14px', fontWeight: 500, color: isNavActive(item, location.pathname) ? '#F0A020' : '#A09890', textDecoration: 'none', whiteSpace: 'nowrap', transition: 'color 0.15s' }}
                  onMouseEnter={e => { if (!isNavActive(item, location.pathname)) e.currentTarget.style.color = '#F0EBE3'; }}
                  onMouseLeave={e => { if (!isNavActive(item, location.pathname)) e.currentTarget.style.color = '#A09890'; }}>
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden min-[1152px]:flex items-center gap-2 flex-shrink-0">
            <a href="https://www.facebook.com/evoluimoscomercio/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hidden xl:flex"
              style={{ alignItems: 'center', justifyContent: 'center', width: '34px', height: '34px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.04)', color: '#8A8490', textDecoration: 'none', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#F0EBE3'; e.currentTarget.style.background = 'rgba(255,255,255,0.10)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#8A8490'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/evoluimos_edu?igsh=MW10ZmltZ3FrNXAwaA==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hidden xl:flex"
              style={{ alignItems: 'center', justifyContent: 'center', width: '34px', height: '34px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.04)', color: '#8A8490', textDecoration: 'none', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#F0EBE3'; e.currentTarget.style.background = 'rgba(255,255,255,0.10)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#8A8490'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href={contactos.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Contactar via WhatsApp"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 15px', background: '#16A34A', color: '#fff', borderRadius: '10px', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}>
              <MessageCircle style={{ width: '16px', height: '16px' }} aria-hidden="true" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>
            <Link to="/contact"
              style={{ padding: '9px 15px', background: '#B84500', color: '#fff', borderRadius: '10px', fontWeight: 600, fontSize: '14px', textDecoration: 'none', whiteSpace: 'nowrap' }}>
              Pedir Orçamento
            </Link>
          </div>

          {/*
            Abaixo de 1152 px o bloco de botoes do computador esta escondido e o
            pedido de orcamento so existia dentro da gaveta, ou seja atras de um
            toque. Este atalho fica sempre a vista ao lado do hamburguer, e como
            o cabecalho e fixo acompanha a pagina ao deslizar.

            Quem se esconde a partir de 1152 px e o conjunto, nao cada filho:
            uma caixa visivel com filhos invisiveis continuaria a contar o gap
            de 16 px da barra e comia a folga de 25,6 px do menu do computador.
          */}
          <div className="flex items-center gap-2 min-[1152px]:hidden" style={{ flexShrink: 0 }}>
            <Link to="/contact"
              style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px', padding: '0 14px', background: '#B84500', color: '#fff', borderRadius: '10px', fontWeight: 600, fontSize: '14px', textDecoration: 'none', whiteSpace: 'nowrap' }}>
              Orçamento
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              style={{ padding: '8px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '8px', cursor: 'pointer', flexShrink: 0 }}>
              {mobileOpen
                ? <X style={{ width: '18px', height: '18px', color: '#F0EBE3' }} aria-hidden="true" />
                : <Menu style={{ width: '18px', height: '18px', color: '#A09890' }} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/*
        A gaveta do telemovel fica como estava, dentro de {mobileOpen && ...}.
        As suas ligacoes sao as mesmas do menu do computador, que ja entram no
        HTML pre-renderizado; duplica-las so engordava cada uma das 53 paginas
        sem acrescentar um unico URL novo.
      */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              className="fixed inset-0 min-[1152px]:hidden" style={{ background: 'rgba(0,0,0,0.65)', zIndex: 40, backdropFilter: 'blur(4px)' }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true" />
            <motion.nav
              id="mobile-menu"
              aria-label="Menu mobile"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.25 }}
              className="fixed top-0 right-0 bottom-0 min-[1152px]:hidden"
              style={{ width: '85vw', maxWidth: '360px', background: '#111114', zIndex: 50, display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 48px rgba(0,0,0,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', height: '64px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <span style={{ fontWeight: 800, color: '#B84500', fontSize: '16px' }}>Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fechar menu"
                  style={{ background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: '8px', padding: '7px', cursor: 'pointer' }}>
                  <X style={{ width: '16px', height: '16px', color: '#A09890' }} aria-hidden="true" />
                </button>
              </div>

              {/*
                Sem enchimento em cima de proposito. O que transborda e cortado
                pela caixa de enchimento, mas o que fica colado ao topo prende-se
                a caixa de conteudo, 10 px abaixo: sobrava uma frincha por onde
                se via passar o risco laranja do painel por tras do titulo.
              */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '0 10px 10px' }}>
                {NAV.map((item, i) => item.children ? (
                  <div key={i}>
                    <button onClick={() => setExpanded(expanded === i ? null : i)}
                      aria-expanded={expanded === i}
                      /*
                        Com o submenu aberto a lista fica com mais de mil pixeis e o
                        titulo saia do ecra ao primeiro deslize, deixando a pessoa no
                        meio de treze produtos sem saber de que menu eram. Colado ao
                        topo, fica sempre a dizer onde se esta. O fundo opaco e preciso
                        para o que desliza nao transparecer por tras.
                      */
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '13px 12px', borderRadius: '10px', background: expanded === i ? '#111114' : 'transparent', border: 'none', cursor: 'pointer', color: '#D5D0C8', fontWeight: 600, fontSize: '15px', fontFamily: "'Plus Jakarta Sans', sans-serif", position: expanded === i ? 'sticky' : 'static', top: 0, zIndex: 2 }}>
                      {item.label}
                      <ChevronDown style={{ width: '16px', height: '16px', transition: 'transform 0.2s', transform: expanded === i ? 'rotate(180deg)' : 'none' }} aria-hidden="true" />
                    </button>
                    <AnimatePresence>
                      {expanded === i && (
                        <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }} style={{ overflow: 'hidden' }}>
                          {/*
                            Painel com fundo proprio, risco laranja a esquerda e margem
                            em baixo. Sem ele os treze produtos encostavam ao resto do
                            menu e nao se via onde acabavam e comecava "Solucoes".
                          */}
                          <div style={{ background: 'rgba(255,255,255,0.04)', borderLeft: '2px solid #B84500', borderRadius: '10px', margin: '2px 0 14px', padding: '2px 0 6px' }}>
                            {item.children.map((c, j) => <DropItem key={j} item={c} onClose={() => setMobileOpen(false)} compact />)}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link key={i} to={item.path}
                    style={{ display: 'block', padding: '13px 12px', borderRadius: '10px', color: isNavActive(item, location.pathname) ? '#F0A020' : '#D5D0C8', fontWeight: 600, fontSize: '15px', textDecoration: 'none' }}>
                    {item.label}
                  </Link>
                ))}

                {/*
                  O Facebook e o Instagram vinham no bloco fixo de baixo, onde
                  custavam 54 px de altura a toda a gente. Aqui, no fim da lista
                  a seguir a Contacto, so ocupam espaco a quem desliza ate eles.
                */}
                <div style={{ display: 'flex', gap: '10px', padding: '14px 12px 4px' }}>
                  <a href="https://www.facebook.com/evoluimoscomercio/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.04)', color: '#8A8490', textDecoration: 'none' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                    </svg>
                  </a>
                  <a href="https://www.instagram.com/evoluimos_edu?igsh=MW10ZmltZ3FrNXAwaA==" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.04)', color: '#8A8490', textDecoration: 'none' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <circle cx="12" cy="12" r="4"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/*
                Dois botoes lado a lado, de 44 px, que e o alvo de toque minimo.
                Empilhados, e com as redes sociais por cima, este bloco ocupava
                190 px fixos: num ecra de 640 px era quase um terco da gaveta,
                tirado a lista. Assim fica por volta de 77 px.

                O segundo botao diz so "Orcamento". "Pedir Orcamento" nao cabe
                em meia gaveta a 360 px de ecra, e um texto que mudasse com a
                largura era pior do que um que e sempre o mesmo.
              */}
              <div style={{ padding: '16px 14px', borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', gap: '8px' }}>
                <a href={contactos.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Contactar via WhatsApp"
                  style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', height: '44px', background: '#16A34A', color: '#fff', borderRadius: '12px', fontWeight: 700, fontSize: '15px', textDecoration: 'none' }}>
                  <MessageCircle style={{ width: '18px', height: '18px' }} aria-hidden="true" />
                  WhatsApp
                </a>
                <Link to="/contact"
                  style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '44px', background: '#B84500', color: '#fff', borderRadius: '12px', fontWeight: 700, fontSize: '15px', textDecoration: 'none' }}>
                  Orçamento
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
