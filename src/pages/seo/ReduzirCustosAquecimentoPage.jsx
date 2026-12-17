import React from 'react';
import ProblemPage from '@/components/ProblemPage';

export default function ReduzirCustosAquecimentoPage() {
  return (
    <ProblemPage
      slug="reduzir-custos-aquecimento"
      pageTitle="Reduzir Custos de Aquecimento em Casa"
      metaTitle="Aquecimento Económico em Casa: Reduzir a Fatura Sem Obras"
      metaDescription="Como ter aquecimento económico em casa: infravermelhos de baixo consumo, melhoramento térmico ClimateCoating e integração com painéis solares. Até 60% menos na fatura."
      heroImage="/reduzircustos.png"
      heroImageAlt="Familia confortável com aquecimento eficiente e baixo consumo"
      introParagraph="Aquecer a casa não tem de ser sinónimo de contas de eletricidade dolorosas. Combinando equipamentos eficientes, melhoramento térmico e bons hábitos, é possível baixar a fatura de aquecimento em 40 a 60% sem perder conforto."
      searchKeywords={[
        'reduzir custos aquecimento',
        'aquecimento económico',
        'como aquecer casa barato',
        'aquecimento eficiente',
        'poupar energia em casa',
      ]}
      problem="A fatura de eletricidade em Portugal é uma das mais altas da Europa, sobretudo durante os meses de inverno. Famílias com aquecedores eléctricos convencionais, termoacumuladores antigos e casas com muita perda de calor chegam a pagar valores superiores a 200 euros por mês entre Dezembro e Fevereiro. A maior parte do problema não está no consumo do equipamento mas na ineficiência do conjunto: equipamento desadequado + muita perda de calor + hábitos pouco optimizados."
      causes={[
        {
          title: 'Equipamentos de baixa eficiência',
          text: 'Aquecedores a óleo, termoventiladores e radiadores convencionais transformam praticamente toda a eletricidade em calor que se escapa rapidamente. Não há optimização do ponto onde o calor é gerado.',
        },
        {
          title: 'Perda de calor pela envolvente',
          text: 'Paredes, telhados e janelas sem tratamento térmico permitem perdas de calor entre 30 e 50%. Por cada kWh gerado, metade pode escapar pela envolvente do edifício em poucas horas.',
        },
        {
          title: 'Humidade nas paredes',
          text: 'Paredes húmidas conduzem calor para o exterior cerca de 4 vezes mais rapidamente do que paredes secas. Por isso, casas com humidade têm sempre contas de aquecimento mais altas.',
        },
        {
          title: 'Aquecimento contínuo de divisões pouco utilizadas',
          text: 'Aquecer toda a casa a uma temperatura uniforme, mesmo divisões pouco usadas, multiplica os custos. A solução é aquecimento zonal, com controlo independente por divisão.',
        },
      ]}
      consequences={[
        'Faturas de eletricidade entre 150 e 300 euros mensais no inverno',
        'Adopção de aquecimento intermitente que cria sensação contínua de frio',
        'Stress financeiro recorrente nos meses frios, especialmente em famílias jovens e reformados',
        'Tendência para baixar a temperatura desejada e viver com frio dentro de casa',
        'Aumento de problemas respiratórios devido a casas frias e húmidas',
        'Desvalorização do imóvel face a casas com melhor classificação energética',
      ]}
      solution="A solução é integrada. Primeiro, melhoramos o desempenho da envolvente do edifício com revestimento cerâmico ClimateCoating, que reduz pontes térmicas e regula a humidade do ar. Se houver humidade ascendente, instalamos o Drymat antes do melhoramento térmico. Depois, substituímos equipamentos ineficientes por aquecimento por infravermelhos (ComfortSun ou Duotherm) com controlo zonal por termóstato. Por fim, alinhamos com painéis fotovoltaicos para alimentar todo o sistema a energia solar. O resultado típico é uma redução de custos entre 40 e 60%, com mais conforto."
      benefits={[
        'Redução de custos de aquecimento entre 40 e 60% em casos típicos',
        'Mais conforto térmico, com temperaturas mais constantes',
        'Independência energética crescente com integração de fotovoltaico',
        'Equipamentos sem combustão, sem manutenção anual e sem riscos de monóxido de carbono',
        'Investimento amortizável entre 4 e 8 anos em poupança directa',
        'Aumento do valor do imóvel e da sua classe energética',
      ]}
      process={[
        { title: 'Diagnóstico energético', text: 'Análise das perdas térmicas, da humidade nas paredes e dos equipamentos actuais, com as fotos, as faturas e as medidas que nos enviar. Quantificamos onde está a perder energia e, quando o caso o justifica, vemos o imóvel no local.' },
        { title: 'Plano de intervenção priorizado', text: 'Recomendamos primeiro o que mais impacto tem na conta. Em casas com humidade, tratar a humidade vem antes do melhoramento térmico. Em casas frias mas secas, o melhoramento térmico vem antes do equipamento.' },
        { title: 'Instalação faseada', text: 'A intervenção pode ser feita em uma só fase ou faseada ao longo de meses, conforme orçamento. Cada etapa gera poupança imediata na fatura seguinte.' },
        { title: 'Acompanhamento e medições', text: 'Após instalação, ajudamos a configurar termóstatos, programar horários e medir a poupança real ao longo das primeiras estações.' },
      ]}
      faqs={[
        { question: 'Qual é o aquecimento mais económico para uma casa em Portugal?', answer: 'Em casas com pouca perda de calor, o aquecimento por infravermelhos combinado com painéis fotovoltaicos é geralmente a solução mais económica em uso. Em casas frias, tratar primeiro o melhoramento térmico (ClimateCoating) e a humidade (Drymat) gera maior poupança do que mudar de equipamento.' },
        { question: 'Os painéis infravermelhos consomem menos do que aquecedores convencionais?', answer: 'Sim. Como aquecem por radiação directa, transferem mais energia útil para as pessoas e objectos, e menos para aquecer o ar (que escapa). Em divisões com pouca perda de calor, o consumo eficaz é entre 30 e 50% inferior ao de aquecedores tradicionais.' },
        { question: 'Vale a pena substituir o esquentador a gás?', answer: 'Em muitos casos sim. Os esquentadores eléctricos Clage instantâneos eliminam o consumo de gás, são mais compactos e funcionam só quando há procura de água quente. Quando combinados com painéis fotovoltaicos, o custo operativo da água quente baixa drasticamente.' },
        { question: 'Quanto tempo demora o retorno do investimento?', answer: 'Tipicamente entre 4 e 8 anos, dependendo do ponto de partida. Casas com humidade severa ou com aquecimento a óleo recuperam o investimento mais depressa, porque a poupança é maior. Em todos os casos, o conforto melhora a partir do primeiro inverno.' },
        { question: 'Existem apoios para eficiência energética?', answer: 'Sim, regularmente existem programas como o Fundo Ambiental, vales de eficiência, IFRRU ou apoios da Comissão Europeia (NextGenerationEU). Mantemos atenção aos programas activos no momento da intervenção e informamos os clientes.' },
        { question: 'É possível fazer tudo de uma vez ou só faseado?', answer: 'Recomendamos faseado quando o orçamento o exige, porque cada etapa gera poupança imediata. A sequência ideal é: tratar humidade, depois melhorar o comportamento térmico (ClimateCoating), depois substituir equipamento de aquecimento, e por fim integrar painéis solares.' },
        { question: 'Compatível com bombas de calor?', answer: 'Sim. As soluções complementam-se. A bomba de calor é eficiente em casas com pouca perda de calor. O ClimateCoating melhora o conforto térmico, o Drymat elimina humidade e o aquecimento por infravermelhos pode reforçar divisões mais frias.' },
        { question: 'Atendem todo o país?', answer: 'Sim. Sediados no Algarve, com cobertura nacional: Lisboa, Porto, Coimbra, Setúbal, Braga, Açores e Madeira. A avaliação inicial é gratuita e faz-se normalmente à distância, e deslocamo-nos ao local quando o caso o justifica. Resposta entre 24 e 72 horas.' },
      ]}
      relatedProducts={[
        { label: 'ClimateCoating', path: '/products/climatecoating' },
        { label: 'Duotherm radiante', path: '/products/duotherm' },
        { label: 'ComfortSun infravermelho', path: '/products/comfortsun' },
        { label: 'Esquentadores Clage', path: '/products/esquentadores' },
      ]}
      relatedSolutions={[
        { label: 'Aquecimento sem obras', path: '/aquecimento-sem-obras' },
        { label: 'Melhoramento térmico', path: '/isolamento-termico' },
        { label: 'Humidade nas paredes', path: '/humidade-nas-paredes' },
        { label: 'Reduzir custos de aquecimento', path: '/solutions/reduce-heating-costs' },
      ]}
      paginaIrma={{
        frase: 'Para empresas e edifícios, veja',
        to: '/solutions/reduce-heating-costs',
        label: 'Eficiência Energética em Edifícios: Retorno do Investimento',
      }}
      serviceName="Aquecimento eficiente e eficiência energética"
      serviceType="Eficiência energética residencial e empresarial"
    />
  );
}
