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
