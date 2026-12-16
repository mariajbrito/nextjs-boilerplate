import React from 'react';
import { useContactos } from '@/config/contactos';

/**
 * Bloco «Como funciona o primeiro passo», partilhado pelas paginas que acabam
 * num pedido de contacto.
 *
 * Porque e um componente e nao texto copiado em cada pagina: os quatro passos
 * descrevem o mesmo processo em todo o lado, e a linha dos anexos depende do
 * que o formulario aceita. Mudar uma frase num sitio so e o que mantem estas
 * paginas a dizer a mesma coisa.
 *
 * Sobre a ultima linha: o formulario de /contact envia JSON para a API do
 * Web3Forms e nao tem campo de ficheiro nenhum, por isso nao aceita anexos.
 * A linha encaminha as fotos e os videos para o WhatsApp ou para o email, com
 * o texto da propria pagina ja pre-preenchido pelo useContactos(). Se um dia
 * o formulario passar a aceitar ficheiros, a linha sai daqui e desaparece das
 * paginas todas de uma vez.
 *
 * Os passos nao sao titulos: a primeira frase de cada um e so negrito, para o
 * desenho dos h2 e h3 de cada pagina ficar como estava.
 */
const TEXTO = {
  pt: {
    titulo: 'Como funciona o primeiro passo',
    passos: [
      {
        frase: 'Conte-nos o problema.',
        texto: 'Por WhatsApp, e-mail ou formulário.',
      },
      {
        frase: 'Envie o que tiver.',
        texto: 'Fotos, vídeos, a planta ou as medidas do local (dimensões, área). Dizemos-lhe o que mais precisamos, porque cada caso é diferente.',
      },
      {
        frase: 'Avaliação inicial gratuita.',
        texto: 'Com esse material avaliamos o problema e, sempre que possível, indicamos a solução e o orçamento.',
      },
      {
        frase: 'Visita ao local, se se justificar.',
        texto: 'Nos casos em que faz sentido, deslocamo-nos ao local, em qualquer ponto do país, e combinamos consigo antes.',
      },
    ],
    anexosAntes: 'As fotos e os vídeos enviam-se por ',
    anexosEntre: ' ou ',
    anexosEmail: 'e-mail',
  },
  en: {
    titulo: 'How the first step works',
    passos: [
      {
        frase: 'Tell us about the problem.',
        texto: 'By WhatsApp, e-mail or form.',
      },
      {
        frase: 'Send whatever you have.',
        texto: 'Photos, videos, the floor plan or the measurements of the space (dimensions, area). We tell you what else we need, because every case is different.',
      },
      {
        frase: 'Free initial assessment.',
        texto: 'With that material we assess the problem and, whenever possible, we indicate the solution and the quote.',
      },
      {
        frase: 'Site visit, if it is warranted.',
        texto: 'Where it makes sense, we travel to the site, anywhere in the country, and we arrange it with you beforehand.',
      },
    ],
    anexosAntes: 'Photos and videos are sent by ',
    anexosEntre: ' or ',
    anexosEmail: 'e-mail',
  },
};

export default function PrimeiroPasso({
  lang = 'pt',
  /* Cada pagina passa a classe do seu proprio h2, para o bloco entrar com o
     peso e o espacamento dos titulos que ja la estao. */
  tituloClassName = 'text-2xl font-bold text-gray-900 mb-4',
}) {
  const contactos = useContactos();
  const t = TEXTO[lang] || TEXTO.pt;

  return (
    <section>
      <h2 className={tituloClassName}>{t.titulo}</h2>
      <ol className="space-y-3">
        {t.passos.map((p, i) => (
          <li key={p.frase} className="flex gap-4 p-4 bg-white border border-gray-200 rounded-xl">
            <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
              {i + 1}
            </div>
            <div>
              <p className="font-bold text-gray-900 mb-1">{p.frase}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-sm text-gray-600 mt-4">
        {t.anexosAntes}
        <a
          href={contactos.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange-600 font-bold hover:underline"
        >
          WhatsApp
        </a>
        {t.anexosEntre}
        <a href={contactos.email} className="text-orange-600 font-bold hover:underline">
          {t.anexosEmail}
        </a>
        .
      </p>
    </section>
  );
}
