/** Dados gerais. É o primeiro arquivo a editar quando algo da marca mudar. */
export const WHATSAPP = '5551981597951';

export const site = {
  marca: 'Afetta',
  nome: 'Afetta — Cestas com Afeto',
  titulo: 'Afetta | Cestas Personalizadas e Tábuas de Frios em Porto Alegre',
  descricao:
    'Surpreenda com cestas artesanais, presentes personalizados e tábuas de frios da Afetta. Atendimento sob encomenda em Porto Alegre. Conheça nossas opções.',
  telefone: '(51) 98159-7951',
  instagram: 'https://www.instagram.com/cestascomafetopoa/',
  instagramUsuario: '@cestascomafetopoa',
  google: 'https://www.google.com/maps?cid=6329115482744914877',
  /** Site da ORLANDO, usado no crédito. A variável ORLANDO_WEBSITE_URL tem prioridade. */
  orlando: 'https://orlandomarketingbranding.com.br/',
  regiao: 'Ipanema, Zona Sul de Porto Alegre/RS',
  entrega: 'Porto Alegre e Região Metropolitana',

  /** Conferido na ficha do Google em 28/12/2026. Atualize os três juntos. */
  avaliacao: { nota: '5,0', total: 20, conferidoEm: '28/12/2026' },

  /**
   * PENDENTE: a proprietária precisa autorizar a divulgação da rua.
   * Com `true`, o endereço aparece no rodapé e nos dados estruturados. Preencha rua e CEP só depois disso.
   */
  mostrarEndereco: false,
  endereco: { rua: '', bairro: 'Ipanema', cep: '' },

  /**
   * PENDENTE: os valores "a partir de" estão nos posts de 25 e 26/11/2026.
   * Com `true`, aparecem no catálogo no lugar de "Consultar opções e valores".
   */
  mostrarPrecos: false,
};

/** Monta o link do WhatsApp com a mensagem já escrita. */
export const wa = (mensagem: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

export const mensagens = {
  geral: 'Olá! Conheci a Afetta pelo site e gostaria de conversar sobre uma encomenda personalizada.',
  hero: 'Olá! Conheci a Afetta pelo site e gostaria de ajuda para escolher um presente.',
  processo: 'Olá! Conheci a Afetta pelo site e quero preparar um presente. Posso contar para quem é e qual é a ocasião?',
  doZero: 'Olá! Conheci a Afetta pelo site e gostaria de montar uma cesta do zero. Posso contar a minha ideia?',
  depoimentos: 'Olá! Vi as avaliações no site da Afetta e também quero presentear alguém.',
  empresas: 'Olá! Conheci a Afetta pelo site e gostaria de consultar presentes corporativos para a minha empresa.',
  final: 'Olá! Conheci a Afetta pelo site e quero encomendar um presente.',
  duvida: 'Olá! Conheci a Afetta pelo site e fiquei com uma dúvida.',
};

export const menu = [
  { texto: 'Início', href: '/#inicio' },
  { texto: 'Nossos presentes', href: '/#presentes' },
  { texto: 'Sobre', href: '/#sobre' },
  { texto: 'Depoimentos', href: '/#depoimentos' },
  { texto: 'Como encomendar', href: '/#como-encomendar' },
];
