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
  'Faro', 'Tavira', 'Vila Nova de Cacela', 'Vila Real de Santo António',
  'Lagos', 'Portimão', 'Albufeira', 'Vilamoura', 'Loulé', 'Quarteira',
  'Olhão', 'Lagoa', 'Silves', 'Castro Marim', 'Monchique',
];

const PROBLEMS = [
  {
    icon: Droplets,
    title: 'Humidade nas paredes em casas à beira-mar',
    text: 'Salinidade, salitre e humidade ascendente são problemas comuns no Algarve. O sistema Drymat seca paredes sem obras, com 80 a 100% de redução da humidade.',
    link: '/humidade-nas-paredes',
  },
  {
    icon: Sun,
    title: 'Aquecimento de esplanadas no inverno',
    text: 'O Algarve mantém turismo o ano inteiro. Aquecedores Solamagic e ComfortSun aumentam a faturação da esplanada em 40 a 50%, mesmo nos meses mais frios.',
    link: '/aquecimento-exterior',
  },
  {
    icon: Wind,
    title: 'Calor excessivo no verão',
    text: 'Bioclimatizadores e revestimento ClimateCoating reduzem a temperatura interior em 5 a 10 graus, sem ar condicionado e com baixo consumo elétrico.',
    link: '/casa-quente-no-verao',
  },
  {
    icon: Zap,
    title: 'Reabilitação de casas antigas',
    text: 'Em casas antigas de zonas como Tavira, Olhão, Lagos ou Faro, pode fazer sentido uma solução que não obrigue a obras. Drymat e ClimateCoating preservam a estrutura e melhoram conforto.',
    link: '/isolamento-termico',
  },
];

const FAQS = [
  {
    question: 'Atendem em todo o Algarve?',
    answer: 'Sim. Estamos sediados em Vila Nova de Cacela e trabalhamos em todo o distrito de Faro, do barlavento ao sotavento. A avaliação inicial é gratuita e faz-se normalmente à distância, e deslocamo-nos ao local quando o caso o justifica.',
  },
  {
    question: 'Quanto tempo demora a primeira resposta?',
    answer: 'Tipicamente entre 24 e 72 horas após contacto. A avaliação inicial é gratuita e sem compromisso, e faz-se normalmente à distância. A visita ao local combina-se quando o caso o justifica.',
  },
  {
    question: 'Trabalham com casas antigas em zonas históricas?',
    answer: 'Em muitos casos sim, porque o Drymat não exige demolições e o ClimateCoating aplica-se como uma pintura. Avaliamos primeiro o seu caso. Em centros históricos ou edifícios com regras próprias, confirme com o condomínio ou com a entidade competente antes de avançar.',
  },
  {
    question: 'Há clientes de referência no Algarve?',
    answer: 'Sim, atendemos restaurantes, hotéis e condomínios no Algarve. Na avaliação inicial dizemos-lhe o que faz sentido para o seu caso.',
  },
];

export default function AlgarvePage() {
  const contactos = useContactos();

  const localBusiness = generateLocalBusinessSchema('pt');
  const localBusinessAlgarve = {
    ...localBusiness,
    'areaServed': [
      { '@type': 'AdministrativeArea', 'name': 'Algarve' },
      { '@type': 'City', 'name': 'Faro' },
      { '@type': 'City', 'name': 'Tavira' },
      { '@type': 'City', 'name': 'Vila Real de Santo António' },
      { '@type': 'City', 'name': 'Lagos' },
      { '@type': 'City', 'name': 'Portimão' },
      { '@type': 'City', 'name': 'Albufeira' },
      { '@type': 'City', 'name': 'Loulé' },
      { '@type': 'City', 'name': 'Olhão' },
    ],
  };

  return (
    <>
      <SEOHead
        title="Aquecimento e Anti-Humidade no Algarve | Evoluimos Comércio"
        description="Soluções de aquecimento, eliminação de humidade ascendente e arrefecimento natural em todo o Algarve. Avaliação inicial gratuita em Faro, Tavira, Lagos, Portimão."
        canonical="/algarve"
        image="/algarve-og.webp"
        imageWidth={1200}
        imageHeight={630}
        imageAlt="Moradia algarvia de dois pisos com paredes brancas, molduras de janela em ocre, portadas de madeira verde-escuro e telha de canudo vermelha, ao sol do fim da tarde"
        schemas={[
          localBusinessAlgarve,
          generateFAQSchema(FAQS),
          generateServiceSchema({
            name: 'Soluções de Conforto Térmico no Algarve',
            description: 'Aquecimento, anti-humidade e arrefecimento natural com instalação em todo o Algarve. Avaliação inicial gratuita.',
            url: `${COMPANY.baseUrl}/algarve`,
            serviceType: 'Conforto térmico residencial e empresarial',
            areaServed: [
              { '@type': 'AdministrativeArea', 'name': 'Algarve' },
              { '@type': 'Country', 'name': 'Portugal' },
            ],
          }),
          generatePtBreadcrumb([{ name: 'Algarve', path: '/algarve' }]),
        ]}
      />

      <div className="min-h-screen bg-gray-50 pt-10 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          <Breadcrumb items={[{ label: 'Início', path: '/' }, { label: 'Algarve', path: '/algarve' }]} />

          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm mt-6 mb-12"
          >
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-orange-600 text-xs font-extrabold uppercase tracking-widest mb-4">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  Algarve
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                  Aquecimento, Anti-Humidade e Arrefecimento <span className="text-orange-600">no Algarve</span>
                </h1>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Sediados em Vila Nova de Cacela, trabalhamos em todo o Algarve, do barlavento ao sotavento, com avaliação inicial gratuita e deslocação ao local quando o caso o justifica. Atendemos habitação privada, restauração e hotelaria.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={contactos.whatsapp} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-colors">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a href="tel:+351965026603"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold transition-colors">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                    +351 965 026 603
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
                {/* O recorte vertical entra por <source> e nao por uma segunda <img>
                    escondida com hidden md:block, porque o browser descarrega na mesma
                    o que esta escondido: assim o telemovel so vai buscar um ficheiro.
                    O contents tira ao <picture> a caixa de layout, senao o inset-0 da
                    <img> passava a contar a partir dele, que nao tem altura, em vez da
                    caixa que tem a proporcao.
                    Os dois ficheiros ja estao recortados a medida da caixa, 4:3 e 4:5,
                    por isso o object-cover nao chega a cortar nada. */}
                <picture className="contents">
                  <source media="(min-width: 1024px)" srcSet="/algarve-hero-4x5.webp" />
                  <img
                    src="/algarve-hero-4x3.webp"
                    width={1200}
                    height={900}
                    alt="Moradia algarvia de dois pisos com paredes brancas, molduras de janela em ocre, portadas de madeira verde-escuro e telha de canudo vermelha, ao sol do fim da tarde"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="eager"
                  />
                </picture>
              </div>
            </div>
          </motion.div>

          {/* Problems */}
          <section aria-label="Problemas comuns no Algarve" className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Problemas comuns no Algarve</h2>
            <p className="text-gray-600 mb-8 max-w-2xl">
              O clima do Algarve traz desafios específicos. Salinidade junto ao mar, oscilação de temperatura, pressão turística sazonal. Para cada problema, avaliamos qual a solução adequada.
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

          {/* Uma aplicacao no Algarve, a toda a largura. O ficheiro ja esta em 16:9,
              a mesma proporcao da caixa, por isso nao se perde nada ao recortar. */}
          <figure className="mb-12">
            <div className="rounded-2xl overflow-hidden aspect-[16/9]">
              <img
                src="/algarve-telhado-16x9.webp"
                width={1600}
                height={900}
                alt="Telhado de telha de canudo no Algarve revestido com ClimateCoating, de cor salmão uniforme, junto a uma platibanda branca"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="text-gray-600 text-sm mt-2">
              Cobertura de telha de canudo no Algarve, depois da aplicação do revestimento ClimateCoating.
            </figcaption>
          </figure>

          {/* Cities */}
          <section aria-label="Cidades servidas" className="mb-12 bg-white rounded-2xl p-8 border border-gray-100">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Servimos todo o Algarve</h2>
            <p className="text-gray-600 mb-6">
              Trabalhamos em qualquer concelho do distrito de Faro, com deslocação ao local quando o caso o justifica. Tempo de resposta tipicamente entre 24 e 72 horas.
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

          {/* FAQ */}
          <section aria-label="Perguntas frequentes" className="mb-12">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Perguntas frequentes sobre o serviço no Algarve</h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <div key={f.question} className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-2">{f.question}</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section aria-label="Pedir avaliação inicial gratuita" className="bg-orange-50 border border-orange-200 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Pedir avaliação inicial gratuita</h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto text-sm">
              Resposta em 24 a 72 horas. Avaliação inicial gratuita, normalmente à distância, sem compromisso.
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
            Servimos também <Link to="/lisboa" className="underline hover:text-orange-600">Lisboa e Margem Sul</Link>, <Link to="/porto" className="underline hover:text-orange-600">Porto e Norte</Link> e <Link to="/madeira-acores" className="underline hover:text-orange-600">Açores e Madeira</Link>.
          </p>

        </div>
      </div>
    </>
  );
}
