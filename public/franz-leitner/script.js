// Menu on phones, the map, and the scroll effects of all three pages.
// The pages work without this file: nothing is hidden until it has run.
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const kopf = document.querySelector('.kopf');

  // Menu button (shown below 900px, see style.css)
  const knopf = document.querySelector('.menue');
  const nav = document.getElementById('nav');
  if (knopf && nav) {
    const setze = auf => {
      nav.classList.toggle('auf', auf);
      knopf.setAttribute('aria-expanded', auf);
    };
    knopf.addEventListener('click', () => setze(knopf.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setze(false); });
    const offen = () => knopf.getAttribute('aria-expanded') === 'true';
    addEventListener('keydown', e => { if (e.key === 'Escape' && offen()) { setze(false); knopf.focus(); } });
    addEventListener('click', e => { if (offen() && !e.target.closest('.kopf')) setze(false); });
  }

  // Narrow windows: the house stands below the buttons of the stage
  const richte = () => {
    const knoepfe = document.querySelector('.knoepfe');
    const bild = document.querySelector('.haus img');
    if (!knoepfe || !bild) return;
    const unten = knoepfe.getBoundingClientRect().bottom - knoepfe.closest('.blatt').getBoundingClientRect().top;
    innerWidth < 900 ? bild.style.setProperty('--oben', `${Math.round(unten + 24)}px`) : bild.style.removeProperty('--oben');
  };
  richte();
  document.fonts?.ready.then(richte);

  // Map: the button replaces the still picture by the live Google map. Nothing is loaded from Google before that click.
  const karte = document.querySelector('[data-karte]');
  karte?.addEventListener('click', () => {
    const rahmen = document.createElement('iframe');
    rahmen.src = karte.dataset.karte;
    rahmen.title = 'Google-Karte: Franz Leitner GmbH, Oberhauserstraße 9, 4470 Enns';
    rahmen.loading = 'lazy';
    rahmen.referrerPolicy = 'no-referrer';
    rahmen.allowFullscreen = true;
    document.querySelector('.karte .bild').replaceChildren(rahmen);
    document.querySelector('.karte .hinweis')?.remove();
    karte.remove();
    rahmen.focus();
  });

  if (!('IntersectionObserver' in window)) return;

  // Elements with data-ein appear when they come into view
  if (!ruhig) {
    root.classList.add('bewegt');
    const schau = new IntersectionObserver(liste => {
      for (const e of liste) if (e.isIntersecting) { e.target.classList.add('da'); schau.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('[data-ein]').forEach(el => schau.observe(el));
  }

  // Menu entry of the section that is in the middle of the window
  const eintraege = new Map();
  nav?.querySelectorAll('a[href^="#"]').forEach(a => {
    const ziel = document.getElementById(a.hash.slice(1));
    if (ziel) eintraege.set(ziel, a);
  });
  if (eintraege.size) {
    const mitte = new IntersectionObserver(liste => {
      for (const e of liste) eintraege.get(e.target).classList.toggle('hier', e.isIntersecting);
    }, { rootMargin: '-45% 0px -45% 0px' });
    eintraege.forEach((a, ziel) => mitte.observe(ziel));
  }

  // Call bar on phones: visible while neither the stage nor contact/footer is on screen
  const ruf = document.querySelector('.ruf');
  if (ruf) {
    const sichtbar = new Set();
    const wache = new IntersectionObserver(liste => {
      for (const e of liste) e.isIntersecting ? sichtbar.add(e.target) : sichtbar.delete(e.target);
      ruf.classList.toggle('zeig', sichtbar.size === 0);
    });
    document.querySelectorAll('.buehne,.kontakt,.fuss').forEach(el => wache.observe(el));
  }

  // Tied to the scroll position: shadow below the header, and the house.
  // On the start page the house stands clearly beside or below the headline,
  // then sinks by up to 22 % of the window height and fades until it is only a trace behind the text.
  const haus = document.querySelector('.haus img');
  const start = document.querySelector('.buehne') ? 0.85 : 0.09;
  let wartet = false;
  const zeichne = () => {
    wartet = false;
    const y = scrollY;
    kopf?.classList.toggle('unterwegs', y > 8);
    if (!haus) return;
    const t = Math.min(1, y / (innerHeight * 0.6));
    haus.style.setProperty('--blass', (start + (0.09 - start) * t).toFixed(3));
    if (!ruhig) haus.style.setProperty('--zug', `${Math.min(y * 0.16, innerHeight * 0.22).toFixed(1)}px`);
  };
  addEventListener('scroll', () => { if (!wartet) { wartet = true; requestAnimationFrame(zeichne); } }, { passive: true });
  addEventListener('resize', () => { richte(); zeichne(); });
  zeichne();
})();
