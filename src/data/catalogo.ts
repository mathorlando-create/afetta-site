/**
 * Catálogo. Nomes, descrições, itens e valores vêm dos posts oficiais:
 * cestas: instagram.com/p/DgKzT5ylXdy (25/11/2026)
 * tábuas: instagram.com/p/DgOBaEJFYVz (26/11/2026)
 */
export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  alt: string;
  itens?: string[];
  extra?: string;
  aPartirDe: string;
}

export const cestas: Produto[] = [
  {
    id: 'firenze',
    nome: 'Firenze',
    descricao: 'Uma seleção para surpreender com delícias artesanais.',
    itens: ['suco ou chá', 'mini bolo e pão caseiro', 'croissant', 'biscoitos', 'frutas', 'queijos e salame', 'cookies', 'patê e geleia'],
    extra: 'Personalize com espumante, vinho, macarons ou outras delícias.',
    alt: 'Cesta de madeira com suco de uva, morangos, uvas, queijo em formato de coração, salame, biscoitos decorados e pão caseiro',
    aPartirDe: 'R$ 250,00',
  },
  {
    id: 'veneza',
    nome: 'Veneza',
    descricao: 'Uma combinação delicada para presentear com charme.',
    itens: ['difusor de aromas', 'merengues', 'biscoitos', 'flores', 'vela aromática', 'grãos'],
    extra: 'Os merengues podem dar lugar a uma bomboniere com chocolates.',
    alt: 'Cesta com orquídea, difusor de aromas, vela aromática, merengues e potes com tampa de cortiça',
    aPartirDe: 'R$ 200,00',
  },
  {
    id: 'siena',
    nome: 'Siena',
    descricao: 'Cheia de sabores para tornar o dia de alguém mais especial.',
    itens: ['suco ou chá', 'mini bolo e pão caseiro', 'wafers', 'biscoitos', 'frutas', 'queijos e salame', 'cookies', 'bomboniere de chocolates'],
    extra: 'Aceita mini espumante e macarons.',
    alt: 'Caixa com espumante, morangos, uvas, salame, queijo, mini bolo, cookies, macarons e bomboniere de vidro',
    aPartirDe: 'R$ 150,00',
  },
  {
    id: 'lucca',
    nome: 'Lucca',
    descricao: 'Uma combinação delicada para surpreender alguém especial.',
    itens: ['fruta fresca', 'mel ou geleia', 'wafers', 'biscoitos', 'mini espumante', 'bomboniere de chocolates'],
    alt: 'Caixa de madeira com mini espumante, uvas verdes, flores amarelas e bomboniere de vidro',
    aPartirDe: 'R$ 75,00',
  },
];

export const tabuas: Produto[] = [
  {
    id: 'roma',
    nome: 'Roma',
    descricao: 'Para compartilhar algo especial e surpreender nos detalhes.',
    alt: 'Tábua com rosa de salame, uvas, nozes-pecã, queijos e espetinhos de tomate com azeitona',
    aPartirDe: 'R$ 79,90',
  },
  {
    id: 'verona',
    nome: 'Verona',
    descricao: 'Para encontros, boas conversas e momentos ao redor da mesa.',
    alt: 'Tábua com salame, uvas, morango, damascos, castanhas, chips de batata-doce roxa e canapés com azeitona',
    aPartirDe: 'R$ 149,90',
  },
  {
    id: 'bologna',
    nome: 'Bologna',
    descricao: 'Para reunir pessoas queridas e aproveitar bons sabores.',
    alt: 'Tábua com queijos, physalis, morangos, espetinhos de tomate com azeitona e laranja desidratada',
    aPartirDe: 'R$ 199,90',
  },
  {
    id: 'portofino',
    nome: 'Portofino',
    descricao: 'Para deixar comemorações e celebrações mais especiais.',
    alt: 'Tábua com morangos, azeitonas, damascos, nozes-pecã, queijos, presunto cru e potes com tampa de cortiça',
    aPartirDe: 'R$ 299,90',
  },
  {
    id: 'capri',
    nome: 'Capri',
    descricao: 'Para ocasiões marcantes com quem faz a vida ter mais sabor.',
    alt: 'Tábua com figos, queijos, torradas, alecrim, flores comestíveis, salame e molho cremoso',
    aPartirDe: 'R$ 349,90',
  },
];

/**
 * Estilos de cesta citados nas fontes oficiais, ainda sem foto real identificada.
 * Aparecem como lista de texto. Confirme com a proprietária se todos seguem ativos.
 */
export const estilos = [
  { nome: 'Café da manhã', texto: 'Uma maneira especial de começar o dia de alguém que você ama.', pedido: 'as cestas de café da manhã' },
  { nome: 'Clássicas', texto: 'Combinações acolhedoras para celebrar diferentes ocasiões.', pedido: 'as cestas clássicas' },
  { nome: 'Gourmet', texto: 'Sabores selecionados para transformar um presente em uma experiência.', pedido: 'as cestas gourmet' },
  { nome: 'Românticas', texto: 'Detalhes para celebrar histórias, encontros e o amor.', pedido: 'as cestas românticas' },
  { nome: 'Fitness', texto: 'Para presentear quem valoriza equilíbrio e bem-estar.', pedido: 'as cestas fitness' },
  { nome: 'Piquenique', texto: 'Uma experiência para compartilhar ao ar livre.', pedido: 'as cestas para piquenique' },
];

export const ocasioes = [
  { id: 'aniversario', nome: 'Aniversários', foto: 'aniversario', texto: 'Flores, balão e um café da manhã esperando logo cedo. O dia já começa com alguém se sentindo lembrado.', pedido: 'um presente de aniversário', alt: 'Cesta de aniversário com balão, flores laranja, croissant, frutas e mini bolo' },
  { id: 'datas', nome: 'Datas comemorativas', foto: 'orquideas', texto: 'Dia dos Pais, dos Avós, dos Professores, Natal. A cesta acompanha a data e, principalmente, a pessoa.', pedido: 'um presente para uma data comemorativa', alt: 'Dois presentes com orquídeas, embalados em celofane com laços cor-de-rosa e dourado' },
  { id: 'romantico', nome: 'Celebrações românticas', foto: 'espumante-flores', texto: 'Espumante, uvas, chocolates e flores. Tudo o que a noite pede para vocês dois não se preocuparem com mais nada.', pedido: 'um presente romântico', alt: 'Caixa de madeira com espumante, uvas, flores amarelas e bomboniere de vidro' },
  { id: 'agradecimento', nome: 'Agradecimentos', foto: 'caixa-cha', texto: 'Tem “obrigado” que não cabe em uma mensagem. Uma caixa com o que a pessoa gosta diz melhor.', pedido: 'um presente de agradecimento', alt: 'Caixa com chá, queijos, uvas, morangos, biscoitos e uma etiqueta em formato de coração' },
  { id: 'conquista', nome: 'Conquistas', foto: 'tabua-artesanal', texto: 'Formatura, trabalho novo, casa nova. Uma tábua no centro da mesa e a comemoração está pronta.', pedido: 'uma tábua ou cesta para celebrar uma conquista', alt: 'Tábua de madeira com frutas vermelhas, uvas, queijos, embutidos e molhos' },
  { id: 'surpresa', nome: 'Surpresas', foto: 'kit-laco', texto: 'Sem data marcada, só porque você lembrou de alguém. Costumam ser os presentes mais bem guardados na memória.', pedido: 'um presente surpresa', alt: 'Caixa com suco, frios, frutas e doces, ao lado da tampa com laço verde-claro' },
  { id: 'familia', nome: 'Momentos em família', foto: 'orquidea-temperos', texto: 'Massa, azeite, uma flor para a mesa e um bom motivo para demorar no almoço com quem é de casa.', pedido: 'um presente para um momento em família', alt: 'Cesta com massa colorida, azeite, potes com tampa de bambu e uma orquídea laranja' },
];
