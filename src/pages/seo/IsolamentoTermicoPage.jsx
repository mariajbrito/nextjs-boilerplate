import React from 'react';
import { Link } from 'react-router-dom';
import ProblemPage from '@/components/ProblemPage';

/**
 * Pagina de melhoramento termico sem obras.
 *
 * O corpo da pagina nao vende o ClimateCoating contra o capoto, porque as duas
 * solucoes nao disputam o mesmo caso: o capoto acrescenta a parede a camada de
 * material isolante que lhe da resistencia termica, e o ClimateCoating nao faz
 * esse trabalho nem o substitui. Quem pode fazer obras e procura resistencia
 * termica deve fazer capoto, e e isso que a pagina diz a abrir.
 *
 * O que a pagina tem para oferecer e a situacao em que a obra nao e possivel.
 * Dai os titulos serem "quando faz sentido" cada uma das solucoes, e nao a
 * estrutura de problema e solucao das outras paginas: aqui a duvida do leitor
 * nao e o que tem, e qual das duas o serve.
 *
 * Tudo o que a pagina afirma sobre o produto esta nas fichas tecnicas
 * publicadas em /fichas-tecnicas (ThermoProtect, ThermoVital, ThermoActive).
 * Sem percentagens de poupanca, sem prazos de obra e sem comparacoes de
 * desempenho com o capoto: nada disso esta nas fichas.
 */
export default function IsolamentoTermicoPage() {
  return (
    <ProblemPage
      slug="isolamento-termico"
      pageTitle="Melhoramento Térmico Sem Obras: ClimateCoating Para Paredes e Fachadas"
      metaTitle="Melhoramento Térmico Sem Obras Para Casa | Evoluimos Comércio"
      metaDescription="Melhoramento térmico aplicado como tinta. ClimateCoating reduz perdas de calor no inverno, calor no verão e humidade do ar. Sem ETICS, sem cápotos, sem obras."
      heroImage="/ClimateCoating/baldestinta.webp"
      heroImageAlt="Aplicação de ClimateCoating como tinta de melhoramento térmico"
      introParagraph="Há duas formas diferentes de melhorar o comportamento térmico de uma casa, e não servem para o mesmo. O isolamento térmico tradicional, cápoto ou ETICS, acrescenta à parede uma camada de material isolante. O ClimateCoating é um revestimento cerâmico aplicado como tinta, que melhora o conforto térmico sem obras."
      searchKeywords={[
        'cápoto ou ClimateCoating',
        'conforto térmico',
        'como melhorar o conforto da casa',
        'melhoramento térmico sem obras',
        'ClimateCoating',
        'tinta de melhoramento térmico',
      ]}
      fraseChave="Se pode fazer obras e procura resistência térmica, o cápoto é a solução indicada. O ClimateCoating é para quem não pode ou não quer fazer obras, e melhora o conforto térmico."
      secoes={[
        {
          title: 'Quando faz sentido o cápoto',
          text: 'O cápoto, ou sistema ETICS, acrescenta à parede uma camada espessa de material isolante. É essa camada que aumenta a resistência térmica da parede, e é por isso que o cápoto é a solução indicada quando a obra é possível e o objetivo é esse. O ClimateCoating não faz esse trabalho, e não lhe vamos dizer o contrário.',
          bullets: [
            'A fachada é acessível e pode ser intervencionada.',
            'Há autorização para alterar a espessura e o aspeto exterior do edifício.',
            'Há condições para avançar com uma obra de fachada, com o estaleiro que isso implica.',
            'O que procura é aumentar a resistência térmica da parede.',
          ],
        },
        {
          title: 'Quando faz sentido o ClimateCoating',
          text: 'Nem sempre a obra é possível. Num apartamento, a fachada é do condomínio e a decisão não é de um proprietário sozinho. Num edifício classificado ou num centro histórico, alterar a fachada pode não ser autorizado. Em casa arrendada, a obra não é de quem lá vive. Para estas situações o ClimateCoating é outra solução, não uma versão mais simples do cápoto: um revestimento cerâmico aplicado a rolo, trincha ou pulverizador, no interior ou na fachada, como uma pintura. Segundo as fichas técnicas, os revestimentos ClimateCoating assentam numa tecnologia de membrana refletora, regulam a humidade do ambiente, reduzem os efeitos negativos das pontes térmicas e aumentam o conforto térmico das divisões. Na fachada, o ThermoProtect mantém a parede seca, reflete a radiação solar e previne algas, musgo e fungos. Nas coberturas, o ThermoActive reflete a radiação solar e reduz o aquecimento do telhado.',
          bullets: [
            'Apartamento em condomínio, onde a fachada não é só sua.',
            'Edifício classificado, ou em zona com regras para a fachada.',
            'Casa arrendada, onde a obra não lhe pertence.',
            'Obra inviável, ou perturbadora de mais para o uso que a casa tem.',
          ],
        },
        {
          title: 'Cápoto ou ClimateCoating: como decidir',
          text: 'Quatro perguntas ajudam a decidir. Se puder intervir na fachada, não tiver restrições e o que procurar for resistência térmica, o caminho é o cápoto. Se não puder intervir, ou se a obra não for compatível com a vida da casa, o ClimateCoating é a solução a avaliar.',
          bullets: [
            'Posso intervir na fachada do edifício?',
            'Há restrições do condomínio, do município ou da zona?',
            'O que procuro é resistência térmica, ou melhoria do conforto?',
            'Quanto tempo posso ter a casa em obras?',
          ],
        },
        {
          title: 'O que o ClimateCoating não faz',
          text: (
            <>
              Não substitui um cápoto. Não acrescenta à parede a camada de material isolante que lhe dá
              resistência térmica, e não é uma alternativa equivalente: é outra solução, para outra
              situação. Também não corrige humidade ascendente, a que sobe do solo pela parede, que se
              trata de outra maneira e antes de qualquer pintura; para esse caso veja a página sobre{' '}
              <Link to="/humidade-nas-paredes" className="text-orange-600 font-bold hover:underline">
                humidade nas paredes
              </Link>
              . E não dispensa a autorização do condomínio nem da entidade que tutela o edifício, quando
              ela é necessária.
            </>
          ),
        },
      ]}
      process={[
        { title: 'Avaliação do caso', text: 'Com as fotos, a planta e as medidas que nos enviar, percebemos de que parede se trata, que exposição tem e se há humidade a tratar primeiro. Quando o caso o justifica, vemos a fachada no local.' },
        { title: 'Preparação da superfície', text: 'Limpeza, tratamento de fissuras e primário onde for necessário. A superfície tem de estar sã antes de receber o revestimento.' },
        { title: 'Aplicação do revestimento', text: 'Aplicação a rolo, trincha ou pulverizador, por demãos, como uma pintura. Sem demolições e sem esvaziar a casa.' },
        { title: 'Acabamento e acompanhamento', text: 'Demão final, verificação do resultado e apoio técnico depois da aplicação.' },
      ]}
      faqs={[
        { question: 'O ClimateCoating substitui um cápoto?', answer: 'Não. Um cápoto acrescenta uma camada espessa de material isolante, e é isso que lhe dá resistência térmica; o ClimateCoating não tem essa camada. É um revestimento de melhoramento térmico, aplicado como tinta, que contribui para o conforto térmico e para a melhoria do ambiente interior. São coisas diferentes e resolvem problemas diferentes.' },
        { question: 'É possível aplicar só em algumas paredes?', answer: 'Sim. Recomendamos priorizar as paredes mais frias, orientadas a norte, as paredes mais quentes no verão, orientadas a oeste, e os tetos sob cobertura. A aplicação faseada é prática comum em apartamentos e moradias.' },
        { question: 'Posso aplicar o ClimateCoating se não posso fazer obras?', answer: 'Sim, é precisamente para essas situações. Aplica-se como uma tinta, a rolo, trincha ou pulverizador, sem demolições e sem obras de fachada. Ainda assim, em apartamento ou em edifício com regras próprias, confirme com o condomínio ou com a entidade que tutela o edifício antes de avançar.' },
        { question: 'Como sei qual a solução mais adequada à minha casa?', answer: 'Pela avaliação inicial gratuita, normalmente à distância; visita ao local quando o caso o justifica. Com as fotos, a planta e as medidas dizemos-lhe se o caso pede cápoto, se o ClimateCoating faz sentido, ou se há humidade a tratar primeiro. Se a resposta for o cápoto, é isso que lhe dizemos. Veja «Como funciona o primeiro passo», aqui em baixo.' },
      ]}
      relatedProducts={[
        { label: 'ClimateCoating', path: '/products/climatecoating' },
        { label: 'Drymat Anti-Humidade', path: '/products/drymat' },
      ]}
      relatedSolutions={[
        { label: 'Reduzir custos de aquecimento', path: '/reduzir-custos-aquecimento' },
        { label: 'Humidade nas paredes', path: '/humidade-nas-paredes' },
        { label: 'Casa quente no verão', path: '/casa-quente-no-verao' },
      ]}
      serviceName="Melhoramento térmico ClimateCoating"
      serviceType="Melhoramento térmico cerâmico aplicado como tinta"
    />
  );
}
