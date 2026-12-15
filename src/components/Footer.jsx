import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY } from '@/config/company';
import { PRODUCT_GROUPS } from '@/config/productMenu';
import { useContactos } from '@/config/contactos';

const SOLUTIONS = [
  { label: 'Humidade nas Paredes', path: '/humidade-nas-paredes' },
  { label: 'Aquecimento Sem Obras', path: '/aquecimento-sem-obras' },
  { label: 'Casa Quente no Verão', path: '/casa-quente-no-verao' },
  { label: 'Reduzir Custos de Aquecimento', path: '/reduzir-custos-aquecimento' },
  { label: 'Aquecimento Exterior', path: '/aquecimento-exterior' },
  { label: 'Melhoramento Térmico', path: '/isolamento-termico' },
];

const REGIONS = [
  { label: 'Lisboa e Margem Sul', path: '/lisboa' },
  { label: 'Porto e Norte', path: '/porto' },
  { label: 'Algarve', path: '/algarve' },
  { label: 'Açores e Madeira', path: '/madeira-acores' },
];

export default function Footer() {
  const contactos = useContactos();

  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#09090B', color: '#9A9490', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* Top CTA strip */}
      <div style={{ background: '#131316', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '40px 24px' }}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 style={{ fontWeight: 800, fontSize: '26px', color: '#F0EBE3', marginBottom: '6px', lineHeight: 1.2 }}>
              Evoluimos <span style={{ color: '#B84500' }}>Comércio</span>
            </h2>
            <p style={{ fontSize: '15px', color: '#6A6460', lineHeight: 1.6, maxWidth: '340px' }}>
              Soluções de alta tecnologia europeia para aquecimento, arrefecimento e proteção de edifícios.
            </p>
          </div>
          <a href={contactos.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Contactar via WhatsApp"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#16A34A', color: '#fff', padding: '13px 22px', borderRadius: '12px', fontWeight: 700, fontSize: '15px', textDecoration: 'none', whiteSpace: 'nowrap', boxShadow: '0 0 24px rgba(22,163,74,0.2)' }}>
            <MessageCircle style={{ width: '18px', height: '18px' }} aria-hidden="true" />
            Contactar via WhatsApp
          </a>
        </div>
      </div>

      {/* Links grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6" style={{ padding: '52px 24px' }}>
        {/*
          Quatro colunas, mas a dos produtos leva o dobro da largura a partir
          dos 1280 px, onde se divide em duas por dentro. Em partes iguais a
          coluna tinha 278 px, que repartidos davam 130 px a cada metade e
          partiam em duas linhas oito das doze ligacoes e quatro dos cinco
          titulos. Com 2fr as metades ficam com cerca de 210 px e nada parte,
          que o nome mais longo, Esquentadores eletricos Clage, pede 206 px.

          Abaixo dos 1280 px fica tudo como estava: as outras colunas ainda
          precisam da largura que o 2fr lhes tirava, e a mais apertada delas,
          Reduzir Custos de Aquecimento, pede 205 px.
        */}
        <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-[1fr_2fr_1fr_1fr] gap-10">

          {/* Contactos */}
          <div className="col-span-2 lg:col-span-1">
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B84500', marginBottom: '20px' }}>Contactos</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { icon: Phone, text: COMPANY.phone, href: `tel:${COMPANY.phoneBare}` },
                { icon: Mail, text: COMPANY.email, href: contactos.email },
              ].map((c, i) => {
                const Icon = c.icon;
                return (
                  <li key={i}>
                    <a href={c.href} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#8A8480', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#F0EBE3'}
                      onMouseLeave={e => e.currentTarget.style.color = '#8A8480'}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(184,69,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon style={{ width: '14px', height: '14px', color: '#F0A020' }} aria-hidden="true" />
                      </div>
                      {c.text}
                    </a>
                  </li>
                );
              })}
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: '#8A8480' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(184,69,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
                  <MapPin style={{ width: '14px', height: '14px', color: '#F0A020' }} aria-hidden="true" />
                </div>
                <span style={{ lineHeight: 1.6 }} itemScope itemType="https://schema.org/PostalAddress">
                  <span itemProp="streetAddress">{COMPANY.address.street}</span><br />
                  <span itemProp="postalCode">{COMPANY.address.postalCode}</span> · <Link to="/algarve" style={{ color: 'inherit', textDecoration: 'none' }} itemProp="addressRegion">{COMPANY.address.region}</Link> · <span itemProp="addressCountry">{COMPANY.address.country}</span>
                </span>
              </li>
            </ul>
            <p style={{ marginTop: '20px', fontSize: '12px', color: '#6A6460' }}>NIF: {COMPANY.nif}</p>
            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              <a href="https://www.facebook.com/evoluimoscomercio/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(184,69,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8A8480', textDecoration: 'none', transition: 'color 0.2s, background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#F0EBE3'; e.currentTarget.style.background = 'rgba(184,69,0,0.22)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#8A8480'; e.currentTarget.style.background = 'rgba(184,69,0,0.12)'; }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/evoluimos_edu?igsh=MW10ZmltZ3FrNXAwaA==" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(184,69,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8A8480', textDecoration: 'none', transition: 'color 0.2s, background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#F0EBE3'; e.currentTarget.style.background = 'rgba(184,69,0,0.22)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#8A8480'; e.currentTarget.style.background = 'rgba(184,69,0,0.12)'; }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          {/*
            Produtos, pelos mesmos grupos da lista do cabecalho, que vem do
            mesmo ficheiro. A etiqueta junta-se ao nome, Solamagic mais
            Premium, porque aqui nao ha espaco para a mostrar a parte.

            A chave e o indice e nao o endereco: o ComfortSun e o
            ClimateCoating estao em dois grupos e o endereco repetia-se.
          */}
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B84500', marginBottom: '20px' }}>Produtos</p>
            {/*
              Aquecimento de um lado, os outros tres grupos do outro. No
              telemovel o grid tem uma coluna so e as duas metades empilham,
              o que devolve a ordem seguida dos cinco grupos.
            */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-8">
              {[PRODUCT_GROUPS.slice(0, 2), PRODUCT_GROUPS.slice(2)].map((half, hi) => (
                <div key={hi}>
                  {half.map((g, gi) => (
                    <div key={gi} style={{ marginBottom: '20px' }}>
                      <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6A6460', marginBottom: '10px' }}>{g.group}</p>
                      <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {g.items.map((l, i) => (
                          <li key={i}>
                            <Link to={l.path} style={{ color: '#7A7470', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s', lineHeight: 1.5 }}
                              onMouseEnter={e => e.target.style.color = '#F0EBE3'}
                              onMouseLeave={e => e.target.style.color = '#7A7470'}>
                              {l.badge ? `${l.label} ${l.badge}` : l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Soluções */}
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B84500', marginBottom: '20px' }}>Soluções</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {SOLUTIONS.map(l => (
                <li key={l.path}>
                  <Link to={l.path} style={{ color: '#7A7470', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#F0EBE3'}
                    onMouseLeave={e => e.target.style.color = '#7A7470'}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa + Regiões */}
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B84500', marginBottom: '20px' }}>Regiões</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              {REGIONS.map(r => (
                <li key={r.path}>
                  <Link to={r.path} style={{ color: '#7A7470', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#F0EBE3'}
                    onMouseLeave={e => e.target.style.color = '#7A7470'}>
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B84500', marginBottom: '14px' }}>Empresa</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              {[
                { label: 'Sobre Nós', path: '/about' },
                { label: 'Blogue', path: '/blogue' },
                { label: 'Vídeos', path: '/videos' },
                { label: 'Serviços Imobiliários', path: '/real-estate' },
                { label: 'Contactos', path: '/contact' },
                { label: 'Política de Privacidade', path: '/privacy-policy' },
                { label: 'Termos e Condições', path: '/terms' },
              ].map(l => (
                <li key={l.path}>
                  <Link to={l.path} style={{ color: '#7A7470', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#F0EBE3'}
                    onMouseLeave={e => e.target.style.color = '#7A7470'}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6A6460', marginBottom: '10px' }}>Marcas</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
              {['Solamagic', 'ComfortSun', 'Duotherm', 'ClimateCoating', 'Drymat', 'Herkell'].map(b => (
                <span key={b} style={{ fontSize: '11px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '6px', padding: '3px 8px', color: '#8A8480' }}>{b}</span>
              ))}
            </div>
            <a href="https://www.knoch-infrarot.de/" target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#6A6460', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#F0A020'}
              onMouseLeave={e => e.currentTarget.style.color = '#6A6460'}>
              <span style={{ fontSize: '10px' }}>↗</span> Site do Fabricante
            </a>
            {/* Entrada para a versao inglesa. Sem uma ligacao a apontar-lhes, as
                paginas /en ficavam orfas e o Google nao as rastreava. */}
            <Link to="/en/solutions"
              style={{ display: 'block', marginTop: '14px', fontSize: '12px', color: '#6A6460', textDecoration: 'none' }}
              onMouseEnter={e => e.currentTarget.style.color = '#F0A020'}
              onMouseLeave={e => e.currentTarget.style.color = '#6A6460'}>
              English: thermal comfort solutions
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '18px 24px' }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p style={{ fontSize: '13px', color: '#6A6460' }}>© {year} {COMPANY.legalName}. Todos os direitos reservados.</p>
          <a href="https://digitaldetails.pt/" target="_blank" rel="noopener noreferrer"
            style={{ fontSize: '13px', color: '#8A8480', textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#F0EBE3'}
            onMouseLeave={e => e.currentTarget.style.color = '#8A8480'}>
            Website desenvolvido por <span style={{ color: '#F0A020', fontWeight: 600 }}>Digital Details</span>
          </a>
          <div style={{ display: 'flex', gap: '20px' }}>
            {[
              { l: 'Sobre', p: '/about' },
              { l: 'Contactos', p: '/contact' },
              { l: 'Privacidade', p: '/privacy-policy' },
              { l: 'Termos', p: '/terms' },
            ].map(x => (
              <Link key={x.p} to={x.p} style={{ color: '#6A6460', fontSize: '13px', textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#8A8480'}
                onMouseLeave={e => e.target.style.color = '#3A3430'}>{x.l}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
