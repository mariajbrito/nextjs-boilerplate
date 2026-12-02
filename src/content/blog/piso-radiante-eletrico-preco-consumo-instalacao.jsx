import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Texto do artigo, publicado na integra tal como foi escrito pelo autor.
 *
 * Como em o-cliente-e-rei-ou-sera-que-nao.jsx, duas coisas foram acrescentadas
 * por cima do texto, nunca dentro dele:
 *
 *  - os titulos h2, que partem o texto corrido em seccoes. Sao feitos das
 *    perguntas do proprio autor, as mesmas que ele diz ouvir sempre, para que
 *    a voz do artigo nao mude so porque alguem precisou de o tornar mais facil
 *    de ler e de indexar.
 *  - o bloco do fim, com a pagina do produto e o video de onde este texto veio.
 *    Quem chega aqui pela pesquisa segue para um dos dois num clique.
 *
 * A formatacao vem toda de .artigo-corpo, em src/index.css. Aqui so ha o texto
 * e a marcacao que o organiza. O titulo vive em src/content/blog/posts.js.
 */

/** Ligacao para a pagina de que o exemplo fala. */
const VerMais = ({ to, children }) => (
  <p>
    <Link to={to} className="ver-mais">
      {children}
      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
    </Link>
  </p>
);

export default function PisoRadianteEletricoPrecoConsumoInstalacao() {
  return (
    <>
      <p className="entrada">
        Dos produtos com que trabalho, o piso radiante elétrico é um dos mais conhecidos no
        mercado. As perguntas que ouço são quase sempre as mesmas: quanto custa, quanto
        consome e como se instala. Respondo a cada uma delas, tal como as explico no vídeo.
      </p>

      <h2>Quanto custa o piso radiante elétrico?</h2>

      <p>
        Para saber o preço concreto é sempre preciso fazer um orçamento personalizado, e para
        isso preciso da planta da casa. Não é possível dar um valor generalizado por metro
        quadrado: leva a erros de entendimento.
      </p>

      <p>
        A razão é simples. Em cada compartimento tem de haver um termostato, e o próprio
        termostato custa, por vezes, mais do que o piso radiante. Por isso o preço varia muito
        com o tamanho dos compartimentos.
      </p>

      <h2>O que faz o preço mudar</h2>

      <p>
        Além do tamanho dos compartimentos, conta se a casa é nova ou usada, a segurança que é
        necessária e se o piso é para uma casa de banho ou para uma sala. Também depende do
        tipo de sistema: o piso radiante em metal amorfo da AHT, que aquece mais depressa, tem
        uma garantia de 15 anos e é um bocadinho mais caro.
      </p>

      <h2>Quanto consome um piso radiante elétrico?</h2>

      <p>
        Imaginemos uma casa com isolamento razoável e um quarto de 14 m², onde instalamos
        cerca de 900 watts de potência elétrica. Para manter esse quarto constantemente a 20
        graus, o consumo ronda os 300 watts, ou seja, 0,3 quilowatts por hora de
        funcionamento. Para saber o custo, basta fazer as contas com o preço da eletricidade
        por quilowatt. Num quarto pode usar-se uma temperatura um pouco mais baixa, porque é
        onde dormimos; os 20 graus são mais adequados para uma sala.
      </p>

      <p>
        O piso radiante demora mais tempo a aquecer, porque é um sistema com inércia. Mas o
        aquecimento correto de uma casa deve ser contínuo: liga-se quando começa o inverno e
        desliga-se quando termina o frio. Por isso, a preocupação não deve ser o tempo que a
        casa demora a aquecer, mas o consumo para a manter quente, e aí o piso radiante é um
        sistema económico.
      </p>

      <h2>Como se instala: casa nova e remodelação</h2>

      <p>
        Numa casa nova, o mais habitual é o cabo radiante, um cabo aquecedor um pouco mais
        grosso, que se coloca na betonilha. Por estar debaixo da betonilha, acumula o calor em
        toda aquela massa e vai mantendo a temperatura, o que reduz um pouco o consumo.
      </p>

      <p>
        Numa remodelação, numa casa já habitada, também é possível. Há duas opções. Quando há
        espaço, mantém-se o chão que lá está, coloca-se o piso radiante e põe-se por cima
        outro acabamento final, por exemplo um flutuante, desde que seja adequado para piso
        radiante. Quando não há espaço, é preciso remover o chão, nivelar a superfície,
        colocar o piso radiante e depois o acabamento final.
      </p>

      <p>
        É um sistema descentralizado: pode instalar-se só numa sala ou numa casa de banho,
        embora o ideal seja a casa inteira, para ter conforto em toda a parte.
      </p>

      <h2>Cabo radiante ou metal amorfo (AHT)?</h2>

      <p>
        O cabo radiante é o mais habitual numa casa nova, mas trabalho com várias marcas e
        destaco uma, a AHT, que tem piso radiante em metal amorfo, extremamente fino. Consegue
        colocar-se mesmo quando há muito pouco espaço e fica junto ao acabamento final, quase
        à superfície. Por isso aquece relativamente depressa: ao fim de cerca de meia hora a
        casa está quente.
      </p>

      <p>
        Depois de estar quente, funciona como os outros, e o consumo é mais ou menos o mesmo.
        A vantagem está nas situações em que normalmente não está ninguém em casa e, de
        repente, alguém decide usá-la.
      </p>

      <h2>O que mais convém saber</h2>

      <p>
        O piso radiante elétrico aquece a baixas temperaturas (em geral não passa dos 25 a 27
        graus, consoante o caso) e produz um calor homogéneo, natural e radiante, que não
        levanta poeiras nem queima o ar. Funciona por calor de infravermelhos, que aquece
        diretamente as pessoas e os objetos, o que dá um conforto extraordinário, como o do
        Sol. Como é um sistema elétrico, não tem manutenção, e é relativamente económico de
        instalar, até comparado com o piso radiante a água.
      </p>

      <p>
        A única coisa a ter em consideração é que o sistema esteja precavido contra o
        eletrosmog, o que acontece nos sistemas com que trabalho. O calor radiante é saudável
        e é bom para quem sofre de alergias ou tem alguns problemas respiratórios. O produto
        tem 10 anos de garantia ou mais.
      </p>

      <p>
        Para saber o que faz sentido na sua casa, envie-me a planta: os orçamentos são
        gratuitos.
      </p>

      <h2>Veja também</h2>

      <div className="exemplos">
        <section className="exemplo">
          <h3>Piso radiante elétrico</h3>
          <p>
            Sistema instalado debaixo do chão e controlado por termostato, sem manutenção.
          </p>
          <VerMais to="/products/piso-radiante">Ver o piso radiante elétrico</VerMais>
        </section>

        <section className="exemplo">
          <h3>O vídeo: como funciona o piso radiante elétrico</h3>
          <p>
            Explico o funcionamento, o consumo e o preço.
          </p>
          <VerMais to="/videos/piso-radiante-eletrico-como-funciona-consumo-preco">
            Ver o vídeo
          </VerMais>
        </section>
      </div>
    </>
  );
}
