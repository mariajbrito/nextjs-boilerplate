import React from 'react';
import ProblemPage from '@/components/ProblemPage';

export default function HumidadeParedesPage() {
  return (
    <ProblemPage
      slug="humidade-nas-paredes"
      pageTitle="Humidade nas Paredes: Causas, Sinais e Solução Sem Obras"
      metaTitle="Humidade nas Paredes: Tratamento Sem Obras em Todo o País"
      metaDescription="Tem humidade nas paredes? Tratamos sem obras e sem picar, com 80 a 100% de redução da humidade. Avaliação inicial gratuita no Porto, Lisboa, Algarve e ilhas."
      heroImage="/semhumidade.png"
      heroImageAlt="Parede de casa portuguesa com humidade ascendente eliminada"
      introParagraph="Manchas escuras, tinta a descascar, salitre, cheiro a bolor. Se a sua casa tem estes sinais, o problema é humidade nas paredes. A boa notícia: hoje é possível tratar sem demolir."
      searchKeywords={[
        'humidade nas paredes',
        'humidade ascendente',
        'paredes com salitre',
        'casa húmida solução',
        'eliminar humidade sem obras',
      ]}
      problem="A humidade nas paredes é um dos problemas estruturais mais comuns em Portugal, especialmente em casas antigas, edifícios à beira-mar e habitações no piso térreo. A água acumula-se no interior do reboco, deteriora a pintura, fragiliza a alvenaria e cria um ambiente propício a bolores e ácaros. Para além do impacto visual, agrava alergias, asma e problemas respiratórios."
      causes={[
        {
          title: 'Humidade ascendente',
          text: 'Água do solo que sobe pelas paredes por capilaridade. Aparece nos primeiros 1,5 metros das paredes exteriores e divisórias. É o tipo mais frequente em edifícios anteriores aos anos 80, sem barreira anti-capilar funcional.',
        },
        {
          title: 'Condensação interior',
          text: 'Vapor de água do ambiente que condensa em superfícies frias. Surge tipicamente em cantos, tetos, atrás de móveis encostados a paredes exteriores e em zonas pouco ventiladas como casas de banho e cozinhas.',
        },
        {
          title: 'Infiltrações pelo exterior',
          text: 'Água da chuva que entra por fissuras na fachada, juntas de janelas, telhados em mau estado ou caleiras entupidas. Cria manchas localizadas que crescem em períodos de chuva intensa.',
        },
        {
          title: 'Salinidade junto ao mar',
          text: 'Em zonas costeiras, a maresia transporta sais que cristalizam nas paredes (salitre). Estes sais retêm humidade do ar e aceleram a degradação do reboco, mesmo em construções recentes.',
        },
      ]}
      consequences={[
        'Degradação da pintura, do reboco e da alvenaria, com custos crescentes de reparação',
        'Bolores e ácaros que pioram alergias, asma e problemas respiratórios em crianças e idosos',
        'Cheiro persistente a bolor que se impregna em móveis, roupas e cortinas',
        'Perda de eficiência energética, paredes húmidas isolam pior e aumentam custos de aquecimento entre 20 e 30%',
        'Desvalorização do imóvel à venda ou para arrendamento',
        'Em casos avançados, comprometimento estrutural e necessidade de obras profundas',
      ]}
      solution="A solução começa por identificar corretamente o tipo de humidade. Para humidade ascendente trabalhamos com o sistema alemão Drymat, que inverte o movimento capilar da água através de frequência eletromagnética. Não exige demolições, injecções químicas ou perfurações na parede. Para condensação e regulação do ar interior aplicamos o revestimento cerâmico ClimateCoating, que melhora o conforto térmico e mantém a humidade do ar próxima dos 55%. Para infiltrações exteriores aplicamos o ClimateCoating ThermoProtect na fachada, criando uma membrana impermeável e respirável."
      benefits={[
        '80 a 100% de redução da humidade nas paredes',
        'Instalação em poucas horas, sem obras pesadas',
        'Sem injecções químicas e sem demolição',
        'Compatível com edifícios históricos e em reabilitação',
        'Eficiência energética melhorada após a parede secar',
      ]}
      process={[
        { title: 'Avaliação inicial gratuita', text: 'Antes de propor o Drymat, avaliamos se o seu caso é de humidade ascendente, que é o problema que o sistema resolve. Com fotos das manchas, a planta e as medidas, identificamos o tipo de problema e apresentamos um plano e orçamento personalizado, sem compromisso. A medição de humidade no local faz-se quando o caso o justifica.' },
        { title: 'Instalação do Drymat', text: 'O equipamento é fixado a uma parede interior e ligado à corrente. Não há fios espalhados pelas divisões nem perfurações estruturais. Demora poucas horas.' },
        { title: 'Secagem progressiva', text: 'O Drymat inverte a capilaridade, a água deixa de subir e a parede vai secando. Os primeiros efeitos notam-se ao fim de alguns meses. Acompanhamos com medições periódicas.' },
        { title: 'Aplicação de ClimateCoating', text: 'Com a parede seca, aplicamos o revestimento cerâmico como uma tinta interior. Regula a humidade do ar e reforça o conforto térmico.' },
        { title: 'Acompanhamento técnico', text: 'Acompanhamos a secagem com medições periódicas e ficamos disponíveis para rever o caso sempre que for preciso.' },
      ]}
      faqs={[
        { question: 'Como sei se tenho humidade ascendente ou apenas condensação?', answer: 'A humidade ascendente aparece sempre na zona inferior das paredes, até cerca de 1,5 metros de altura, com manchas horizontais, salitre branco e tinta a descascar. A condensação aparece em cantos, tetos, atrás de móveis e perto de janelas, normalmente em zonas pouco ventiladas, e melhora temporariamente com ventilação.' },
        { question: 'O Drymat funciona em qualquer tipo de parede?', answer: 'Sim. O sistema é compatível com paredes em pedra, tijolo, betão, taipa, adobe e alvenarias mistas. É especialmente eficaz em construções antigas onde não existe barreira anti-capilar.' },
        { question: 'Demora quanto tempo a ver resultados visíveis?', answer: 'Os primeiros efeitos notam-se ao fim de alguns meses. A secagem completa depende do caso e pode ir de alguns meses até cerca de 3 anos, conforme a idade e a gravidade do problema.' },
        { question: 'É preciso retirar os móveis ou sair de casa durante a instalação?', answer: 'Não. A instalação é não invasiva e demora apenas algumas horas. Pode continuar a viver normalmente na casa durante todo o processo de secagem.' },
        { question: 'O sistema consome muita eletricidade?', answer: 'O Drymat consome menos do que uma lâmpada LED, cerca de 0,5 a 1 watt. O custo mensal de eletricidade é praticamente imperceptível na fatura.' },
        { question: 'Funciona em apartamentos?', answer: 'Depende do piso. O Drymat trata humidade ascendente, que em regra só afeta o rés-do-chão e os pisos em contacto com o solo. Num primeiro andar ou acima, a causa costuma ser outra, infiltração ou condensação, e o tratamento é outro. Na avaliação inicial identificamos qual é o seu caso.' },
        { question: 'O salitre desaparece sem ser raspado?', answer: 'Não. O salitre só se forma enquanto houver humidade: quando a parede seca, deixa de se formar. O que já está na parede tem de ser raspado e a parede pintada depois de seca.' },
        { question: 'Atendem em todo o Portugal?', answer: 'Sim. Estamos sediados no Algarve e trabalhamos em todo o Portugal continental, Açores e Madeira. A avaliação inicial é gratuita e faz-se normalmente à distância, e deslocamo-nos ao local quando o caso o justifica. Resposta inicial entre 24 e 72 horas após contacto.' },
      ]}
      relatedProducts={[
        { label: 'Drymat Anti-Humidade', path: '/products/drymat' },
        { label: 'ClimateCoating', path: '/products/climatecoating' },
      ]}
      relatedSolutions={[
        { label: 'Eliminar humidade nas paredes', path: '/solutions/eliminate-moisture' },
        { label: 'Melhoramento térmico', path: '/isolamento-termico' },
        { label: 'Reduzir custos de aquecimento', path: '/reduzir-custos-aquecimento' },
      ]}
      paginaIrma={{
        frase: 'Para perceber que tipo de humidade tem, veja',
        to: '/solutions/eliminate-moisture',
        label: 'Como Distinguir os Tipos de Humidade nas Paredes',
      }}
      serviceName="Tratamento de humidade nas paredes sem obras"
      serviceType="Tratamento de humidade ascendente, condensação e infiltrações"
    />
  );
}
