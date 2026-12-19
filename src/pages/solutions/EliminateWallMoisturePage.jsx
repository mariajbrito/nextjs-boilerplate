import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, AlertTriangle, Droplet, Shield, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import SEOHead from '@/components/SEOHead';
import { useCanonical } from '@/hooks/useCanonical';
import PaginaIrma from '@/components/PaginaIrma';
import Breadcrumb from '@/components/Breadcrumb';
import PrimeiroPasso from '@/components/PrimeiroPasso';
import { generateFAQSchema, generateServiceSchema, generatePtBreadcrumb } from '@/utils/schemaMarkup';
import { COMPANY } from '@/config/company';

const EliminateWallMoisturePage = () => {
  const { language = 'pt', t = {} } = useLanguage() || {};
  const { canonical, alternates } = useCanonical();

  const isPt = language === 'pt';
  const title = isPt ? 'Eliminar Humidade nas Paredes' : 'Eliminate Wall Moisture';
  /* O h1 anuncia o que esta pagina faz e a irma nao: distinguir as causas umas
     das outras. O title curto continua a ser o nome da pagina no breadcrumb,
     no BreadcrumbList e no alt do hero. */
  const h1 = isPt
    ? 'Como Distinguir os Tipos de Humidade nas Paredes'
    : 'How to Tell Apart the Types of Wall Moisture';
  // Esta pagina fica com o cluster informativo (humidade ascendente, capilaridade,
  // condensacao, salitre). O termo de cabeca 'humidade nas paredes' pertence a
  // /humidade-nas-paredes, para as duas nao competirem pelo mesmo resultado.
  const metaTitle = isPt
    ? 'Tipos de Humidade: Ascendente, Capilaridade e Condensação'
    : 'Types of Moisture: Rising Damp, Capillary and Condensation';
  const desc = isPt
    ? 'Humidade ascendente, capilaridade, condensação ou infiltração? Saiba como distinguir cada causa e que tratamento se aplica. Avaliação inicial gratuita.'
    : 'Rising damp, capillary moisture, condensation or infiltration? Learn how to tell each cause apart and which treatment applies. Free initial assessment.';

  const faqs = isPt ? [
    { question: 'O que é a humidade ascendente?', answer: 'É a água que sobe pelas paredes a partir do solo, por capilaridade. É o tipo de humidade mais difícil de tratar e o mais frequente em edifícios antigos ou em zonas húmidas como o litoral.' },
    { question: 'Como sei que tenho humidade ascendente e não condensação?', answer: 'A humidade ascendente aparece sempre na zona inferior das paredes (até cerca de 1,5 metros), com manchas, salitre, tinta a descascar e cheiro a bolor. Já a condensação aparece nos cantos e tetos, perto de janelas, e tipicamente desaparece com ventilação adequada.' },
    { question: 'Quanto tempo demora a eliminar a humidade nas paredes?', answer: 'Os primeiros efeitos notam-se ao fim de alguns meses. A secagem completa depende do caso e pode ir de alguns meses até cerca de 3 anos, conforme a idade e a gravidade do problema.' },
    { question: 'O Drymat funciona em edifícios antigos e casas em reabilitação?', answer: 'Depende do tipo de humidade. O Drymat não exige demolição, mas só trata humidade ascendente. Em edifícios históricos ou classificados, confirme as regras aplicáveis antes de avançar.' },
    { question: 'É necessário fazer obras para instalar o Drymat?', answer: 'Não. O sistema Drymat é instalado numa parede em poucas horas, sem demolição. O ClimateCoating, quando aplicado posteriormente, funciona como uma tinta normal.' },
    { question: 'Como elimino o salitre e o cheiro a mofo nas paredes?', answer: 'A causa do salitre e do cheiro a mofo é a humidade. Com a parede a secar, o salitre deixa de se formar e o cheiro vai desaparecendo. O salitre que já está na parede tem de ser raspado e a parede pintada depois de seca.' },
    { question: 'Atendem no Algarve, Lisboa e Porto?', answer: 'Sim. Estamos sediados no Algarve, com cobertura nacional, e instalamos em todo o Portugal continental e ilhas. A avaliação inicial é gratuita e faz-se normalmente à distância, e deslocamo-nos ao local quando o caso o justifica.' },
  ] : [
    { question: 'What is ascending moisture?', answer: 'It is water rising through walls from the ground, by capillary action. It is the most difficult type of moisture to treat and the most common in older buildings or coastal areas.' },
    { question: 'How do I know if I have ascending moisture and not condensation?', answer: 'Ascending moisture appears in the lower part of walls (up to about 1.5 metres), with stains, saltpeter, peeling paint and mold smell. Condensation appears in corners and ceilings, near windows, and usually disappears with proper ventilation.' },
    { question: 'How long does it take to eliminate wall moisture?', answer: 'The first effects show after a few months. Complete drying depends on the case and can take from a few months up to around 3 years, according to the age and severity of the problem.' },
    { question: 'Does Drymat work in old buildings under rehabilitation?', answer: 'It depends on the type of damp. Drymat requires no demolition, but it only treats rising damp. In historic or listed buildings, check the applicable rules before going ahead.' },
    { question: 'Is construction work needed?', answer: 'No. The Drymat system is installed in a few hours without demolition. ClimateCoating is then applied like a normal paint.' },
    { question: 'How do I eliminate saltpeter and mold smell?', answer: 'Saltpeter and mold smell are caused by moisture. As the wall dries, saltpeter stops forming and the smell fades. Saltpeter already on the wall has to be scraped off and the wall repainted once it is dry.' },
    { question: 'Do you serve all of Portugal?', answer: 'Yes. We are based in the Algarve and operate nationwide, including mainland Portugal, the Azores and Madeira. The initial assessment is free and usually done remotely, and we travel to the site where the case warrants it.' },
  ];

  const symptoms = isPt
    ? ['Manchas escuras nas paredes', 'Cheiro a bolor e humidade', 'Tinta a descascar', 'Saúde prejudicada (alergias, asma)', 'Degradação da estrutura', 'Custos energéticos elevados']
    : ['Dark stains on walls', 'Mold and dampness smell', 'Peeling paint', 'Health issues (allergies, asthma)', 'Structural degradation', 'High energy costs'];

  const results = [
    { icon: TrendingDown, value: '80-100%', label: isPt ? 'Redução humidade' : 'Moisture reduction' },
    { icon: CheckCircle2, value: isPt ? 'Sem obras' : 'No works', label: isPt ? 'Sem demolição' : 'No demolition' },
    { icon: Droplet,      value: isPt ? 'Alguns meses' : 'A few months', label: isPt ? 'Primeiros efeitos' : 'First effects' },
    { icon: Shield,       value: isPt ? 'Nacional' : 'Nationwide', label: isPt ? 'Cobertura' : 'Coverage' },
  ];

  return (
    <>
      <SEOHead
        title={metaTitle}
        description={desc}
        canonical={canonical}
        alternates={alternates}
        schemas={[
          generateFAQSchema(faqs),
          generateServiceSchema({
            name: isPt ? 'Eliminação de Humidade Ascendente' : 'Ascending Moisture Elimination',
            description: isPt
              ? 'Serviço de eliminação de humidade ascendente em paredes sem obras, com Drymat e ClimateCoating. Avaliação inicial gratuita.'
              : 'Service to eliminate ascending wall moisture without renovation, using Drymat and ClimateCoating. Free initial assessment.',
            url: `${COMPANY.baseUrl}/solutions/eliminate-moisture`,
            serviceType: isPt ? 'Tratamento de humidade nas paredes' : 'Wall moisture treatment',
          }),
          generatePtBreadcrumb([
            { name: isPt ? 'Soluções' : 'Solutions', path: '/solutions' },
            { name: title, path: '/solutions/eliminate-moisture' },
          ]),
        ]}
        language={language}
        image="/ClimateCoating/bannermarketing.png"
      />

      <div className="min-h-screen pb-16">
        {/* Hero */}
        <div className="relative h-80 md:h-[500px] overflow-hidden">
          <img
            src="/semhumidade.png"
            alt={title}
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/80" />
          <div className="absolute inset-0 flex flex-col">
            <div className="flex justify-center pt-3 px-4">
            <Breadcrumb
              items={[
                { label: t?.nav?.home || 'Início', path: '/' },
                { label: t?.nav?.solutions || 'Soluções', path: '/solutions' },
                { label: title, path: '/solutions/eliminate-moisture' }
              ]}
              dark
            />
            </div>
            <div className="flex-1 flex flex-col items-center justify-center text-center px-4 pb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight drop-shadow-lg">{h1}</h1>
          </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-5xl mt-10">

          {/* Results row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {results.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-orange-50 border border-orange-100 rounded-2xl p-5 text-center"
                >
                  <Icon className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-orange-600 mb-1">{r.value}</div>
                  <div className="text-xs text-gray-600">{r.label}</div>
                </motion.div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">

              {/* Problem */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0" />
                  <h2 className="text-2xl font-bold text-gray-900">
                    {isPt ? 'O Problema da Humidade' : 'The Moisture Problem'}
                  </h2>
                </div>
                <p className="text-gray-700 leading-relaxed mb-5">
                  {isPt
                    ? 'A humidade ascendente é um dos problemas mais comuns em habitações e comércio portugueses, especialmente em edifícios antigos. A água sobe pelas paredes por capilaridade, causando danos estruturais, problemas de saúde e perda de valor do imóvel.'
                    : 'Ascending moisture is one of the most common problems in Portuguese homes and businesses, especially in older buildings. Water rises through walls by capillary action, causing structural damage, health problems, and loss of property value.'}
                </p>
                <div className="bg-red-50 border border-red-100 rounded-xl p-5">
                  <p className="text-sm font-semibold text-red-700 mb-3">
                    {isPt ? 'Sinais de alerta:' : 'Warning signs:'}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {symptoms.map(s => (
                      <div key={s} className="flex items-center gap-2 text-sm text-red-600">
                        <span className="w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0" />
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Solution */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <h2 className="text-2xl font-bold text-gray-900">
                    {isPt ? 'A Nossa Solução' : 'Our Solution'}
                  </h2>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {isPt
                    ? 'Combinamos o sistema DRYMAT (eliminação da humidade ascendente por frequência eletromagnética) com o ClimateCoating (revestimento térmico cerâmico) para uma solução completa e duradoura.'
                    : 'We combine the DRYMAT system (ascending moisture elimination via electromagnetic frequency) with ClimateCoating (ceramic thermal coating) for a complete and lasting solution.'}
                </p>

                <div className="space-y-4">
                  <div className="flex gap-4 p-5 bg-white border border-gray-200 rounded-xl">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Droplet className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">DRYMAT</h3>
                      <p className="text-sm text-gray-600">
                        {isPt
                          ? 'Sistema alemão de frequência eletromagnética que inverte o movimento capilar da água nas paredes. Sem obras, sem demolições.'
                          : 'German electromagnetic frequency system that reverses capillary water movement in walls. No construction, no demolition.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-5 bg-white border border-gray-200 rounded-xl">
                    <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">ClimateCoating</h3>
                      <p className="text-sm text-gray-600">
                        {isPt
                          ? 'Revestimento cerâmico que melhora o conforto térmico e impede a condensação. Reduz custos energéticos em até 30%.'
                          : 'Ceramic coating that improves thermal comfort and prevents condensation. Reduces energy costs by up to 30%.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tipos de humidade */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {isPt ? 'Tipos de humidade nas paredes' : 'Types of wall moisture'}
                </h2>
                <p className="text-gray-700 leading-relaxed mb-5">
                  {isPt
                    ? 'Nem toda a humidade é igual. Identificar corretamente o tipo é essencial para escolher o tratamento certo. Trabalhamos os três tipos mais frequentes em Portugal:'
                    : 'Not all moisture is the same. Correct identification is essential to choose the right treatment. We address the three most common types in Portugal:'}
                </p>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-xl">
                    <h3 className="font-bold text-gray-900 mb-1">{isPt ? 'Humidade ascendente' : 'Ascending moisture'}</h3>
                    <p className="text-sm text-gray-700">
                      {isPt
                        ? 'Sobe do solo pelas paredes por capilaridade. Manchas até 1,5 metros de altura, salitre, tinta a descascar. É a mais comum em casas antigas e edifícios à beira-mar. Resolvida pelo Drymat.'
                        : 'Rises from the ground by capillary action. Stains up to 1.5m, saltpeter, peeling paint. Most common in old houses and seaside buildings. Solved by Drymat.'}
                    </p>
                  </div>
                  <div className="border-l-4 border-cyan-500 bg-cyan-50 p-4 rounded-r-xl">
                    <h3 className="font-bold text-gray-900 mb-1">{isPt ? 'Condensação' : 'Condensation'}</h3>
                    <p className="text-sm text-gray-700">
                      {isPt
                        ? 'Vapor de água que condensa em paredes frias, sobretudo no inverno. Manchas escuras nos cantos, tetos e atrás de móveis. Resolvida com ClimateCoating, que regula a humidade do ar interior para cerca de 55%.'
                        : 'Water vapor condensing on cold walls, especially in winter. Dark stains in corners, ceilings and behind furniture. Solved with ClimateCoating, which regulates indoor humidity to around 55%.'}
                    </p>
                  </div>
                  <div className="border-l-4 border-orange-500 bg-orange-50 p-4 rounded-r-xl">
                    <h3 className="font-bold text-gray-900 mb-1">{isPt ? 'Infiltrações' : 'Infiltrations'}</h3>
                    <p className="text-sm text-gray-700">
                      {isPt
                        ? 'Água que entra do exterior por fissuras, telhados ou fachadas. Resolvida com ClimateCoating ThermoProtect na fachada, que cria uma membrana impermeável e respirável.'
                        : 'Water entering from outside through cracks, roofs or facades. Solved with ClimateCoating ThermoProtect on the facade, creating a waterproof and breathable membrane.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Como funciona o processo */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {isPt ? 'Como funciona o tratamento (passo a passo)' : 'How the treatment works (step by step)'}
                </h2>
                <ol className="space-y-3">
                  {(isPt ? [
                    { t: 'Avaliação inicial gratuita', d: 'Antes de propor o Drymat, avaliamos se o seu caso é de humidade ascendente, que é o problema que o sistema resolve. Com fotos, a planta e as medidas, identificamos o tipo de problema e apresentamos um plano e orçamento personalizado, sem compromisso. A medição de humidade no local faz-se quando o caso o justifica.' },
                    { t: 'Instalação do Drymat', d: 'Em poucas horas, sem obras. O equipamento é fixado a uma parede e ligado à corrente. Não há fios pelas divisões nem demolições.' },
                    { t: 'Secagem progressiva', d: 'O Drymat inverte a capilaridade e a água deixa de subir. Os primeiros efeitos notam-se ao fim de alguns meses. Acompanhamos a evolução com medições.' },
                    { t: 'Aplicação de ClimateCoating (opcional)', d: 'Quando a parede já está seca, aplica-se ClimateCoating como tinta interior para regular a humidade do ar e reforçar o conforto térmico.' },
                    { t: 'Acompanhamento técnico', d: 'Acompanhamos a secagem com medições periódicas e ficamos disponíveis para rever o caso.' },
                  ] : [
                    { t: 'Free initial assessment', d: 'Before proposing Drymat, we assess whether your case is rising damp, which is the problem the system solves. With photos, the floor plan and the measurements we identify the type of problem and deliver a tailored plan and quote, no commitment. On-site moisture measurement happens where the case warrants it.' },
                    { t: 'Drymat installation', d: 'A few hours, no construction. The device is mounted on a wall and connected to power. No wires across rooms, no demolition.' },
                    { t: 'Progressive drying', d: 'Drymat reverses capillary action and water stops rising. The first effects show after a few months. We monitor progress with measurements.' },
                    { t: 'ClimateCoating application (optional)', d: 'Once the wall is dry, ClimateCoating is applied as interior paint to regulate humidity and improve thermal comfort.' },
                    { t: 'Technical follow-up', d: 'We monitor the drying with periodic measurements and stay available to review the case.' },
                  ]).map((s, i) => (
                    <li key={i} className="flex gap-4 p-4 bg-white border border-gray-200 rounded-xl">
                      <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">{i + 1}</div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{s.t}</h3>
                        <p className="text-sm text-gray-600">{s.d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Onde atendemos */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {isPt ? 'Onde tratamos humidade nas paredes' : 'Where we treat wall moisture'}
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {isPt
                    ? 'O problema da humidade é particularmente comum em zonas costeiras e em edifícios antigos. Trabalhamos em todo o Portugal, com sede no Algarve.'
                    : 'Wall moisture is particularly common in coastal areas and older buildings. We operate throughout Portugal, headquartered in the Algarve.'}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
                  {['Algarve', 'Lisboa', 'Porto', 'Setúbal', 'Coimbra', 'Madeira', 'Açores', 'Évora', 'Faro'].map(r => (
                    <div key={r} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0" />
                      {r}
                    </div>
                  ))}
                </div>
                {isPt && (
                  <p className="text-sm text-gray-600 mt-4">
                    Cobertura especial no <Link to="/algarve" className="text-orange-600 font-bold hover:underline">Algarve</Link>, com resposta em 24 a 72 horas.
                  </p>
                )}
              </div>

              {/* FAQ */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-5">FAQ</h2>
                <div className="space-y-4">
                  {faqs.map((faq, i) => (
                    <div key={i} className="border border-gray-200 rounded-xl p-5">
                      <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                      <p className="text-gray-600 text-sm">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primeiro passo, mesmo antes do pedido de contacto */}
              <PrimeiroPasso
                lang={isPt ? 'pt' : 'en'}
                tituloClassName="text-2xl font-bold text-gray-900 mb-5"
              />
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="bg-orange-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-xl mb-3">
                  {isPt ? 'Avaliação Inicial Gratuita' : 'Free Initial Assessment'}
                </h3>
                <p className="text-orange-100 text-sm mb-5">
                  {isPt
                    ? 'Peça uma avaliação inicial gratuita, normalmente à distância. Sem compromisso.'
                    : 'Request a free initial assessment, usually done remotely. No commitment.'}
                </p>
                <Link to="/contact" className="block w-full py-3 bg-white text-orange-600 rounded-xl text-center font-bold hover:bg-orange-50 transition-colors">
                  {isPt ? 'Pedir Avaliação' : 'Request Assessment'}
                </Link>
                <div className="mt-4 pt-4 border-t border-orange-500 space-y-2 text-sm text-orange-100">
                  <div>✓ {isPt ? 'Resposta em 24h' : 'Response in 24h'}</div>
                  <div>✓ {isPt ? 'Orçamento sem obras' : 'Quote without construction'}</div>
                  <div>✓ {isPt ? 'Acompanhamento técnico' : 'Technical follow-up'}</div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-2xl p-5">
                <h4 className="font-bold text-gray-900 mb-3">
                  {isPt ? 'Produtos relacionados' : 'Related products'}
                </h4>
                <div className="space-y-2">
                  <Link to="/products/drymat" className="flex items-center justify-between text-sm text-gray-600 hover:text-orange-600 py-2 border-b border-gray-100 transition-colors">
                    DRYMAT <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/products/climatecoating" className="flex items-center justify-between text-sm text-gray-600 hover:text-orange-600 py-2 transition-colors">
                    ClimateCoating <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isPt ? (
        <PaginaIrma
          to="/humidade-nas-paredes"
          label="Humidade nas Paredes: Causas, Sinais e Solução Sem Obras"
          texto="Esta página explica como se distinguem os tipos de humidade e que tratamento se aplica a cada um. Para tratar a humidade numa casa concreta, veja:"
        />
      ) : null}
    </>
  );
};

export default EliminateWallMoisturePage;
