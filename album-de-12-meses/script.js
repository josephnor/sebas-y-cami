// ============================================================================
// CONFIGURACIÓN EDITABLE — Cami & Sebas (/album-de-12-meses/)
// ============================================================================

const RELATIONSHIP_START = {
  date: '2026-11-28',
  time: '19:00:00',
  timeZone: 'America/Bogota',
};

const CAPSULE_ITEMS = [
  // 10 razones por las que la amo
  {
    category: 'Por qué te amo',
    text: 'Amo tu carisma: esa forma tan natural que tienes de iluminar cualquier lugar apenas llegas.',
    sub: 'Razón guardada #01',
  },
  {
    category: 'Por qué te amo',
    text: 'Amo tu sonrisa, porque incluso en los días largos me devuelve la calma en un segundo.',
    sub: 'Razón guardada #02',
  },
  {
    category: 'Por qué te amo',
    text: 'Amo tu forma de ser tan tierna, en los gestos grandes y sobre todo en los pequeños.',
    sub: 'Razón guardada #03',
  },
  {
    category: 'Por qué te amo',
    text: 'Amo la paz y la tranquilidad que me das; contigo siento que puedo bajar el ritmo y simplemente ser.',
    sub: 'Razón guardada #04',
  },
  {
    category: 'Por qué te amo',
    text: 'Amo lo mucho que expresas tu amor por mí, sin miedos y haciéndome sentir elegido cada día.',
    sub: 'Razón guardada #05',
  },
  {
    category: 'Por qué te amo',
    text: 'Amo lo serena y gran persona que eres; admiro tu corazón y la manera en que miras la vida.',
    sub: 'Razón guardada #06',
  },
  {
    category: 'Por qué te amo',
    text: 'Amo cuando te ríes de verdad, porque ese sonido se volvió mi canción favorita.',
    sub: 'Razón guardada #07',
  },
  {
    category: 'Por qué te amo',
    text: 'Amo lo práctico que es estar contigo: todo fluye, todo suma y hasta lo cotidiano se disfruta más.',
    sub: 'Razón guardada #08',
  },
  {
    category: 'Por qué te amo',
    text: 'Amo tu simplicidad, esa belleza honesta que no necesita nada de sobra para brillar.',
    sub: 'Razón guardada #09',
  },
  {
    category: 'Por qué te amo',
    text: 'Amo lo acomedida que eres y la facilidad con la que siempre estás dispuesta a cuidar y apoyar.',
    sub: 'Razón guardada #10',
  },

  // 5 recuerdos especiales
  {
    category: 'Nuestro recuerdo',
    text: 'La primera vez que hicimos match: ese pequeño cruce que sin saberlo cambió mi historia.',
    sub: 'Capítulo 01 · El inicio',
  },
  {
    category: 'Nuestro recuerdo',
    text: 'Nuestra primera cita: un helado, dos horas hablando de todo y terminar sin planearlo comiendo tu comida favorita, hamburguesas.',
    sub: 'Capítulo 02 · Primera cita',
  },
  {
    category: 'Nuestro recuerdo',
    text: 'El momento en que decidí tomarte la mano por primera vez y sentí que encajaba exactamente donde debía.',
    sub: 'Capítulo 03 · Primer gesto',
  },
  {
    category: 'Nuestro recuerdo',
    text: 'Nuestro primer beso, cuando por unos segundos el mundo entero dejó de hacer ruido.',
    sub: 'Capítulo 04 · Primer beso',
  },
  {
    category: 'Nuestro recuerdo',
    text: 'La noche en Cecilia en la 93 cuando te pedí que fueras mi novia y empezó nuestro calendario de cada día 28.',
    sub: 'Capítulo 05 · 28 de noviembre de 2026',
  },
];

const GALLERY_PHOTOS = [
  {
    src: 'assets/photos/01-parque-atardecer.jpg',
    alt: 'Nosotros en la pantalla del teléfono durante nuestro picnic al atardecer en el parque',
    caption: 'Picnic al atardecer',
  },
  {
    src: 'assets/photos/02-cena-especial.jpg',
    alt: 'Camila y Sebas sonriendo en un restaurante por la noche',
    caption: 'Una noche especial',
  },
  {
    src: 'assets/photos/03-monserrate-noche-1.jpg',
    alt: 'Camila y Sebas en el mirador nocturno con la ciudad iluminada de fondo',
    caption: 'Luces de Bogotá',
  },
  {
    src: 'assets/photos/04-monserrate-noche-2.jpg',
    alt: 'Camila y Sebas posando juntos con chaquetas negras en Monserrate',
    caption: 'Mirador juntos',
  },
  {
    src: 'assets/photos/05-monserrate-beso-mejilla-ella.jpg',
    alt: 'Camila dándole un beso en la mejilla a Sebas con Bogotá de fondo',
    caption: 'Ternura en las alturas',
  },
  {
    src: 'assets/photos/06-monserrate-sonrisas.jpg',
    alt: 'Camila y Sebas sonriendo frente a la vista nocturna de Bogotá',
    caption: 'Paz y sonrisas',
  },
  {
    src: 'assets/photos/07-monserrate-beso-mejilla-el.jpg',
    alt: 'Sebas dándole un beso en la mejilla a Camila mientras ella sonríe con los ojos cerrados',
    caption: 'Un beso en la mejilla',
  },
  {
    src: 'assets/photos/08-monserrate-alumbrado.jpg',
    alt: 'Camila y Sebas frente a la iglesia iluminada de Monserrate',
    caption: 'Bajo el alumbrado',
  },
  {
    src: 'assets/photos/09-monserrate-beso-hero.jpg',
    alt: 'Camila y Sebas besándose frente a las luces de Bogotá desde Monserrate',
    caption: 'Beso sobre Bogotá',
  },
  {
    src: 'assets/photos/10-monserrate-escaleras.jpg',
    alt: 'Camila y Sebas de cuerpo entero en las escaleras iluminadas de Monserrate',
    caption: 'Escaleras de Monserrate',
  },
  {
    src: 'assets/photos/11-monserrate-mirador.jpg',
    alt: 'Camila y Sebas abrazados frente al mirador iluminado de la ciudad',
    caption: 'La ciudad a nuestros pies',
  },
  {
    src: 'assets/photos/12-casa-beso-juego.jpg',
    alt: 'Sebas dándole un beso divertido en la mejilla a Camila',
    caption: 'Risas en casa',
  },
  {
    src: 'assets/photos/13-casa-complicidad.jpg',
    alt: 'Camila y Sebas abrazados sonriendo en una tarde tranquila',
    caption: 'Complicidad diaria',
  },
  {
    src: 'assets/photos/14-tarde-divertida.jpg',
    alt: 'Camila y Sebas haciendo muecas divertidas al aire libre',
    caption: 'Nuestra mejor cara',
  },
  {
    src: 'assets/photos/15-monserrate-risas.jpg',
    alt: 'Camila y Sebas riendo en el sendero iluminado de Monserrate',
    caption: 'Felicidad sin filtro',
  },
];

// Para revelar el nombre de un espacio cada día 28:
// cambia `titleRevealed: true` y escribe `title: "Nombre"`.
// `unlocked` permanecerá en false hasta completar los 12 meses.
const ALBUM_TRACKS = [
  { code: '01 / 12', monthHint: 'Mes 01 · Diciembre', title: '5 de octubre', titleRevealed: true, unlocked: false },
  { code: '02 / 12', monthHint: 'Mes 02 · Enero', title: null, titleRevealed: false, unlocked: false },
  { code: '03 / 12', monthHint: 'Mes 03 · Febrero', title: null, titleRevealed: false, unlocked: false },
  { code: '04 / 12', monthHint: 'Mes 04 · Marzo', title: null, titleRevealed: false, unlocked: false },
  { code: '05 / 12', monthHint: 'Mes 05 · Abril', title: null, titleRevealed: false, unlocked: false },
  { code: '06 / 12', monthHint: 'Mes 06 · Mayo', title: null, titleRevealed: false, unlocked: false },
  { code: '07 / 12', monthHint: 'Mes 07 · Junio', title: null, titleRevealed: false, unlocked: false },
  { code: '08 / 12', monthHint: 'Mes 08 · Julio', title: null, titleRevealed: false, unlocked: false },
  { code: '09 / 12', monthHint: 'Mes 09 · Agosto', title: null, titleRevealed: false, unlocked: false },
  { code: '10 / 12', monthHint: 'Mes 10 · Septiembre', title: null, titleRevealed: false, unlocked: false },
  { code: '11 / 12', monthHint: 'Mes 11 · Octubre', title: null, titleRevealed: false, unlocked: false },
  { code: '12 / 12', monthHint: 'Mes 12 · Noviembre', title: null, titleRevealed: false, unlocked: false },
];

// ============================================================================
// PORTADA DE BIENVENIDA, AUDIO Y CONTROLES
// ============================================================================

const openingCover = document.getElementById('opening-cover');
const openStoryBtn = document.getElementById('open-story-btn');
const mainContent = document.getElementById('main-content');
const heroHeading = document.getElementById('hero-heading');
const floatingControls = document.getElementById('floating-controls');
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
const musicLabel = document.getElementById('music-label');
const motionBtn = document.getElementById('motion-btn');
const motionIcon = document.getElementById('motion-icon');
const motionLabel = document.getElementById('motion-label');

let audioAvailable = true;

function updateMusicButton(isPlaying) {
  if (!musicBtn || !musicLabel) return;
  musicBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
  musicLabel.textContent = !audioAvailable
    ? 'Audio no disponible'
    : isPlaying
      ? 'Sonando · Pausar'
      : 'Música · Reproducir';
}

async function tryStartMusic() {
  if (!bgMusic || !audioAvailable) return;
  bgMusic.volume = 0.6;
  try {
    await bgMusic.play();
    updateMusicButton(true);
  } catch {
    updateMusicButton(false);
  }
}

if (bgMusic) {
  bgMusic.addEventListener('error', () => {
    audioAvailable = false;
    if (musicBtn) musicBtn.disabled = true;
    updateMusicButton(false);
  });

  bgMusic.addEventListener('play', () => updateMusicButton(true));
  bgMusic.addEventListener('pause', () => updateMusicButton(false));
}

if (musicBtn && bgMusic) {
  musicBtn.addEventListener('click', () => {
    if (!audioAvailable) return;
    if (bgMusic.paused) {
      tryStartMusic();
    } else {
      bgMusic.pause();
    }
  });
}

if (motionBtn && motionIcon && motionLabel) {
  motionBtn.addEventListener('click', () => {
    const paused = document.body.classList.toggle('motion-paused');
    motionIcon.textContent = paused ? '▶' : '⏸';
    motionLabel.textContent = paused ? 'Reanudar' : 'Pausar';
  });
}

if (openStoryBtn && openingCover && mainContent) {
  openStoryBtn.addEventListener('click', () => {
    tryStartMusic();
    openingCover.classList.add('is-leaving');

    const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delayMs = prefersReduced ? 0 : 420;

    setTimeout(() => {
      openingCover.hidden = true;
      mainContent.hidden = false;
      mainContent.classList.add('is-entering');
      if (floatingControls) floatingControls.hidden = false;

      requestAnimationFrame(() => {
        mainContent.classList.remove('is-entering');
        mainContent.classList.add('is-revealed');
        if (heroHeading) heroHeading.focus({ preventScroll: true });
      });

      window.scrollTo({ top: 0, behavior: 'auto' });
    }, delayMs);
  });
}

// ============================================================================
// CONTADOR EN VIVO (TEMPORAL API · America/Bogota)
// ============================================================================

const cntMonths = document.getElementById('cnt-months');
const cntDays = document.getElementById('cnt-days');
const cntHours = document.getElementById('cnt-hours');
const cntMinutes = document.getElementById('cnt-minutes');
const cntSeconds = document.getElementById('cnt-seconds');
const milestoneBadge = document.getElementById('milestone-badge');
const day28Pill = document.getElementById('day28-pill');
const counterSummary = document.getElementById('counter-summary');

let counterIntervalId = null;

function pad2(n) {
  return String(Math.max(0, n)).padStart(2, '0');
}

function pluralize(value, singular, plural) {
  return `${value} ${value === 1 ? singular : plural}`;
}

async function ensureTemporal() {
  if (typeof globalThis.Temporal !== 'undefined') return true;
  try {
    const mod = await import('https://esm.sh/temporal-polyfill');
    globalThis.Temporal = mod.Temporal;
    return true;
  } catch (err) {
    console.warn('No se pudo cargar temporal-polyfill:', err);
    return false;
  }
}

function startLiveCounter() {
  const Temporal = globalThis.Temporal;
  const start = Temporal.PlainDate.from(RELATIONSHIP_START.date)
    .toPlainDateTime(RELATIONSHIP_START.time)
    .toZonedDateTime(RELATIONSHIP_START.timeZone);

  function renderTick() {
    const now = Temporal.Now.zonedDateTimeISO(RELATIONSHIP_START.timeZone);
    const diff = now.since(start, { largestUnit: 'month', smallestUnit: 'second' });

    if (diff.sign < 0) {
      const remaining = now.until(start, { largestUnit: 'day', smallestUnit: 'second' });
      if (cntMonths) cntMonths.textContent = '00';
      if (cntDays) cntDays.textContent = pad2(remaining.days);
      if (cntHours) cntHours.textContent = pad2(remaining.hours);
      if (cntMinutes) cntMinutes.textContent = pad2(remaining.minutes);
      if (cntSeconds) cntSeconds.textContent = pad2(remaining.seconds);
      if (milestoneBadge) milestoneBadge.textContent = 'Cuenta regresiva';
      if (counterSummary) {
        counterSummary.textContent = 'Esperando el momento exacto del 28 de noviembre de 2026 a las 7:00 p. m.';
      }
      return;
    }

    const totalDaysDiff = now.since(start, { largestUnit: 'day', smallestUnit: 'second' });
    const months = diff.months;
    const days = diff.days;
    const hours = diff.hours;
    const minutes = diff.minutes;
    const seconds = diff.seconds;
    const isDay28 = now.day === 28;

    if (cntMonths) cntMonths.textContent = pad2(months);
    if (cntDays) cntDays.textContent = pad2(days);
    if (cntHours) cntHours.textContent = pad2(hours);
    if (cntMinutes) cntMinutes.textContent = pad2(minutes);
    if (cntSeconds) cntSeconds.textContent = pad2(seconds);

    if (day28Pill) {
      day28Pill.hidden = !isDay28;
      if (isDay28) {
        day28Pill.textContent =
          months >= 1
            ? `Hoy cumplimos ${pluralize(months, 'mes', 'meses')}`
            : 'Hoy celebramos día 28';
      }
    }

    if (milestoneBadge) {
      if (months >= 1) {
        milestoneBadge.textContent = `${pluralize(months, 'mes', 'meses')} juntos`;
      } else {
        milestoneBadge.textContent = 'Camino a nuestro primer mes';
      }
    }

    if (counterSummary) {
      const totalDays = totalDaysDiff.days;
      counterSummary.textContent =
        `Ya sumamos ${pluralize(totalDays, 'día', 'días')} desde aquella noche inolvidable en Cecilia en la 93.`;
    }
  }

  renderTick();
  if (counterIntervalId) clearInterval(counterIntervalId);
  counterIntervalId = setInterval(renderTick, 1000);
}

ensureTemporal().then((ready) => {
  if (ready) {
    startLiveCounter();
  } else if (counterSummary) {
    counterSummary.textContent = 'Desde el 28 de noviembre de 2026 a las 7:00 p. m. (hora Bogotá).';
  }
});

// ============================================================================
// CÁPSULA DEL TIEMPO (BARAJA SIN REPETICIÓN CONSECUTIVA)
// ============================================================================

const capsuleBody = document.getElementById('capsule-body');
const capsuleTag = document.getElementById('capsule-tag');
const capsuleProgress = document.getElementById('capsule-progress');
const capsuleText = document.getElementById('capsule-text');
const capsuleSub = document.getElementById('capsule-sub');
const capsuleNextBtn = document.getElementById('capsule-next-btn');

let capsuleQueue = [];
let lastCapsuleIndex = -1;
let shownCount = 0;

function refillCapsuleQueue() {
  const indices = CAPSULE_ITEMS.map((_, idx) => idx);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  // Evitar repetir inmediatamente la última tarjeta mostrada al reiniciar la baraja
  if (indices.length > 1 && indices[0] === lastCapsuleIndex) {
    [indices[0], indices[1]] = [indices[1], indices[0]];
  }
  capsuleQueue = indices;
}

function showCapsuleItem(index, animate = true) {
  const item = CAPSULE_ITEMS[index];
  if (!item || !capsuleText || !capsuleTag || !capsuleSub || !capsuleProgress) return;

  lastCapsuleIndex = index;
  shownCount = (shownCount % CAPSULE_ITEMS.length) + 1;

  const applyContent = () => {
    capsuleTag.textContent = item.category;
    capsuleText.textContent = item.text;
    capsuleSub.textContent = item.sub;
    capsuleProgress.textContent = `${pad2(shownCount)} / ${pad2(CAPSULE_ITEMS.length)}`;
  };

  if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches || !capsuleBody) {
    applyContent();
    return;
  }

  capsuleBody.classList.add('is-swapping');
  setTimeout(() => {
    applyContent();
    capsuleBody.classList.remove('is-swapping');
  }, 190);
}

// Inicializar con el primer ítem ya visible y encolar el resto aleatoriamente
refillCapsuleQueue();
const firstIdx = capsuleQueue.indexOf(0);
if (firstIdx !== -1) capsuleQueue.splice(firstIdx, 1);
lastCapsuleIndex = 0;
shownCount = 1;

if (capsuleNextBtn) {
  capsuleNextBtn.addEventListener('click', () => {
    if (capsuleQueue.length === 0) refillCapsuleQueue();
    const nextIdx = capsuleQueue.shift();
    showCapsuleItem(nextIdx, true);
  });
}

// ============================================================================
// GALERÍA Y LIGHTBOX NATIVO (<dialog>)
// ============================================================================

const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
const lightbox = document.getElementById('photo-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentPhotoIndex = 0;

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function renderLightboxPhoto(index) {
  const safeIndex = (index + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
  currentPhotoIndex = safeIndex;
  const photo = GALLERY_PHOTOS[safeIndex];
  if (!photo || !lightboxImg || !lightboxCaption || !lightboxCounter) return;

  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.alt;
  lightboxCaption.textContent = photo.caption;
  lightboxCounter.textContent = `${pad2(safeIndex + 1)} / ${pad2(GALLERY_PHOTOS.length)}`;
}

galleryCards.forEach((card) => {
  card.addEventListener('click', () => {
    const idx = Number(card.dataset.index || 0);
    renderLightboxPhoto(idx);
    if (lightbox && !lightbox.open) {
      lightbox.showModal();
    }
  });
});

if (lightboxPrev) {
  lightboxPrev.addEventListener('click', () => renderLightboxPhoto(currentPhotoIndex - 1));
}

if (lightboxNext) {
  lightboxNext.addEventListener('click', () => renderLightboxPhoto(currentPhotoIndex + 1));
}

if (lightboxClose && lightbox) {
  lightboxClose.addEventListener('click', () => closeTopLayer(lightbox));
}

if (lightbox) {
  lightbox.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTopLayer(lightbox);
  });

  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderLightboxPhoto(currentPhotoIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderLightboxPhoto(currentPhotoIndex + 1);
    }
  });

  // Fallback de light-dismiss para navegadores sin `closedby` (p. ej. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = lightbox.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    lightbox.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    lightbox.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) {
        closeTopLayer(lightbox);
      }
      pressedOutside = false;
    });
  }
}

// ============================================================================
// PRÓXIMAMENTE — EL ÁLBUM (01 / 12 A 12 / 12)
// ============================================================================

const albumTracklist = document.getElementById('album-tracklist');
const albumFeedback = document.getElementById('album-feedback');

function renderAlbumTracks() {
  if (!albumTracklist) return;
  albumTracklist.textContent = '';

  ALBUM_TRACKS.forEach((track) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'track-btn';
    btn.setAttribute('aria-disabled', 'false');

    const code = document.createElement('span');
    code.className = 'track-code';
    code.textContent = track.code;

    const info = document.createElement('span');
    info.className = 'track-info';

    if (track.titleRevealed && track.title) {
      const titleEl = document.createElement('span');
      titleEl.className = 'track-title-revealed';
      titleEl.textContent = track.title;
      info.appendChild(titleEl);
    } else {
      const bar = document.createElement('span');
      bar.className = 'track-title-placeholder';
      bar.setAttribute('aria-hidden', 'true');
      info.appendChild(bar);
    }

    const state = document.createElement('span');
    state.className = 'track-state';
    state.textContent = track.titleRevealed && track.title
      ? `${track.monthHint} · Nombre revelado`
      : `${track.monthHint} · Bloqueado`;
    info.appendChild(state);

    const lock = document.createElement('span');
    lock.className = 'track-lock';
    lock.setAttribute('aria-hidden', 'true');
    lock.textContent = track.unlocked ? '✦' : '🔒';

    btn.append(code, info, lock);

    btn.addEventListener('click', () => {
      albumTracklist.querySelectorAll('.track-btn.is-selected').forEach((el) => {
        el.classList.remove('is-selected');
      });
      btn.classList.add('is-selected');

      if (!albumFeedback) return;
      if (track.titleRevealed && track.title && !track.unlocked) {
        albumFeedback.textContent =
          `Espacio ${track.code}: «${track.title}». El álbum completo se abrirá al cumplir los 12 meses.`;
      } else {
        albumFeedback.textContent =
          `Espacio ${track.code} (${track.monthHint}) — todavía bloqueado. Mes a mes se revelará únicamente su nombre; el álbum completo se descubrirá al cumplir los 12 meses.`;
      }
    });

    li.appendChild(btn);
    albumTracklist.appendChild(li);
  });
}

renderAlbumTracks();

// ============================================================================
// FALLBACK LIGERO PARA REVELADO Y PROGRESO AL HACER SCROLL
// ============================================================================

const prefersNoReducedMotion = matchMedia('(prefers-reduced-motion: no-preference)').matches;
const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');

if (!supportsViewTimeline && prefersNoReducedMotion) {
  document.querySelectorAll('.gallery-card').forEach((card, idx) => {
    const col = window.innerWidth >= 760 ? idx % 3 : idx % 2;
    card.style.setProperty('--reveal-delay', `${col * 75}ms`);
  });

  document.querySelectorAll('.track-btn').forEach((btn, idx) => {
    btn.style.setProperty('--reveal-delay', `${(idx % 2) * 70}ms`);
  });

  document.querySelectorAll('.counter-unit').forEach((unit, idx) => {
    unit.style.setProperty('--reveal-delay', `${idx * 55}ms`);
  });

  const revealTargets = document.querySelectorAll(
    '.reveal-item, .section-rule, .counter-unit, .album-emblem, .track-btn, .timeline-photo img'
  );
  revealTargets.forEach((el) => el.classList.add('reveal-fallback-pending'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );

  revealTargets.forEach((el) => observer.observe(el));
}

if (!supportsScrollTimeline && prefersNoReducedMotion) {
  const scrollProgressEl = document.getElementById('scroll-progress');
  const timelineEl = document.querySelector('.timeline');
  let ticking = false;

  function updateScrollBars() {
    ticking = false;
    if (document.body.classList.contains('motion-paused')) return;

    if (scrollProgressEl) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      scrollProgressEl.style.setProperty('--scroll-progress', ratio.toFixed(4));
    }

    if (timelineEl) {
      const rect = timelineEl.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = window.innerHeight * 0.35;
      const total = Math.max(1, rect.height + (start - end));
      const progress = Math.min(1, Math.max(0, (start - rect.top) / total));
      timelineEl.style.setProperty('--timeline-progress', progress.toFixed(4));
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollBars);
      }
    },
    { passive: true }
  );

  updateScrollBars();
}
