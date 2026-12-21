import React from 'react';
import { Link } from 'react-router-dom';
import ProblemPage from '@/components/ProblemPage';

/**
 * Pagina de melhoramento termico.
 *
 * O enquadramento e o da pintura: quem ja vai pintar a casa ou a fachada pode
 * escolher uma pintura que lhe acrescente conforto termico. Nao se poe o
 * ClimateCoating contra o capoto, porque as duas solucoes melhoram o
 * comportamento termico por caminhos diferentes: o ClimateCoating e um
 * revestimento ceramico aplicado como tinta, que melhora o conforto termico, e
 * o capoto acrescenta a parede uma camada de material isolante, que lhe da
 * resistencia termica.
 *
 * As seccoes vao por quando o ClimateCoating compensa, o que cada uma das duas
 * solucoes traz e como decidir, e nao pela estrutura de problema e solucao das
 * outras paginas: aqui a duvida do leitor nao e o que tem, e qual das duas o
 * serve. Cada solucao tem a sua seccao, pela mesma ordem em que a abertura as
 * apresenta, para nenhuma ser descrita como o que falta a outra.
 *
 * A pagina diz com todas as letras o que o capoto e: um produto de isolamento
 * termico, que se mede pelo valor lambda e conta para a certificacao
 * energetica. O ClimateCoating nao e isso, e a pagina nao o descreve como
 * isolamento em lado nenhum.
 *
 * Tudo o que a pagina afirma sobre o produto esta nas fichas tecnicas
 * publicadas em /fichas-tecnicas (ThermoProtect, ThermoVital, ThermoActive).
 * Cada afirmacao e atribuida ao produto em cuja ficha consta, e nao a marca
 * toda: a regulacao da humidade esta nas fichas do ThermoVital e do
 * ThermoProtect, mas as pontes termicas e o conforto das divisoes so estao na
 * do ThermoVital, que e o produto de interior.
 * Sem percentagens de poupanca, sem prazos de obra e sem comparacoes de
 * desempenho com o capoto: nada disso esta nas fichas.
 */
export default function IsolamentoTermicoPage() {
  return (
    <ProblemPage
      slug="isolamento-termico"
      pageTitle="Melhoramento Térmico Sem Obras: ClimateCoating Para Paredes e Fachadas"
      metaTitle="Melhoramento Térmico Sem Obras Para Casa | Evoluimos Comércio"
      metaDescription="ClimateCoating: revestimento que melhora o conforto térmico e se aplica como tinta. Veja o que o cápoto e o ClimateCoating fazem e quando escolher cada um."
      heroImage="/ClimateCoating/baldestinta.webp"
      heroImageAlt="Aplicação de ClimateCoating como tinta de melhoramento térmico"
      introParagraph="O ClimateCoating e o cápoto melhoram o comportamento térmico de uma casa de maneiras diferentes. O ClimateCoating é um revestimento cerâmico aplicado como tinta, que melhora o conforto térmico. O cápoto acrescenta à parede uma camada de material isolante."
      searchKeywords={[
        'cápoto ou ClimateCoating',
        'conforto térmico',
        'como melhorar o conforto da casa',
        'melhoramento térmico sem obras',
        'ClimateCoating',
        'tinta de melhoramento térmico',
      ]}
      fraseChave="Se vai pintar a casa, pode pintar com um revestimento que melhora o conforto térmico. O ClimateCoating aplica-se como tinta, melhora o conforto térmico e dispensa as obras de um cápoto; o cápoto acrescenta uma camada isolante à parede. São soluções diferentes."
      secoes={[
        {
          title: 'Quando o ClimateCoating compensa',
          text: 'Se a casa ou a fachada tem de ser pintada de qualquer forma, é a altura de escolher uma pintura com mais-valia. Pintar também é uma obra, mas não é a obra de um cápoto.',
          bullets: [
            'Vai pintar o interior ou a fachada e quer que a pintura melhore o conforto térmico.',
            'Quer melhorar o conforto sem as obras de um cápoto.',
            'Não quer alterar a espessura nem o aspeto da fachada.',
            'O edifício tem restrições (condomínio, zona histórica, edifício classificado); confirme sempre as regras aplicáveis antes de avançar.',
          ],
        },
        {
          title: 'O que o ClimateCoating traz',
          text: 'Conforme as fichas técnicas, os revestimentos ClimateCoating assentam numa tecnologia de membrana refletora. Aplicam-se a rolo, trincha ou pulverizador, no interior ou na fachada, e dispensam as obras de um cápoto.',
          bullets: [
            'Nos interiores, o ThermoVital regula a humidade do ambiente, reduz os efeitos negativos das pontes térmicas e aumenta o conforto térmico das divisões.',
            'Na fachada, o ThermoProtect mantém a parede seca, regula a humidade, reflete a radiação solar e previne algas, musgo e fungos.',
            'Nas coberturas, o ThermoActive reflete a radiação solar e reduz o aquecimento do telhado.',
          ],
        },
        {
          title: 'O que o cápoto traz',
          text: 'O cápoto, ou sistema ETICS, acrescenta à parede uma camada espessa de material isolante, e é essa camada que aumenta a resistência térmica. É um produto de isolamento térmico: trava a passagem do calor através da parede, e é medido pela quantidade de calor que deixa passar (valor lambda). É com esse valor que conta para a certificação energética do edifício. O ClimateCoating não funciona por travar a passagem do calor; conforme as fichas técnicas, é uma membrana refletora, que reflete a radiação solar. Por isso não é considerado um produto de isolamento térmico, essa medida não se aplica e não conta para essa certificação. Se o seu objetivo é aumentar a resistência térmica da parede ou obter essa certificação, o cápoto é o caminho.',
        },
        {
          title: 'Cápoto ou ClimateCoating: como decidir',
          text: 'Quatro perguntas ajudam a decidir.',
          bullets: [
            'Vou pintar a casa de qualquer forma?',
            'Preciso de certificação energética?',
            'Há restrições do condomínio, do município ou da zona?',
            'Procuro resistência térmica ou melhoria do conforto?',
          ],
        },
        {
          title: 'O que convém saber',
          text: (
            <>
              O ClimateCoating não corrige humidade ascendente, a que sobe do solo pela parede, que se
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
        { question: 'Quando devo escolher o ClimateCoating?', answer: 'Quando já vai pintar e quer que a pintura melhore o conforto térmico, quando quer evitar as obras de um cápoto, ou quando a fachada tem restrições. Em apartamento ou edifício com regras próprias, confirme com o condomínio ou com a entidade que tutela o edifício antes de avançar.' },
        { question: 'O ClimateCoating pode ser usado em vez de um cápoto?', answer: 'Depende do objetivo. O cápoto acrescenta uma camada isolante à parede e conta para a certificação energética; o ClimateCoating não é considerado um produto de isolamento térmico, por isso não conta. Se o objetivo é melhorar o conforto térmico com uma pintura, sem as obras de um cápoto, o ClimateCoating é a solução a avaliar.' },
        { question: 'É possível aplicar só em algumas paredes?', answer: 'Sim. Recomendamos priorizar as paredes mais frias, orientadas a norte, as paredes mais quentes no verão, orientadas a oeste, e os tetos sob cobertura. A aplicação faseada é prática comum em apartamentos e moradias.' },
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
