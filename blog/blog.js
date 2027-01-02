// Índice: marca el apartado que se está leyendo
const links = [...document.querySelectorAll('.toc a')];
if (links.length) {
  const heads = links.map(a => document.querySelector(a.getAttribute('href')));
  const mark = () => { let k = -1; heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 140) k = i; }); links.forEach((a, i) => a.classList.toggle('on', i === k)); };
  addEventListener('scroll', mark, { passive: true }); mark();
}
// Carrusel: las flechas mueven una tarjeta y desaparecen si caben todas
const car = document.querySelector('.carousel');
if (car) {
  const box = document.querySelector('.arrows'), [prev, next] = box.children;
  const move = d => car.scrollBy({ left: d * (car.firstElementChild.offsetWidth + 20), behavior: 'smooth' });
  prev.onclick = () => move(-1); next.onclick = () => move(1);
  const upd = () => { const max = car.scrollWidth - car.clientWidth; box.hidden = max < 2; prev.disabled = car.scrollLeft < 2; next.disabled = car.scrollLeft > max - 2; };
  car.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
}
// Botón para subir arriba: aparece al bajar una pantalla
const up = document.createElement('button');
up.type = 'button'; up.className = 'up-btn'; up.setAttribute('aria-label', 'Subir arriba'); up.title = 'Subir arriba';
up.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
up.onclick = () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
document.body.append(up);
const showUp = () => up.classList.toggle('show', scrollY > innerHeight * .8);
addEventListener('scroll', showUp, { passive: true }); showUp();

// Imprimir solo la lista
const imp = document.querySelector('.imprimir');
if (imp) {
  imp.hidden = false;
  imp.onclick = () => { document.body.classList.add('solo-lista'); print(); };
  addEventListener('afterprint', () => document.body.classList.remove('solo-lista'));
}
// Calculadora de la cena con invitados
const calc = document.querySelector('.calc');
if (calc) {
  calc.hidden = false;
  const campo = calc.querySelector('input');
  const num = i => Math.min(50, Math.max(0, Math.floor(+i.value) || 0));
  const es = n => n.toLocaleString('es-ES', { maximumFractionDigits: 2 });
  const pinta = () => {
    const p = num(campo);
    calc.querySelectorAll('dd').forEach(d => { const g = d.dataset.g * p; d.textContent = d.dataset.l ? es(d.dataset.l * p) + ' l' : g >= 1000 ? es(g / 1000) + ' kg' : es(g) + ' g'; });
  };
  const [menos, mas] = calc.querySelectorAll('.paso button');
  const todo = () => { pinta(); menos.disabled = num(campo) <= 1; mas.disabled = num(campo) >= 50; };
  for (const x of [menos, mas]) x.onclick = () => { campo.value = Math.min(50, Math.max(1, num(campo) + +x.dataset.d)); todo(); };
  campo.addEventListener('change', () => { campo.value = Math.max(1, num(campo)); todo(); });
  calc.addEventListener('input', todo); todo();
}
// Índice plegable en móvil y tableta
const toc = document.querySelector('.toc');
if (toc) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'toc-btn'; b.setAttribute('aria-expanded', 'false');
  b.innerHTML = '<i aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg></i><span>En este artículo</span><small>' + toc.querySelectorAll('li').length + ' apartados</small><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  const abre = v => { toc.classList.toggle('abierto', v); b.setAttribute('aria-expanded', v); };
  b.onclick = () => abre(!toc.classList.contains('abierto'));
  // Al elegir un apartado: se pliega primero y luego se va a él, para no quedarse corto
  toc.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || !toc.classList.contains('abierto') || getComputedStyle(b).display === 'none') return;
    e.preventDefault(); abre(false); history.pushState(null, '', a.hash);
    const h = document.querySelector(a.hash); h.tabIndex = -1; h.scrollIntoView(); h.focus({ preventScroll: true });
  });
  toc.classList.add('js'); toc.prepend(b);
}
