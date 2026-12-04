// Animações ao rolar a página: cada bloco aparece quando entra na tela.
// Só funciona se o <head> ligou a classe "anima" (não liga para quem pediu "reduzir movimento").
// Os blocos que somem antes de aparecer estão listados em global.css (seção "Animações").

const raiz = document.documentElement;

if (raiz.classList.contains('anima')) {
  (window as unknown as { __animaOk: boolean }).__animaOk = true;

  // Mesma lista do CSS: blocos que entram subindo
  const REVELAR = [
    '.secao-topo',
    '.destaque',
    '.servico',
    '.sobre > div:first-child',
    '.principios > div',
    '.passos li',
    '.unidade',
    '.online',
    '.faq > div:first-child',
    '.faq-item',
    '.contato > *',
    '.noticias',
  ].join(', ');

  const alvos = [...document.querySelectorAll<HTMLElement>(REVELAR)];

  // Itens lado a lado entram um depois do outro (efeito cascata)
  for (const el of alvos) {
    const irmaos = [...(el.parentElement?.children ?? [])].filter((x) => x.matches(REVELAR));
    const i = irmaos.indexOf(el);
    if (i > 0) el.style.setProperty('--atraso', `${Math.min(i, 6) * 90}ms`);
  }

  const contar = (el: HTMLElement) => {
    const ate = Number(el.dataset.ate);
    if (!ate) return;
    const inicio = performance.now();
    const duracao = 1400;
    const passo = (agora: number) => {
      const t = Math.min((agora - inicio) / duracao, 1);
      el.textContent = String(Math.round(ate * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(passo);
    };
    el.textContent = '0';
    requestAnimationFrame(passo);
  };

  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.classList.add('visivel');
        if (el.classList.contains('contar')) contar(el);
        observador.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );

  // Além dos blocos: a linha dos passos (se desenha) e os números que contam
  [...alvos, ...document.querySelectorAll<HTMLElement>('.passos, .contar')].forEach((el) => observador.observe(el));
}
