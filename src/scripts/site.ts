/* Todo o JavaScript do site. Sem ele, o conteúdo e os links continuam funcionando. */
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void }
}
const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

// Menu no celular
const nav = $<HTMLElement>('#menu')!;
const abre = $<HTMLButtonElement>('.abre-menu')!;
const menu = (aberto: boolean) => {
  nav.classList.toggle('aberto', aberto);
  abre.setAttribute('aria-expanded', String(aberto));
  abre.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  document.body.style.overflow = aberto ? 'hidden' : '';
};
abre.addEventListener('click', () => menu(!nav.classList.contains('aberto')));
nav.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) menu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('aberto')) { menu(false); abre.focus(); }
});
matchMedia('(min-width: 62.01rem)').addEventListener('change', () => menu(false));

// Ocasiões: abas com setas do teclado
const abas = $$<HTMLButtonElement>('[role=tab]');
const escolher = (aba: HTMLButtonElement, foco = false) => {
  abas.forEach((a) => {
    const ativa = a === aba;
    a.setAttribute('aria-selected', String(ativa));
    a.tabIndex = ativa ? 0 : -1;
    document.getElementById(a.getAttribute('aria-controls')!)!.hidden = !ativa;
  });
  if (foco) aba.focus();
  const lista = aba.parentElement!;
  if (lista.scrollWidth > lista.clientWidth) lista.scrollTo({ left: aba.offsetLeft - 20 });
};
abas.forEach((aba, i) => {
  aba.addEventListener('click', () => escolher(aba));
  aba.addEventListener('keydown', (e) => {
    const passo = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    const alvo = passo ? abas[(i + passo + abas.length) % abas.length]
      : e.key === 'Home' ? abas[0] : e.key === 'End' ? abas[abas.length - 1] : undefined;
    if (alvo) { e.preventDefault(); escolher(alvo, true); }
  });
});

// Galeria ampliada
const janela = $<HTMLDialogElement>('.ampliar');
if (janela) {
  const itens = $$<HTMLButtonElement>('.galeria button');
  const img = $<HTMLImageElement>('img', janela)!;
  const legenda = $<HTMLElement>('p', janela)!;
  let atual = 0;
  const mostrar = (i: number) => {
    atual = (i + itens.length) % itens.length;
    const { grande, legenda: texto } = itens[atual]!.dataset;
    img.src = grande!; img.alt = texto!; legenda.textContent = texto!;
  };
  itens.forEach((b, i) => b.addEventListener('click', () => { mostrar(i); janela.showModal(); }));
  janela.addEventListener('click', (e) => {
    const acao = (e.target as Element).closest<HTMLElement>('[data-acao]')?.dataset.acao;
    if (acao === 'anterior') mostrar(atual - 1);
    else if (acao === 'proxima') mostrar(atual + 1);
    else if (acao === 'fechar' || e.target === janela) janela.close();
  });
  janela.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
  });
  janela.addEventListener('close', () => itens[atual]!.focus());
}

// Eventos de clique. Só saem do navegador se o GA4 estiver configurado e aceito.
document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-evento]');
  if (el && window.gtag) window.gtag('event', el.dataset.evento, { origem: el.dataset.origem });
});

const aviso = $<HTMLElement>('.cookies');
if (aviso) {
  const chave = 'afetta-cookies';
  const ler = () => { try { return localStorage.getItem(chave); } catch { return null; } };
  const ligar = () => {
    const id = aviso.dataset.ga!;
    window.dataLayer = window.dataLayer ?? [];
    // O gtag exige o objeto `arguments`, não um array.
    window.gtag = function () { window.dataLayer!.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
    const s = document.createElement('script');
    s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.append(s);
  };
  const escolha = ler();
  if (escolha === 'sim') ligar();
  else if (!escolha) aviso.hidden = false;
  aviso.addEventListener('click', (e) => {
    const r = (e.target as HTMLElement).dataset.cookies;
    if (!r) return;
    try { localStorage.setItem(chave, r); } catch { /* sem armazenamento, vale só nesta visita */ }
    aviso.hidden = true;
    if (r === 'sim') ligar();
  });
}
export {};
