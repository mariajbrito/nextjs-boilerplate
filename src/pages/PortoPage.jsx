import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Phone, MapPin, Sun, Droplets, Wind, Zap, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SEOHead from '@/components/SEOHead';
import Breadcrumb from '@/components/Breadcrumb';
import { COMPANY } from '@/config/company';
import { useContactos } from '@/config/contactos';
import {
  generateLocalBusinessSchema,
  generateFAQSchema,
  generateServiceSchema,
  generatePtBreadcrumb,
} from '@/utils/schemaMarkup';

const CITIES = [
  'Porto', 'Vila Nova de Gaia', 'Matosinhos', 'Maia', 'Gondomar', 'Valongo',
  'Trofa', 'Paredes', 'Penafiel', 'Santo Tirso', 'Vila do Conde', 'Póvoa de Varzim',
  'Espinho', 'Braga', 'Guimarães', 'Famalicão', 'Coimbra', 'Aveiro',
];

const PROBLEMS = [
  {
    icon: Droplets,
    title: 'Humidade em casas antigas do Porto e Gaia',
    text: 'Nos rés-do-chão de prédios antigos de zonas como a Ribeira, a Foz ou o centro histórico do Porto, pode haver humidade ascendente. Drymat e ClimateCoating tratam sem alterar a estrutura original.',
    link: '/humidade-nas-paredes',
  },
  {
    icon: Zap,
    title: 'Invernos frios e húmidos no Norte',
    text: 'O clima atlântico do Norte traz humidade constante e temperaturas baixas. Soluções por infravermelhos e melhoramento térmico ClimateCoating mantêm a casa quente e seca com menos consumo.',
    link: '/aquecimento-sem-obras',
  },
  {
    icon: Wind,
    title: 'Bolor e condensação em apartamentos',
    text: 'Apartamentos antigos do Porto, Gaia e Braga têm tipicamente problemas de condensação em casas de banho, cozinhas e dormitórios. ClimateCoating regula a humidade do ar.',
    link: '/humidade-nas-paredes',
  },
  {
    icon: Sun,
    title: 'Esplanadas do Norte abertas todo o ano',
    text: 'Restaurantes e bares em Matosinhos, Foz, Vila do Conde e centro do Porto aumentam faturação com aquecedores Solamagic e ComfortSun em esplanadas e varandas.',
    link: '/aquecimento-exterior',
  },
];

const FAQS = [
  {
    question: 'Trabalham em todo o Norte de Portugal?',
    answer: 'Sim. Servimos Porto, Vila Nova de Gaia, Matosinhos, Braga, Guimarães, Famalicão, Aveiro, Coimbra e zonas envolventes. A avaliação inicial é gratuita e faz-se normalmente à distância, e deslocamo-nos ao local quando o caso o justifica, por blocos semanais.',
  },
  {
    question: 'O clima húmido do Norte exige soluções diferentes?',
    answer: 'Sim. Recomendamos sempre tratar primeiro a humidade ascendente com Drymat antes de aplicar melhoramento térmico ou aquecimento. Em zonas atlânticas, a combinação Drymat + ClimateCoating é particularmente eficaz.',
  },
  {
    question: 'Quanto tempo demora a primeira resposta?',
    answer: 'Tipicamente entre 5 e 10 dias úteis, dependendo da agenda de zona. Para situações urgentes, comerciais ou condomínios, conseguimos prioridade.',
  },
  {
    question: 'Tratam de habitações em centros históricos?',
    answer: 'Em muitos casos sim, porque o Drymat não exige demolições e o ClimateCoating aplica-se como uma pintura. Avaliamos primeiro o seu caso. Em centros históricos ou edifícios com regras próprias, confirme com o condomínio ou com a entidade competente antes de avançar.',
  },
];

export default function PortoPage() {
  const contactos = useContactos();

  const localBusiness = generateLocalBusinessSchema('pt');
  const localBusinessPorto = {
    ...localBusiness,
    'areaServed': [
      { '@type': 'AdministrativeArea', 'name': 'Distrito do Porto' },
      { '@type': 'AdministrativeArea', 'name': 'Distrito de Braga' },
      { '@type': 'AdministrativeArea', 'name': 'Distrito de Aveiro' },
      { '@type': 'City', 'name': 'Porto' },
      { '@type': 'City', 'name': 'Vila Nova de Gaia' },
      { '@type': 'City', 'name': 'Braga' },
      { '@type': 'City', 'name': 'Guimarães' },
      { '@type': 'City', 'name': 'Coimbra' },
    ],
  };

  return (
    <>
      <SEOHead
        title="Melhoramento Térmico e Humidade no Porto | Tratamento Sem Obras"
        description="Soluções de aquecimento, eliminação de humidade ascendente e melhoramento térmico no Porto, Gaia, Braga, Guimarães, Coimbra e Aveiro. Avaliação inicial gratuita."
        canonical="/porto"
        image="/Drymat/drymat.jpg"
        schemas={[
          localBusinessPorto,
          generateFAQSchema(FAQS),
          generateServiceSchema({
            name: 'Soluções de Conforto Térmico no Norte de Portugal',
            description: 'Aquecimento, anti-humidade e melhoramento térmico no Porto, Braga, Guimarães e Norte de Portugal.',
            url: `${COMPANY.baseUrl}/porto`,
            serviceType: 'Conforto térmico residencial e empresarial',
            areaServed: [
              { '@type': 'AdministrativeArea', 'name': 'Norte de Portugal' },
              { '@type': 'Country', 'name': 'Portugal' },
            ],
          }),
          generatePtBreadcrumb([{ name: 'Porto', path: '/porto' }]),
        ]}
      />

      <div className="min-h-screen bg-gray-50 pt-10 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[{ label: 'Início', path: '/' }, { label: 'Porto', path: '/porto' }]} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm mt-6 mb-12"
          >
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-orange-600 text-xs font-extrabold uppercase tracking-widest mb-4">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  Porto e Norte
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                  Aquecimento, Anti-Humidade e Melhoramento Térmico <span className="text-orange-600">no Porto</span>
                </h1>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Servimos o Porto, Vila Nova de Gaia e todo o Norte de Portugal, incluindo Braga, Guimarães, Aveiro e Coimbra. Atendemos habitação privada, condomínios e estabelecimentos comerciais.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={contactos.whatsapp} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-colors">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a href={`tel:${COMPANY.phoneBare}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold transition-colors">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                    {COMPANY.phone}
                  </a>
                </div>
              </div>
              {/* A caixa tinha h-auto a partir do md, portanto quem mandava na proporcao
                  era a quantidade de texto da coluna ao lado: ia de 2.57 aos 767 px para
                  0.35 aos 768, e o object-cover chegava a comer 71% da largura da foto.
                  Com a proporcao fixa a imagem passa a ser previsivel em qualquer largura.
                  A troca passa-se no lg e nao no md: entre os 768 e os 1023 px a coluna da
                  imagem so tinha 353 px de largura, a imagem ficava com 441 de altura contra
                  710 a 890 de texto ao lado, e sobrava uma faixa branca por baixo dela. Ate
                  aos 1024 px fica tudo numa coluna so, com o recorte horizontal.
                  O self-start e preciso: sem ele a grelha estica a caixa ate a altura da
                  linha, isso fixa-lhe a altura, e uma altura fixa anula o aspect-ratio. */}
              <div className="relative self-start aspect-[4/3] lg:aspect-[4/5]">
                <img src="/Drymat/drymat.jpg" alt="Esquema de uma casa em corte com o aparelho Drymat instalado na cave: cargas positivas na base das paredes e cargas negativas no solo em redor, que ilustram como a eletro-osmose faz a humidade ascendente descer de volta ao terreno" className="absolute inset-0 w-full h-full object-cover object-[45%_50%]" loading="eager" />
              </div>
            </div>
          </motion.div>

          <section aria-label="Problemas comuns no Norte" className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Problemas comuns no Norte de Portugal</h2>
            <p className="text-gray-600 mb-8 max-w-2xl">
              O clima atlântico do Norte traz humidade constante, invernos frios e edificado em granito. Estas características exigem soluções específicas que sejam eficazes contra a humidade e que melhorem o conforto térmico durante longos meses frios.
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              {PROBLEMS.map((p, i) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-white rounded-2xl p-6 border border-gray-100"
                  >
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-orange-600" aria-hidden="true" />
                    </div>
                    <h3 className="font-extrabold text-gray-900 mb-2">{p.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{p.text}</p>
                    <Link to={p.link} className="inline-flex items-center gap-1 text-sm font-bold text-orange-600 hover:text-orange-700">
                      Ver solução <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </section>

          <section aria-label="Cidades servidas" className="mb-12 bg-white rounded-2xl p-8 border border-gray-100">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Servimos todo o Norte de Portugal</h2>
            <p className="text-gray-600 mb-6">
              Trabalhamos em todo o Porto, Vila Nova de Gaia, Matosinhos, Maia, Braga, Guimarães, Famalicão, Aveiro e Coimbra, com deslocação ao local quando o caso o justifica. Marcações por blocos semanais.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {CITIES.map(city => (
                <div key={city} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0" aria-hidden="true" />
                  {city}
                </div>
              ))}
            </div>
          </section>

          <section aria-label="Perguntas frequentes" className="mb-12">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Perguntas frequentes sobre o serviço no Porto</h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <div key={f.question} className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-2">{f.question}</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-label="Pedir avaliação inicial gratuita" className="bg-orange-50 border border-orange-200 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Pedir avaliação inicial gratuita no Porto e Norte</h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto text-sm">
              Avaliação inicial gratuita, normalmente à distância, sem compromisso. Visita ao local quando o caso o justifica.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={contactos.whatsapp} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-colors">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                WhatsApp
              </a>
              <Link to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold transition-colors">
                Pedir Orçamento
              </Link>
            </div>
          </section>

          <p className="text-center text-xs text-gray-500 mt-10 leading-relaxed">
            Cobertura nacional a partir da nossa sede no <Link to="/algarve" className="underline hover:text-orange-600">Algarve</Link>. Servimos também <Link to="/lisboa" className="underline hover:text-orange-600">Lisboa e Margem Sul</Link> e <Link to="/madeira-acores" className="underline hover:text-orange-600">Açores e Madeira</Link>.
          </p>

        </div>
      </div>
    </>
  );
}
