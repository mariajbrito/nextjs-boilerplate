import React from 'react';
import ProblemPage from '@/components/ProblemPage';

export default function CasaQuenteVeraoPage() {
  return (
    <ProblemPage
      slug="casa-quente-no-verao"
      pageTitle="Casa Quente no Verão: Como Refrescar Sem Ar Condicionado"
      metaTitle="Casa Quente no Verão: Como Baixar 5 a 10 Graus Sem Obras"
      metaDescription="Casa muito quente no verão? Baixe a temperatura interior 5 a 10 graus com revestimento térmico ClimateCoating e bioclimatizadores. Sem obras, sem gases e com baixo consumo."
      heroImage="/arrefecimentonatural.png"
      heroImageAlt="Casa fresca no verão com arrefecimento natural"
      introParagraph="Há casas que se tornam fornos no verão. Tetos altos, pouca ventilação cruzada, fachadas expostas ao sol. O ar condicionado parece a única solução, mas existem alternativas com menos consumo, sem gases e melhores para a saúde."
      searchKeywords={[
        'casa quente no verão',
        'reduzir calor dentro de casa',
        'arrefecimento natural',
        'casa fresca sem ar condicionado',
        'bioclimatizador',
      ]}
      problem="Em Portugal, as ondas de calor são cada vez mais intensas e prolongadas. Casas com fachadas expostas ao sol da tarde, tectos baixos ou pouca ventilação cruzada chegam facilmente aos 32 a 35 graus interiores no verão. O ar condicionado tradicional resolve o problema mas tem três custos: consome muita eletricidade, ressecam o ar e usam gases refrigerantes com impacto ambiental. Existe forma de manter a casa fresca sem depender dele."
      causes={[
        {
          title: 'Fachada exposta ao sol da tarde',
          text: 'Paredes orientadas a oeste e a sudoeste absorvem radiação solar durante horas e libertam-na para o interior à noite, mantendo a casa quente mesmo após o pôr-do-sol.',
        },
        {
          title: 'Fachada sem proteção ao calor',
          text: 'Paredes simples, sem tratamento térmico na fachada, transferem rapidamente o calor do exterior para o interior. Em horas de pico, a temperatura interior aproxima-se da exterior.',
        },
        {
          title: 'Cobertura sem proteção térmica',
          text: 'Telhados e terraços recebem incidência solar directa. Sem proteção, o calor irradia para os pisos superiores, transformando últimos andares e sótãos em zonas extremamente quentes.',
        },
        {
          title: 'Janelas grandes sem sombreamento',
          text: 'Vidros sem proteção solar ou sem estores funcionais permitem entrada de radiação directa, aquecendo móveis, pavimentos e ar interior em poucas horas.',
        },
      ]}
      consequences={[
        'Temperaturas interiores entre 30 e 35 graus, mesmo à noite',
        'Sono prejudicado, irritabilidade e fadiga acumulada durante o verão',
        'Riscos de saúde para idosos, crianças e pessoas com doenças cardiovasculares',
        'Contas de eletricidade altas com ar condicionado permanentemente ligado',
        'Uso intensivo de ventiladores que mexem o ar quente sem o arrefecer',
        'Móveis, pavimentos e equipamentos degradam-se mais rapidamente',
      ]}
      solution="Combinamos duas tecnologias complementares. Os bioclimatizadores arrefecem o ar por evaporação natural, sem compressor, sem gases e com consumo até 80% inferior ao do ar condicionado tradicional. O revestimento cerâmico ClimateCoating ThermoProtect, aplicado nas fachadas e coberturas como uma tinta, reflete a radiação solar e baixa a temperatura da superfície em 10 a 20 graus. Em conjunto, conseguem reduzir a temperatura interior em 5 a 10 graus sem instalar uma única unidade de ar condicionado."
      benefits={[
        'Redução de 5 a 10 graus na temperatura interior, sem ar condicionado',
        'Consumo eléctrico até 80% inferior ao do AC tradicional',
        'Sem gases refrigerantes (HFC) e sem impacto na camada de ozono',
        'Ar fresco e humidificado, não seco como o de aparelhos de AC',
        'ClimateCoating com garantia superior a 15 anos',
        'Compatível com fachadas históricas e edifícios em reabilitação',
      ]}
      process={[
        { title: 'Diagnóstico térmico inicial', text: 'Análise da orientação solar, das superfícies expostas, do comportamento térmico e dos pontos de entrada de calor. Identificamos as zonas críticas a tratar.' },
        { title: 'Aplicação de ClimateCoating ThermoProtect', text: 'Aplicação do revestimento cerâmico nas fachadas e coberturas como uma tinta. A superfície reflete a radiação solar e a casa deixa de aquecer pelo exterior.' },
        { title: 'Instalação de bioclimatizadores', text: 'Instalação de bioclimatizadores nas divisões principais. O ar passa por filtros humidificados, é arrefecido por evaporação e distribuído pela divisão.' },
        { title: 'Otimização da ventilação', text: 'Aconselhamento sobre ventilação cruzada, melhor utilização de estores e momentos do dia para abrir e fechar a casa.' },
      ]}
      faqs={[
        { question: 'Os bioclimatizadores funcionam mesmo em climas secos como o Algarve?', answer: 'Sim. Os bioclimatizadores são particularmente eficazes em climas quentes e secos. Quando o ar é seco, a evaporação da água absorve mais calor, o que aumenta o efeito de arrefecimento. Em zonas costeiras com humidade elevada, a eficácia diminui ligeiramente mas continua superior a ventiladores.' },
        { question: 'O ClimateCoating ThermoProtect funciona em telhados de telha?', answer: 'Sim. O ClimateCoating é aplicado sobre telhas, lajes, betão, alvenaria e fachadas pintadas. Reflete a radiação infravermelha e baixa a temperatura da superfície em 10 a 20 graus em comparação com tintas convencionais.' },
        { question: 'Quanto tempo demora a aplicar o ClimateCoating na fachada?', answer: 'A aplicação numa moradia tipo demora entre 2 e 4 dias, dependendo da área e do estado da fachada. Como é aplicado a pincel ou rolo, não exige andaimes complexos nem obras estruturais.' },
        { question: 'Quanto consome um bioclimatizador?', answer: 'Entre 80 e 250 watts, dependendo do modelo. Para comparação, um ar condicionado split médio consome entre 1000 e 2500 watts. A poupança eléctrica é tipicamente entre 60 e 80%.' },
        { question: 'Posso combinar bioclimatizador com ar condicionado existente?', answer: 'Sim, é uma estratégia que recomendamos. O bioclimatizador é usado a maior parte do tempo, em modo contínuo e suave, e o AC é reservado para os dias mais extremos. O resultado é a manutenção do conforto com redução significativa na conta de eletricidade.' },
        { question: 'É preciso obras para instalar bioclimatizadores?', answer: 'Não. Existem modelos portáteis (basta ligar à corrente e ao depósito de água), modelos fixos para uma divisão e modelos canalizados para várias divisões. Os portáteis instalam-se em minutos.' },
        { question: 'O ClimateCoating é mais caro do que uma pintura normal?', answer: 'Por metro quadrado é mais caro do que tinta convencional, mas dura mais de 15 anos sem necessidade de repintura, é impermeável, autolimpante e gera poupanças significativas em aquecimento no inverno e arrefecimento no verão. O retorno de investimento médio é entre 4 e 7 anos.' },
        { question: 'Atendem em todas as regiões de Portugal?', answer: 'Sim. Estamos sediados no Algarve e fazemos instalações em todo o continente, Açores e Madeira. Algumas regiões com clima mais quente, como Alentejo e Algarve, são particularmente adequadas a este tipo de tecnologia.' },
      ]}
      relatedProducts={[
        { label: 'Bioclimatizadores', path: '/products/bioclimatizadores' },
        { label: 'ClimateCoating ThermoProtect', path: '/products/climatecoating' },
      ]}
      relatedSolutions={[
        { label: 'Arrefecimento natural', path: '/solutions/natural-cooling' },
        { label: 'Melhoramento térmico', path: '/isolamento-termico' },
        { label: 'Reduzir custos de energia', path: '/reduzir-custos-aquecimento' },
      ]}
      paginaIrma={{
        frase: 'Para empresas e edifícios, veja',
        to: '/solutions/natural-cooling',
        label: 'Arrefecimento Evaporativo para Armazéns, Lojas e Esplanadas',
      }}
      serviceName="Arrefecimento natural sem ar condicionado"
      serviceType="Bioclimatização e melhoramento térmico cerâmico"
    />
  );
}
