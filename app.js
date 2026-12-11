// Número oficial do WhatsApp Business da Gaia Via Gastronomia (+55 11 96419-6729)
const WHATSAPP = '5511964196729';
const waURL = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

// Preloader
window.addEventListener('load', () => setTimeout(() => document.getElementById('preloader').classList.add('done'), 850));
document.getElementById('year').textContent = new Date().getFullYear();

// WhatsApp links
document.querySelectorAll('.wa-link').forEach(a => {
  a.href = waURL('Olá, Gaia! Vim pelo novo site e gostaria de consultar disponibilidade e orçamento para o meu evento. 🌿');
  a.target = '_blank'; a.rel = 'noopener';
});

// Nav, progress, to-top
const nav = document.getElementById('nav'), prog = document.getElementById('progress'), toTop = document.getElementById('toTop');
const onScroll = () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle('scrolled', y > 40);
  document.body.classList.toggle('has-scrolled', y > 40);
  prog.style.width = (y / h * 100) + '%';
  toTop.classList.toggle('show', y > 900);
  parallax();
};
addEventListener('scroll', onScroll, { passive: true });
toTop.onclick = () => scrollTo({ top: 0 });

// Mobile menu
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.onclick = () => { burger.classList.toggle('open'); menu.classList.toggle('open'); };
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('open'); menu.classList.remove('open'); }));

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
const observeReveal = (root = document) => root.querySelectorAll('.reveal:not(.in)').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.08 + 's'; io.observe(el);
});
observeReveal();

// Counters
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
  const step = t => {
    const p = Math.min((t - t0) / 1800, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
    el.textContent = v.toLocaleString('pt-BR') + suf;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step); cio.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

// Cursor glow + magnetic buttons + tilt (desktop only)
if (matchMedia('(hover:hover)').matches) {
  const glow = document.getElementById('cursorGlow');
  addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
  document.querySelectorAll('.magnetic').forEach(b => {
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    b.addEventListener('mouseleave', () => b.style.transform = '');
  });
  document.querySelectorAll('.tilt').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    c.addEventListener('mouseleave', () => c.style.transform = '');
  });
}

// Parallax quote section
const px = document.querySelector('.parallax-imgs'), pxSec = document.querySelector('.parallax');
function parallax() {
  const r = pxSec.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
  [...px.children].forEach((img, i) => img.style.transform = `translateY(${p * (i % 2 ? -60 : 60)}px)`);
}

// Menu tabs
document.querySelectorAll('.tab').forEach(t => t.onclick = () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x === t));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === t.dataset.tab));
});

// Gallery
const G = [
  ['mesa-imperial', 'casamento', 'Mesa imperial com arranjo tropical'],
  ['casamento-luzes', 'casamento', 'Buffet sob folhagens e luzes'],
  ['brie-amendoas', 'gastronomia', 'Brie com amêndoas e morangos'],
  ['buffet-verde', 'casamento', 'Mesa botânica de frios'],
  ['bolo-60', 'aniversario', 'Bolo florido · 60 anos'],
  ['pormade', 'corporativo', 'Pormade · Show Room Móvel'],
  ['figos', 'gastronomia', 'Bruschetta de figo'],
  ['mesa-posta', 'casamento', 'Mesa posta para jantar'],
  ['fondue', 'aniversario', 'Fondue com espetos de morango'],
  ['folhado-damasco', 'gastronomia', 'Folhado com damascos'],
  ['equipe-salao', 'corporativo', 'Equipe Gaia em ação'],
  ['buffet-rustico', 'casamento', 'Buffet rústico com tijolinhos'],
  ['sobremesas-flores', 'aniversario', 'Sobremesas em taça'],
  ['frutas-tropicais', 'gastronomia', 'Mesa tropical'],
  ['jorge-bischoff', 'corporativo', 'Evento Jorge Bischoff'],
  ['flores-doces', 'casamento', 'Doces entre flores'],
  ['canapes', 'corporativo', 'Canapés finos'],
  ['charcutaria', 'gastronomia', 'Charcutaria & uvas'],
  ['doces-canapes', 'aniversario', 'Doces em suporte dourado'],
  ['cristais', 'casamento', 'Detalhes em cristal'],
  ['salmao', 'gastronomia', 'Salmão com gergelim'],
  ['corporativo-sonora', 'corporativo', 'Evento corporativo Sonora'],
  ['espetos-frutas', 'aniversario', 'Espetos de frutas'],
  ['buffet-jardim', 'casamento', 'Buffet no jardim'],
  ['ilha-quente', 'gastronomia', 'Ilha quente rústica'],
  ['sucos', 'corporativo', 'Suqueiras de sucos naturais'],
  ['tabua-queijos', 'gastronomia', 'Tábua de queijos'],
  ['convidados', 'casamento', 'Convidados se servindo'],
  ['nachos-guacamole', 'gastronomia', 'Shots de guacamole'],
  ['talheres', 'casamento', 'Detalhes da montagem'],
  ['mesa-queijos', 'gastronomia', 'Mesa de queijos'],
  ['ceviche-rosbife', 'gastronomia', 'Ceviche & rosbife'],
  ['antepastos-mesa', 'gastronomia', 'Antepastos & pães rústicos'],
];
const mas = document.getElementById('masonry');
mas.innerHTML = G.map(([f, c, cap], i) =>
  `<div class="m-item reveal" data-cat="${c}" data-cap="${cap}" data-i="${i}"><img loading="lazy" src="assets/img/${f}.jpg" alt="${cap}"></div>`).join('');
observeReveal(mas);
document.querySelectorAll('.filter').forEach(b => b.onclick = () => {
  document.querySelectorAll('.filter').forEach(x => x.classList.toggle('active', x === b));
  mas.querySelectorAll('.m-item').forEach(m => {
    const show = b.dataset.filter === 'all' || m.dataset.cat === b.dataset.filter;
    m.classList.toggle('hide', !show);
    if (show) { m.classList.add('in'); }
  });
});

// Lightbox
const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
let cur = 0;
const visible = () => [...mas.querySelectorAll('.m-item:not(.hide)')];
const show = i => {
  const v = visible(); cur = (i + v.length) % v.length;
  const el = v[cur]; lbImg.src = el.querySelector('img').src; lbCap.textContent = el.dataset.cap;
};
mas.addEventListener('click', e => {
  const it = e.target.closest('.m-item'); if (!it) return;
  show(visible().indexOf(it)); lb.classList.add('open');
});
document.getElementById('lbClose').onclick = () => lb.classList.remove('open');
document.getElementById('lbPrev').onclick = () => show(cur - 1);
document.getElementById('lbNext').onclick = () => show(cur + 1);
lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') lb.classList.remove('open');
  if (e.key === 'ArrowRight') show(cur + 1);
  if (e.key === 'ArrowLeft') show(cur - 1);
});

// Testimonials slider
const track = document.getElementById('tTrack'), dots = document.getElementById('tDots'), n = track.children.length;
let ti = 0, timer;
dots.innerHTML = Array.from({ length: n }, (_, i) => `<i data-i="${i}"></i>`).join('');
const go = i => {
  ti = (i + n) % n; track.style.transform = `translateX(-${ti * 100}%)`;
  [...dots.children].forEach((d, j) => d.classList.toggle('on', j === ti));
  clearInterval(timer); timer = setInterval(() => go(ti + 1), 6000);
};
dots.onclick = e => e.target.dataset.i && go(+e.target.dataset.i);
document.getElementById('tPrev').onclick = () => go(ti - 1);
document.getElementById('tNext').onclick = () => go(ti + 1);
go(0);

// Event simulator
let evType = 'Casamento';
const chips = document.querySelectorAll('#evChips .chip'), guests = document.getElementById('guests'),
  style = document.getElementById('style'), gOut = document.getElementById('guestsOut');
const setEv = v => { evType = v; chips.forEach(c => c.classList.toggle('active', c.dataset.v === v)); calc(); };
chips.forEach(c => c.onclick = () => setEv(c.dataset.v));
document.querySelectorAll('[data-event]').forEach(a => a.addEventListener('click', () => setEv(a.dataset.event)));

const RATES = { coquetel: [14, 4], frios: [10, 3], completo: [8, 4], coffee: [7, 2] };
const animateNum = (el, to) => {
  const from = +el.dataset.v || 0, t0 = performance.now(); el.dataset.v = to;
  const st = t => { const p = Math.min((t - t0) / 600, 1); el.textContent = Math.round(from + (to - from) * p).toLocaleString('pt-BR'); if (p < 1) requestAnimationFrame(st); };
  requestAnimationFrame(st);
};
function calc() {
  const g = +guests.value, [s, d] = RATES[style.value];
  const doces = document.querySelector('.checks input[value="Mesa de doces"]').checked;
  const waiters = document.querySelector('.checks input[value="Garçons"]').checked;
  gOut.textContent = g;
  animateNum(document.getElementById('cSalg'), g * s);
  animateNum(document.getElementById('cDoce'), g * (doces ? d + 1 : d));
  animateNum(document.getElementById('cBeb'), Math.ceil(g * 0.6));
  animateNum(document.getElementById('cEquipe'), Math.max(2, Math.ceil(g / (waiters ? 20 : 35))));
}
[guests, style].forEach(el => el.addEventListener('input', calc));
document.querySelectorAll('.checks input').forEach(el => el.addEventListener('change', calc));
calc();

document.getElementById('quoteForm').addEventListener('submit', e => {
  e.preventDefault();
  const extras = [...document.querySelectorAll('.checks input:checked')].map(i => i.value).join(', ') || 'nenhum';
  const date = document.getElementById('date').value;
  const msg = `Olá, Gaia! 🌿 Vim pelo site e quero um orçamento:\n\n` +
    `👤 Nome: ${document.getElementById('name').value}\n` +
    `🎉 Evento: ${evType}\n` +
    `👥 Convidados: ${guests.value}\n` +
    `🍽️ Serviço: ${style.options[style.selectedIndex].text}\n` +
    `✨ Adicionais: ${extras}\n` +
    `📅 Data: ${date ? date.split('-').reverse().join('/') : 'a definir'}\n` +
    `📍 Local: ${document.getElementById('city').value || 'a definir'}`;
  window.open(waURL(msg), '_blank');
});

// Interactive Instagram Story Highlights Viewer
const STORIES = [
  { title: 'Casamentos', ev: 'Casamento', slides: [
    ['assets/img/casamento-luzes.jpg', 'Mesas cenográficas sob folhagens naturais e luzes quentes'],
    ['assets/img/mesa-imperial.jpg', 'Arranjos tropicais, cristais e queijos nobres em abundância'],
    ['assets/img/mesa-posta.jpg', 'Jantares e coquetéis sincronizados com a sua assessoria'],
  ]},
  { title: 'Aniversários', ev: 'Aniversário', slides: [
    ['assets/img/bolo-60.jpg', 'De celebrações intimistas aos grandes marcos da vida'],
    ['assets/img/fondue.jpg', 'Estação de fondue de chocolate com espetos de frutas frescas'],
    ['assets/img/sobremesas-flores.jpg', 'Sobremesas autorais em taças e suportes dourados'],
  ]},
  { title: 'Corporativo', ev: 'Corporativo', slides: [
    ['assets/img/equipe-salao.jpg', 'Equipe uniformizada e apresentação à altura da sua marca'],
    ['assets/img/pormade.jpg', 'Inaugurações, showrooms e lançamentos (Pormade, Jorge Bischoff, Sonora)'],
    ['assets/img/sucos.jpg', 'Suqueiras de cristal, coffee break executivo e finger food'],
  ]},
  { title: 'Degustação', ev: 'Degustação', slides: [
    ['assets/img/brie-amendoas.jpg', 'Brie folhado com amêndoas tostadas, mel e frutas vermelhas'],
    ['assets/img/figos.jpg', 'Bruschettas de figo fresco com queijo cremoso'],
    ['assets/img/canapes.jpg', 'Agende sua degustação e escolha cada sabor com tranquilidade'],
  ]},
];
const sm = document.getElementById('storyModal'), smImg = document.getElementById('smImg'),
  smTitle = document.getElementById('smTitle'), smCap = document.getElementById('smCap'),
  smBars = document.getElementById('smBars'), smCta = document.getElementById('smCta');
let sGroup = 0, sIdx = 0, sTimer;
function renderStory() {
  const g = STORIES[sGroup];
  smTitle.textContent = g.title;
  const [src, cap] = g.slides[sIdx];
  smImg.src = src; smCap.textContent = cap;
  smBars.innerHTML = g.slides.map((_, i) => `<i class="${i < sIdx ? 'done' : i === sIdx ? 'run' : ''}"></i>`).join('');
  clearTimeout(sTimer);
  sTimer = setTimeout(() => nextStory(1), 4500);
}
function nextStory(dir) {
  const g = STORIES[sGroup];
  if (sIdx + dir >= 0 && sIdx + dir < g.slides.length) { sIdx += dir; renderStory(); }
  else if (sGroup + dir >= 0 && sGroup + dir < STORIES.length) { sGroup += dir; sIdx = dir > 0 ? 0 : STORIES[sGroup].slides.length - 1; renderStory(); }
  else closeStory();
}
function closeStory() { sm.classList.remove('open'); clearTimeout(sTimer); }
document.querySelectorAll('.story-pill').forEach(btn => btn.onclick = () => {
  sGroup = +btn.dataset.story; sIdx = 0; sm.classList.add('open'); renderStory();
});
document.getElementById('smClose').onclick = closeStory;
document.getElementById('smPrev').onclick = () => nextStory(-1);
document.getElementById('smNext').onclick = () => nextStory(1);
smCta.onclick = () => { setEv(STORIES[sGroup].ev); closeStory(); };
sm.addEventListener('click', e => { if (e.target === sm) closeStory(); });

addEventListener('keydown', e => {
  if (!sm.classList.contains('open')) return;
  if (e.key === 'Escape') closeStory();
  if (e.key === 'ArrowRight') nextStory(1);
  if (e.key === 'ArrowLeft') nextStory(-1);
});
