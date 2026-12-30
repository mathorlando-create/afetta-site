/**
 * Avaliações reais, copiadas da ficha da Afetta no Google em 28/12/2026.
 * O texto é o original, sem correções.
 *
 * Preencha `autor` só com autorização da pessoa: este repositório é público.
 * O nome aparece no site quando `nomeAutorizado` for true.
 */
export interface Depoimento {
  texto: string;
  autor: string;
  nomeAutorizado: boolean;
  fonte: 'Google';
  data: string;
}

export const depoimentos: Depoimento[] = [
  {
    texto:
      'As cestas são lindas, o atendimento é impecável! Mas tudo ficou ainda mais especial quando soube que é tudo feito a mão, pela Liange e os produtos são de extrema qualidade e os que ela não faz são de produtores locais todos Hand Made o que torna a experiência ainda mais interessante tanto para quem presenteia quanto para quem recebe! Super recomendo!',
    autor: '', nomeAutorizado: false, fonte: 'Google', data: 'outubro de 2026',
  },
  {
    texto: 'Foi uma experiência incrível! Atenção e carinho em cada detalhe, ofertando várias opções personalizadas de acordo com a necessidade. Ótima opção para presentear e surpreender!',
    autor: '', nomeAutorizado: false, fonte: 'Google', data: 'outubro de 2026',
  },
  {
    texto: 'A cesta é linda! Atendimento maravilhoso. Solicitei alguns itens e fui prontamente atendida. Os itens são de qualidade e os detalhes são impecáveis. Excelente!!!',
    autor: '', nomeAutorizado: false, fonte: 'Google', data: 'julho de 2026',
  },
  {
    texto: 'Simplesmente fantástico o atendimento e o carinho em cada detalhe na entrega das cestas, sou cliente a meses e super indico.',
    autor: '', nomeAutorizado: false, fonte: 'Google', data: 'outubro de 2026',
  },
  {
    texto: 'As cestas são maravilhosas!! Percebe-se o cuidado e o carinho em cada detalhe. E os produtos são fresquinhos e artesanais. Super indico!!!',
    autor: '', nomeAutorizado: false, fonte: 'Google', data: 'outubro de 2026',
  },
];
