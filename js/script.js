document.addEventListener('DOMContentLoaded', () => {
  initAmbientBackground();
  initSmoothAnchors();
  initScrollReveal();
  initSurpriseButton();
});

/**
 * Genera un número aleatorio dentro de un rango [min, max].
 */
function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Crea elementos flotantes/cayendo de girasoles (🌻) y corazones rojos (❤️)
 * detrás de las tarjetas de cristal con distintos tamaños, velocidades y giros.
 */
function initAmbientBackground() {
  const container = document.getElementById('ambient-bg');
  if (!container) return;

  const isMobile = window.innerWidth < 640;
  const totalItems = isMobile ? 24 : 40;
  const symbols = ['🌻', '❤️'];

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < totalItems; i++) {
    const el = document.createElement('span');
    el.className = 'falling-item';

    // Mezcla equilibrada y aleatoria de girasoles y corazones rojos
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    el.textContent = symbol;

    // Profundidad simulada en 3D mediante tamaño, opacidad y velocidad
    const depth = Math.random(); // 0 = lejano, 1 = cercano
    const sizeRem = randomBetween(0.95, 2.15) * (0.75 + depth * 0.45);
    const duration = randomBetween(12, 22) - depth * 3.5;
    const delay = -randomBetween(0, 20); // Arrancan distribuidos en toda la pantalla
    const leftVw = randomBetween(-3, 98);
    const swayPx = randomBetween(16, 48) * (Math.random() < 0.5 ? -1 : 1);
    const rotStart = randomBetween(-45, 45);
    const rotEnd = rotStart + randomBetween(180, 420) * (Math.random() < 0.5 ? -1 : 1);
    const opacity = randomBetween(0.32, 0.78) * (0.7 + depth * 0.3);

    el.style.left = `${leftVw}vw`;
    el.style.fontSize = `${sizeRem.toFixed(2)}rem`;
    el.style.setProperty('--fall-duration', `${duration.toFixed(2)}s`);
    el.style.setProperty('--fall-delay', `${delay.toFixed(2)}s`);
    el.style.setProperty('--sway-x', `${swayPx.toFixed(1)}px`);
    el.style.setProperty('--rot-start', `${rotStart.toFixed(0)}deg`);
    el.style.setProperty('--rot-end', `${rotEnd.toFixed(0)}deg`);
    el.style.setProperty('--scale', (0.8 + depth * 0.35).toFixed(2));
    el.style.setProperty('--item-opacity', opacity.toFixed(2));

    fragment.appendChild(el);
  }

  container.appendChild(fragment);
}

/**
 * Refuerza el scroll suave para todos los enlaces internos (#id).
 */
function initSmoothAnchors() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  });
}

/**
 * Muestra suavemente las tarjetas y secciones al entrar en pantalla.
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-inview'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Configura el botón interactivo del footer para revelar el mensaje oculto
 * y disparar una lluvia de corazones.
 */
function initSurpriseButton() {
  const btn = document.getElementById('surprise-btn');
  const secretBox = document.getElementById('secret-message');
  if (!btn || !secretBox) return;

  let hasRevealed = false;

  btn.addEventListener('click', () => {
    if (!hasRevealed) {
      hasRevealed = true;
      secretBox.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      btn.classList.add('is-revealed');
      btn.textContent = 'Enviar más corazones ❤️';

      // Permitir que el navegador aplique display antes de animar opacidad
      requestAnimationFrame(() => {
        secretBox.classList.add('is-visible');
      });
    }

    launchHeartRain();
  });
}

/**
 * Genera una lluvia temporal de corazones rojos (y algunos girasoles)
 * que caen suavemente por la pantalla y se limpian al terminar.
 */
function launchHeartRain() {
  const rainLayer = document.getElementById('heart-rain-layer');
  if (!rainLayer) return;

  const isMobile = window.innerWidth < 640;
  const count = isMobile ? 36 : 60;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'falling-item falling-item--burst';
    heart.textContent = Math.random() < 0.85 ? '❤️' : '🌻';

    const sizeRem = randomBetween(1.15, 2.4);
    const duration = randomBetween(3.2, 6.2);
    const delay = randomBetween(0, 1.8);
    const leftVw = randomBetween(0, 96);
    const swayPx = randomBetween(18, 55) * (Math.random() < 0.5 ? -1 : 1);
    const rotStart = randomBetween(-35, 35);
    const rotEnd = rotStart + randomBetween(120, 320) * (Math.random() < 0.5 ? -1 : 1);

    heart.style.left = `${leftVw}vw`;
    heart.style.fontSize = `${sizeRem.toFixed(2)}rem`;
    heart.style.setProperty('--fall-duration', `${duration.toFixed(2)}s`);
    heart.style.setProperty('--fall-delay', `${delay.toFixed(2)}s`);
    heart.style.setProperty('--sway-x', `${swayPx.toFixed(1)}px`);
    heart.style.setProperty('--rot-start', `${rotStart.toFixed(0)}deg`);
    heart.style.setProperty('--rot-end', `${rotEnd.toFixed(0)}deg`);
    heart.style.setProperty('--scale', randomBetween(0.9, 1.25).toFixed(2));
    heart.style.setProperty('--item-opacity', randomBetween(0.75, 0.98).toFixed(2));

    rainLayer.appendChild(heart);

    const totalLifeMs = (duration + delay + 0.3) * 1000;
    window.setTimeout(() => {
      heart.remove();
    }, totalLifeMs);
  }
}
