import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Texto do artigo.
 *
 * Como nos artigos anteriores, a formatacao vem toda de .artigo-corpo, em
 * src/index.css, e aqui so ha o texto e a marcacao que o organiza. O titulo e a
 * ficha do artigo vivem em src/content/blog/posts.js.
 *
 * A seccao das perguntas nao esta escrita aqui: e desenhada a partir de
 * post.faqs, o mesmo array de onde sai o FAQPage dos dados estruturados. O
 * Google exige que a resposta marcada esteja visivel na pagina, e escrever o
 * texto duas vezes seria garantir que um dia as duas versoes divergiam.
 *
 * Todos os dados tecnicos citados saem das paginas de produto do proprio site.
 * Nada aqui foi acrescentado de fora.
 */

/** Ligacao para a pagina de que o bloco fala. */
const VerMais = ({ to, children }) => (
  <p>
    <Link to={to} className="ver-mais">
      {children}
      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
    </Link>
  </p>
);

export default function AquecimentoEsplanadasInfravermelhosOuGas({ post }) {
  return (
    <>
      <p className="entrada">
        Há uma hora, em novembro, em que a esplanada se esvazia. Não é a chuva nem o
        horário: é o momento em que arrefece e as pessoas decidem que ficam mais
        confortáveis lá dentro. Trabalho com aquecimento exterior há muitos anos e esta é a
        conversa que tenho com quase todos os donos de restaurantes. Fica aqui o que lhes
        respondo.
      </p>

      <h2>Porque é que as mesas se esvaziam quando arrefece</h2>

      <p>
        Uma esplanada é, quase sempre, a parte mais rentável de uma casa: são lugares que
        não pagam obra, não pagam climatização do interior e, em muitos sítios, são os
        lugares que as pessoas preferem. Durante metade do ano funcionam sozinhos. Na outra
        metade, ficam lá, montados, à espera.
      </p>

      <p>
        O que se perde não é só a noite em que está frio. É a previsibilidade. Um cliente
        que se senta e tem frio não volta a escolher aquele lugar, e quem passa e vê a
        esplanada vazia não se senta. Em Portugal, muitos espaços fecham a esplanada entre
        novembro e março, ou mantêm-na aberta e vazia, que dá quase no mesmo em termos de
        serviço.
      </p>

      <h2>Ao ar livre, aquecer o ar não resulta</h2>

      <p>
        Este é o ponto que decide tudo o resto. Ao ar livre, o ar quente não fica. Sobe e
        dissipa-se em segundos, e não há potência que resolva isso, porque o problema não é
        a potência, é o meio. Qualquer sistema que trabalhe por aquecimento do ar está a
        aquecer alguma coisa que se vai embora.
      </p>

      <p>
        Os infravermelhos funcionam de outra maneira. Não aquecem o ar: aquecem
        diretamente as pessoas e as superfícies que apanham, tal como o sol de inverno
        aquece quem está à sua frente mesmo quando o ar está frio. A energia atravessa o
        ar sem o aquecer e só se transforma em calor quando encontra alguém ou alguma
        coisa.
      </p>

      <p>
        É daí que vem a vantagem mais prática: <strong>o vento pesa muito menos</strong>.
        Não há uma bolsa de ar quente para o vento levar. É por isso que as fichas dos
        ComfortSun dizem resistente ao vento, calor direto, não aquece o ar. Num terraço
        exposto, essa diferença é a diferença entre funcionar e não funcionar.
      </p>

      <h2>Elétrico ou gás, na prática</h2>

      <p>
        A pergunta chega-me quase sempre assim, e a resposta honesta é que a tecnologia
        conta menos do que a rotina de quem trabalha no espaço todos os dias. Vale a pena
        separar por aquilo que se sente mesmo.
      </p>

      <h3>Instalação</h3>

      <p>
        O gás não precisa de eletricidade no ponto onde está, o que resolve esplanadas sem
        tomadas. Em troca, precisa de um sítio para as botijas e de alguém que as mude. O
        elétrico é o contrário: não tem consumíveis, mas obriga a pensar na instalação
        elétrica do local. Os ComfortSun da linha profissional existem com ficha simples,
        interruptor ou cabo integrado, e os SRP eWave existem em versão monofásica ou
        trifásica, consoante o que houver no sítio.
      </p>

      <h3>Manutenção</h3>

      <p>
        Os aquecedores de infravermelhos elétricos não têm peças móveis nem manutenção
        regular. Não há queimador, não há chama, não há trocas de botija a meio de um
        serviço. É a parte em que a diferença se nota ao fim de uma época inteira, mais do
        que no dia da compra.
      </p>

      <h3>Uso no dia a dia</h3>

      <p>
        Os infravermelhos ligam e desligam na hora. O calor é emitido em segundos, o que
        interessa muito a uma esplanada de clientela rotativa: liga-se quando uma mesa é
        ocupada e desliga-se quando esvazia. Não há um período de aquecimento a perder nem
        a tentação de deixar tudo ligado por precaução.
      </p>

      <h3>Segurança e ambiente à mesa</h3>

      <p>
        Um sistema de combustão liberta os seus gases ali, por cima de quem está sentado, e
        faz o ruído da própria combustão. Os infravermelhos elétricos não emitem gases, não
        queimam oxigénio e não levantam poeiras. Os ComfortSun são certificados TÜV para
        uso exterior com exposição à chuva. Há ainda um pormenor que pouca gente considera
        antes de comprar: em vários municípios, os cogumelos a gás têm restrições de
        utilização, e isso convém confirmar antes e não depois.
      </p>

      <div className="destaque">
        <p>
          Uma nota de honestidade: não vou aqui comparar rendimentos em percentagem entre
          as duas tecnologias, porque esses números dependem muito de como e onde a medição
          é feita. Do lado dos produtos que represento posso dizer o que está nas fichas:
          os Solamagic convertem 92% da energia em calor e os ComfortSun Deluxe anunciam
          mais de 90% de eficiência térmica. O resto prefiro discutir no local, com o
          espaço à frente.
        </p>
      </div>

      <h2>Fixos ou portáteis</h2>

      <p>
        Esta escolha decide-se com o espaço, não com o catálogo.
      </p>

      <p>
        <strong>Portáteis.</strong> As torres de aquecimento ComfortSun de 2000 W são de
        uso móvel, sem instalação permanente, e têm classificação IP 65, ou seja são
        estanques ao pó. São a opção para esplanadas sem estrutura por cima, para terraços
        que mudam de configuração e para eventos ao ar livre, onde o aquecimento tem de ir
        para onde as mesas forem nesse dia. Existem em Nano Antracite e Titan, com lâmpada Low
        Glare incluída e controlo por Bluetooth, app ou telecomando.
      </p>

      <p>
        <strong>Fixos.</strong> Quando há uma parede, uma pérgola ou um teto, os modelos
        fixos ficam melhor e desaparecem do campo de visão. Os SRP eWave fixam-se em parede
        ou teto com inclinação regulável, têm um perfil de apenas 7,6 cm em alumínio
        anodizado negro e a caixa de ligação estanque já integrada no corpo. São
        pensados para esplanadas com cobertura, pérgolas, alpendres, varandas e marquises.
        Na gama ComfortSun, os modelos CS 2000BT e CS 2800BT, de 2000 W e 2800 W, são de
        parede, com classificação IP 25.
      </p>

      <p>
        Há também soluções intermédias, para quem não quer furar nada: suportes móveis
        telescópicos até 210 cm de altura, com base redonda reforçada em aço, e braçadeiras
        que apertam ao tubo de um chapéu de sol em secções até 40 mm.
      </p>

      <h2>Potência e consumo: a conta que dá para fazer de cabeça</h2>

      <p>
        Esta é mais simples do que parece, e não precisa de ninguém para a fazer. A
        potência vem escrita no aparelho, em watts. Mil watts são um quilowatt. O consumo é
        a potência multiplicada pelas horas de funcionamento, e dá quilowatts-hora, que é
        exatamente a unidade que aparece na fatura da eletricidade.
      </p>

      <div className="destaque">
        <p>
          <strong>Um exemplo.</strong> Uma torre de 2000 W é uma torre de 2 kW. Se estiver
          ligada quatro horas numa noite, são 2 kW × 4 h = <strong>8 kWh</strong>. Para
          saber quanto isso custa, multiplique os 8 kWh pelo preço do kWh do seu contrato
          de eletricidade. Esse preço muda de contrato para contrato e de tarifário para
          tarifário, por isso é a única parte da conta que tem de ir buscar à sua fatura.
        </p>
      </div>

      <p>
        Duas observações que mudam o resultado real. A primeira é que estes aparelhos
        raramente ficam ligados a noite inteira: como aquecem em segundos, o uso natural é
        ligar quando a mesa está ocupada. A segunda é que a conta se faz por aparelho, e
        uma esplanada precisa de tantos quantos forem as zonas a servir. Na gama
        ComfortSun, as torres de 2000 W e os modelos CS 2000BT e CS 2800BT cobrem até 14 m²
        cada um, o que dá a base para contar quantos são precisos. Os SRP eWave vão de 1500
        W a 4500 W, para espaços com outra escala.
      </p>

      <h2>Onde colocar, e o que olhar na proteção</h2>

      <p>
        A regra geral é que o calor dos infravermelhos é direcional: aquece o que está à
        frente do aparelho. Colocá-lo demasiado alto dispersa, demasiado baixo concentra
        num ponto só. É por isso que os SRP eWave têm inclinação regulável e que os
        suportes telescópicos permitem variar a altura até 210 cm, para afinar no sítio.
      </p>

      <p>
        A distância certa a cada mesa não é um número único, muda com o modelo e com a
        potência, e não vou inventar aqui um valor que as fichas dos produtos não dão.
        Essa parte define-se no local, e é das razões pelas quais prefiro ver o espaço
        antes de recomendar seja o que for.
      </p>

      <p>
        Na proteção contra água e pó, o que interessa é o índice IP, e aqui convém ler os
        dois dígitos em separado, porque medem coisas diferentes. O primeiro é a proteção
        contra o contacto e contra o pó: 2 protege contra os dedos, 5 é protegido contra o
        pó e 6 é estanque ao pó. O segundo é a água: 4 significa proteção contra salpicos
        de água de todos os lados e 5 significa proteção contra jatos de água vindos de
        qualquer direção.
      </p>

      <p>
        Nos aparelhos de que falei, os índices são estes:
      </p>

      <ul>
        <li>
          <strong>IP 65</strong>, nas torres ComfortSun: estanque ao pó, com proteção
          contra jatos de água de qualquer direção.
        </li>
        <li>
          <strong>IP55</strong>, nos SRP eWave: protegido contra o pó, com proteção contra
          jatos de água de qualquer direção. Certificados para interior e exterior, com
          caixa de ligação estanque integrada.
        </li>
        <li>
          <strong>IP 25</strong>, nos ComfortSun Deluxe de parede: proteção contra o
          contacto com os dedos, com proteção contra jatos de água de qualquer direção.
        </li>
        <li>
          <strong>IP24</strong>, nos Solamagic, confirmado pelo TÜV: protegido contra
          salpicos de água de todos os lados, o que cobre a chuva.
        </li>
      </ul>

      <p>
        Dito de outra maneira: o IP 65, o IP55 e o IP 25{' '}
        <strong>têm todos a mesma proteção contra a água</strong>, e o que muda entre eles
        é a proteção contra o pó e contra o contacto, que é o que o primeiro dígito mede. O
        Solamagic difere só no segundo dígito, 4 em vez de 5, ou seja salpicos de todos os
        lados em vez de jatos. É um erro comum ler o IP como se fosse um único número de
        resistência à água e concluir daí que um aparelho aguanta mais chuva do que outro.
      </p>

      <p>
        Os Solamagic são à prova de chuva e os ComfortSun têm certificação TÜV para uso
        exterior com exposição à chuva. O índice IP do modelo concreto confirma-se sempre
        na ficha do produto, que é onde está dito ao certo contra o que ele está protegido.
      </p>

      <h2>Perguntas a fazer antes de comprar</h2>

      <p>
        Se me ligar amanhã, são estas as perguntas que lhe vou fazer. Vale a pena chegar
        com as respostas já pensadas, porque poupam uma visita.
      </p>

      {post?.faqs?.map((faq) => (
        <React.Fragment key={faq.question}>
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
        </React.Fragment>
      ))}

      <h2>O passo seguinte é ver o espaço</h2>

      <p>
        Não há uma resposta de catálogo para uma esplanada. Muda com a orientação, com o
        vento que lá bate, com a cobertura que existe ou não existe, com a ligação elétrica
        disponível e com a forma como as mesas são usadas ao longo da noite. É por isso que
        trabalho sempre com orçamento personalizado, e não com um valor por metro quadrado
        que depois não se confirma.
      </p>

      <p>
        Diga-me como é o seu espaço e dou-lhe uma opinião honesta sobre o que faz sentido,
        mesmo que a conclusão seja que vale a pena esperar.{' '}
        <Link to="/contact">Peça um orçamento personalizado para a sua esplanada</Link> e
        falamos.
      </p>

      <h2>Leia também</h2>

      <div className="exemplos">
        <section className="exemplo">
          <h3>Torres portáteis para esplanadas e eventos</h3>
          <p>
            Uso móvel, sem instalação permanente, com IP 65, estanques ao pó.
          </p>
          <VerMais to="/products/comfortsun/polivalente">
            Ver as torres de aquecimento ComfortSun
          </VerMais>
        </section>

        <section className="exemplo">
          <h3>Aquecedores fixos para esplanadas cobertas</h3>
          <p>
            Onda média, sem luz visível, para pérgolas, alpendres e varandas.
          </p>
          <VerMais to="/products/srp-ewave">Ver os aquecedores SRP eWave</VerMais>
        </section>

        <section className="exemplo">
          <h3>Infravermelhos de onda curta</h3>
          <p>
            Calor imediato e à prova de chuva, com opção de baixa luminosidade.
          </p>
          <VerMais to="/products/solamagic">
            Ver os aquecedores Solamagic para esplanadas
          </VerMais>
        </section>

        <section className="exemplo">
          <h3>A gama completa ComfortSun</h3>
          <p>
            As quatro linhas, da polivalente à profissional, e onde cada uma se aplica.
          </p>
          <VerMais to="/products/comfortsun">
            Ver os aquecedores ComfortSun para esplanada
          </VerMais>
        </section>
      </div>
    </>
  );
}
