/**
 * doctor gruber — Main Script
 * Sekce: Custom Cursor, Nav, Equalizer, Reveal Animations,
 *        Counter, Glitch, Form Validation, Back To Top
 */

'use strict';

/* ============================================================
   UTILITY: Wait for DOM
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Trigger hero animations
  document.querySelectorAll('.animate-in').forEach(el => el.classList.add('is-loaded'));

  // Set footer year (multiple .year spans across pages)
  const yr = new Date().getFullYear();
  document.querySelectorAll('.year').forEach(el => (el.textContent = yr));

  // Init modules
  initScrollProgress();
  initCustomCursor();
  initNavigation();
  initEqualizer();
  initRevealAnimations();
  initCounters();
  initGallery();
  initFaqAccordion();
  initContactForm();
  initBackToTop();
  initHeroImage();
  initPageHeroParallax();
  initTextScramble();
  initMagneticButtons();
  initCardTilt();
});

/* ============================================================
   1. CUSTOM CURSOR
   ============================================================ */
function initCustomCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;
  if (window.matchMedia('(hover: none)').matches) return;

  let mX = 0, mY = 0;   // aktuální pozice myši
  let fX = 0, fY = 0;   // smooth follower pozice
  let firstMove = false;

  // RAF smyčka — follower lerp (0.28 = rychlý ale plynulý, ne gumový)
  function tick() {
    fX += (mX - fX) * 0.28;
    fY += (mY - fY) * 0.28;
    follower.style.left = fX + 'px';
    follower.style.top  = fY + 'px';
    requestAnimationFrame(tick);
  }
  tick();

  document.addEventListener('mousemove', (e) => {
    mX = e.clientX;
    mY = e.clientY;

    // Dot — skok přímo na myš (žádný lag)
    cursor.style.left = mX + 'px';
    cursor.style.top  = mY + 'px';

    // Při prvním pohybu: teleport followeru + zobrazení
    if (!firstMove) {
      firstMove = true;
      fX = mX; fY = mY;
      cursor.classList.add('is-visible');
      follower.classList.add('is-visible');
    }
  });

  // Hover expand — event delegation přes document
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .gallery__item, .home-gallery__item, .social-link, .tag, .btn, .feature-card, .booking-type, .genre-card, .stat-big, .faq__question, .booking-type__tag, .nav__logo')) {
      follower.classList.add('is-hovered');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .gallery__item, .home-gallery__item, .social-link, .tag, .btn, .feature-card, .booking-type, .genre-card, .stat-big, .faq__question, .booking-type__tag, .nav__logo')) {
      follower.classList.remove('is-hovered');
    }
  });

  // Click stisk
  document.addEventListener('mousedown', () => {
    cursor.classList.add('is-clicking');
    follower.classList.add('is-clicking');
  });
  document.addEventListener('mouseup', () => {
    cursor.classList.remove('is-clicking');
    follower.classList.remove('is-clicking');
  });

  // Skrýt při opuštění okna
  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible');
    follower.classList.remove('is-visible');
  });
  document.addEventListener('mouseenter', () => {
    if (firstMove) {
      cursor.classList.add('is-visible');
      follower.classList.add('is-visible');
    }
  });
}

/* ============================================================
   2. NAVIGATION
   ============================================================ */
function initNavigation() {
  const nav       = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const links     = document.querySelectorAll('.nav__link');

  if (!nav) return;

  // Scrolled class → blur effect
  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

  // Hamburger toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('is-open');
      navLinks.classList.toggle('is-open');
      document.body.style.overflow = navLinks.classList.contains('is-open') ? 'hidden' : '';
    });

    // Close on nav link click
    links.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-open');
        navLinks.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });

    // Close on backdrop click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && navLinks.classList.contains('is-open')) {
        hamburger.classList.remove('is-open');
        navLinks.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  }

  // Scrollspy – active link highlight
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    const scrollPos = window.scrollY + window.innerHeight / 3;

    sections.forEach(section => {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector(`.nav__link[href="#${id}"]`);

      if (link) {
        link.classList.toggle('is-active', scrollPos >= top && scrollPos < bottom);
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
}

/* ============================================================
   3. ANIMATED EQUALIZER BARS
   ============================================================ */
function initEqualizer() {
  const eq = document.getElementById('equalizer');
  if (!eq) return;

  const BAR_COUNT = 60;

  for (let i = 0; i < BAR_COUNT; i++) {
    const bar = document.createElement('div');
    bar.className = 'eq-bar';

    // Random height and duration for organic look
    const height   = Math.random() * 70 + 15; // 15–85%
    const duration = (Math.random() * 0.8 + 0.6).toFixed(2); // 0.6–1.4s
    const delay    = (Math.random() * 1.0).toFixed(2);       // 0–1.0s

    bar.style.setProperty('--eq-height',   height + '%');
    bar.style.setProperty('--eq-duration', duration + 's');
    bar.style.animationDelay = `-${delay}s`;

    eq.appendChild(bar);
  }
}

/* ============================================================
   4. REVEAL ANIMATIONS (Intersection Observer)
   ============================================================ */
function initRevealAnimations() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  // Stagger sibling reveals
  const staggerDelay = 0.1; // seconds per sibling index

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el     = entry.target;
        const parent = el.parentElement;

        // Determine sibling index for stagger (cap at 5 to avoid long delays)
        const siblings = parent ? [...parent.querySelectorAll('.reveal')] : [];
        const idx      = Math.min(siblings.indexOf(el), 5);
        const delay    = idx * staggerDelay;

        setTimeout(() => {
          el.classList.add('is-visible');
        }, delay * 1000);

        observer.unobserve(el);
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealEls.forEach(el => observer.observe(el));
}

/* ============================================================
   5. ANIMATED COUNTERS
   ============================================================ */
function initCounters() {
  // Covers: .stat__num (old single-page), .stats-ribbon__num (homepage), .stat-big__num (about)
  const counterEls = document.querySelectorAll(
    '.stat__num[data-count], .stats-ribbon__num[data-count], .stat-big__num[data-count]'
  );
  if (!counterEls.length) return;

  function animateCounter(el) {
    const target   = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1200; // ms
    const startTime = performance.now();

    function tick(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);

      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counterEls.forEach(el => observer.observe(el));
}

/* ============================================================
   6. FAQ ACCORDION
   ============================================================ */
function initFaqAccordion() {
  const faqContainer = document.getElementById('faq');
  if (!faqContainer) return;

  faqContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq__question');
    if (!btn) return;

    const item   = btn.closest('.faq__item');
    const answer = item.querySelector('.faq__answer');
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // Close all open items
    faqContainer.querySelectorAll('.faq__question').forEach(q => {
      q.setAttribute('aria-expanded', 'false');
    });
    faqContainer.querySelectorAll('.faq__answer').forEach(a => {
      a.classList.remove('is-open');
    });
    faqContainer.querySelectorAll('.faq__item').forEach(i => {
      i.classList.remove('is-active');
    });

    // Open clicked item if it was closed
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      answer.classList.add('is-open');
      item.classList.add('is-active');
    }
  });
}

/* ============================================================
   7. GALLERY – LIGHTBOX s šipkami, klávesnicí a swipem
   ============================================================ */
function initGallery() {
  const items = Array.from(document.querySelectorAll('.gallery__item'));
  if (!items.length) return;

  // Sestav pole obrázků
  const images = items.map(item => {
    const img = item.querySelector('img');
    return img ? { src: img.src, alt: img.alt || '' } : null;
  }).filter(Boolean);

  let currentIdx  = 0;
  let isOpen      = false;
  let touchStartX = 0;

  /* --- Pomocná funkce pro tlačítka ----------------------- */
  function makeBtn(icon, extraStyle, ariaLabel) {
    const btn = document.createElement('button');
    btn.innerHTML = `<i class="${icon}"></i>`;
    btn.setAttribute('aria-label', ariaLabel);
    btn.style.cssText = `
      position: absolute; ${extraStyle}
      width: 48px; height: 48px;
      background: rgba(7,6,13,0.75);
      border: 1px solid rgba(155,0,255,0.30);
      border-radius: 4px;
      color: rgba(192,96,255,0.85); font-size: 1rem;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; z-index: 9996;
      transition: background 0.2s, border-color 0.2s, color 0.2s;
      backdrop-filter: blur(10px);
    `;
    btn.addEventListener('mouseenter', () => {
      btn.style.background    = 'rgba(155,0,255,0.25)';
      btn.style.borderColor   = 'rgba(155,0,255,0.65)';
      btn.style.color         = '#c060ff';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.background    = 'rgba(7,6,13,0.75)';
      btn.style.borderColor   = 'rgba(155,0,255,0.30)';
      btn.style.color         = 'rgba(192,96,255,0.85)';
    });
    return btn;
  }

  /* --- DOM ------------------------------------------------ */
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.style.cssText = `
    position: fixed; inset: 0; z-index: 9995;
    background: rgba(4,3,10,0.95);
    backdrop-filter: blur(20px);
    display: flex; align-items: center; justify-content: center;
    opacity: 0; pointer-events: none;
    transition: opacity 0.28s ease;
  `;

  const lightboxImg = document.createElement('img');
  lightboxImg.style.cssText = `
    max-width: min(88vw, 1100px);
    max-height: 86dvh;
    object-fit: contain;
    border-radius: 3px;
    border: 1px solid rgba(155,0,255,0.22);
    box-shadow: 0 0 60px rgba(155,0,255,0.08);
    transform: scale(0.96);
    opacity: 0;
    transition: transform 0.38s cubic-bezier(0.16,1,0.3,1), opacity 0.22s ease;
    user-select: none; pointer-events: none;
  `;

  const closeBtn = makeBtn('fas fa-times', 'top: 20px; right: 20px;', 'Zavřít (Esc)');
  const prevBtn  = makeBtn('fas fa-chevron-left',  'left: 16px; top: 50%; transform: translateY(-50%);', 'Předchozí (←)');
  const nextBtn  = makeBtn('fas fa-chevron-right', 'right: 16px; top: 50%; transform: translateY(-50%);', 'Další (→)');

  const counter = document.createElement('div');
  counter.style.cssText = `
    position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%);
    font-family: 'Space Mono', monospace; font-size: 0.72rem; letter-spacing: 0.14em;
    color: rgba(192,96,255,0.60); pointer-events: none; white-space: nowrap;
  `;

  lightbox.append(lightboxImg, closeBtn, prevBtn, nextBtn, counter);
  document.body.appendChild(lightbox);

  /* --- Logika --------------------------------------------- */
  function updateCounter() {
    counter.textContent = `${String(currentIdx + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`;
  }

  function showImage(idx, dir = 0) {
    const newIdx = ((idx % images.length) + images.length) % images.length;
    if (!isOpen) { currentIdx = newIdx; return; }

    if (dir !== 0) {
      // Slide out
      const outX = dir > 0 ? '-40px' : '40px';
      lightboxImg.style.transform = `scale(0.96) translateX(${outX})`;
      lightboxImg.style.opacity   = '0';
      setTimeout(() => {
        currentIdx = newIdx;
        lightboxImg.src = images[currentIdx].src;
        lightboxImg.alt = images[currentIdx].alt;
        updateCounter();
        // Slide in from opposite side
        const inX = dir > 0 ? '40px' : '-40px';
        lightboxImg.style.transform = `scale(0.96) translateX(${inX})`;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          lightboxImg.style.transform = 'scale(1) translateX(0)';
          lightboxImg.style.opacity   = '1';
        }));
      }, 200);
    } else {
      currentIdx = newIdx;
      lightboxImg.src = images[currentIdx].src;
      lightboxImg.alt = images[currentIdx].alt;
      updateCounter();
    }
  }

  function openLightbox(idx) {
    isOpen = true;
    currentIdx = idx;
    lightboxImg.src = images[currentIdx].src;
    lightboxImg.alt = images[currentIdx].alt;
    updateCounter();
    lightbox.style.pointerEvents = 'all';
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      lightbox.style.opacity      = '1';
      lightboxImg.style.transform = 'scale(1) translateX(0)';
      lightboxImg.style.opacity   = '1';
    });
  }

  function closeLightbox() {
    isOpen = false;
    lightbox.style.opacity      = '0';
    lightboxImg.style.transform = 'scale(0.96)';
    lightboxImg.style.opacity   = '0';
    setTimeout(() => { lightbox.style.pointerEvents = 'none'; }, 300);
    document.body.style.overflow = '';
  }

  /* --- Eventy -------------------------------------------- */
  items.forEach((item, i) => {
    const img = item.querySelector('img');
    if (!img) return;
    item.addEventListener('click', () => {
      if (img.naturalWidth > 0) openLightbox(i);
    });
  });

  // Close on backdrop
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  closeBtn.addEventListener('click', closeLightbox);

  // Prev / Next
  prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showImage(currentIdx - 1, -1); });
  nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showImage(currentIdx + 1,  1); });

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape')                              closeLightbox();
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') showImage(currentIdx + 1,  1);
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   showImage(currentIdx - 1, -1);
  });

  // Touch swipe
  lightbox.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend',   (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) showImage(currentIdx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
}

/* ============================================================
   7. CONTACT FORM VALIDATION
   ============================================================ */
function initContactForm() {
  const form       = document.getElementById('contactForm');
  if (!form) return;

  const nameInput    = document.getElementById('name');
  const emailInput   = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError    = document.getElementById('nameError');
  const emailError   = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const submitBtn    = document.getElementById('submitBtn');
  const successMsg   = document.getElementById('formSuccess');

  const btnText    = submitBtn?.querySelector('.btn__text');
  const btnLoading = submitBtn?.querySelector('.btn__loading');
  const btnIcon    = submitBtn?.querySelector('.btn__icon');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function setError(input, errorEl, message) {
    if (!input || !errorEl) return;
    input.classList.add('is-error');
    errorEl.textContent = message;
  }

  function clearError(input, errorEl) {
    if (!input || !errorEl) return;
    input.classList.remove('is-error');
    errorEl.textContent = '';
  }

  // Real-time validation on input
  nameInput?.addEventListener('input', () => {
    if (nameInput.value.trim().length > 1) clearError(nameInput, nameError);
  });

  emailInput?.addEventListener('input', () => {
    if (validateEmail(emailInput.value)) clearError(emailInput, emailError);
  });

  messageInput?.addEventListener('input', () => {
    if (messageInput.value.trim().length > 9) clearError(messageInput, messageError);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate name
    if (!nameInput?.value.trim() || nameInput.value.trim().length < 2) {
      setError(nameInput, nameError, 'Zadej prosím své jméno (min. 2 znaky)');
      isValid = false;
    } else {
      clearError(nameInput, nameError);
    }

    // Validate email
    if (!emailInput?.value.trim() || !validateEmail(emailInput.value)) {
      setError(emailInput, emailError, 'Zadej platnou emailovou adresu');
      isValid = false;
    } else {
      clearError(emailInput, emailError);
    }

    // Validate message
    if (!messageInput?.value.trim() || messageInput.value.trim().length < 10) {
      setError(messageInput, messageError, 'Zpráva musí mít alespoň 10 znaků');
      isValid = false;
    } else {
      clearError(messageInput, messageError);
    }

    if (!isValid) {
      // Shake animation on invalid form
      form.style.animation = 'shake 0.4s ease';
      form.addEventListener('animationend', () => { form.style.animation = ''; }, { once: true });
      return;
    }

    // Simulate submission (replace with your backend / Formspree / Netlify Forms)
    if (submitBtn) {
      submitBtn.disabled = true;
      if (btnText)    btnText.style.display = 'none';
      if (btnLoading) btnLoading.style.display = 'inline-flex';
      if (btnIcon)    btnIcon.style.display = 'none';
    }

    // Odeslání na Formspree → přijde email na gruberhonzab095@gmail.com
    let sendOk = false;
    try {
      const eventTypeEl = document.getElementById('eventType');
      const dateEl      = document.getElementById('date');
      const venueEl     = document.getElementById('venue');
      const setupEl     = document.getElementById('setup');

      const response = await fetch('https://formspree.io/f/mnjrbyao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          jmeno:       nameInput.value.trim(),
          email:       emailInput.value.trim(),
          typ_akce:    eventTypeEl?.value  || '',
          datum:       dateEl?.value       || '',
          venue:       venueEl?.value.trim() || '',
          tech_rider:  setupEl?.value || 'nezadáno',
          zprava:      messageInput.value.trim(),
        }),
      });
      sendOk = response.ok;
    } catch (_) {
      sendOk = false;
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      if (btnText)    btnText.style.display = '';
      if (btnLoading) btnLoading.style.display = 'none';
      if (btnIcon)    btnIcon.style.display = '';
    }

    if (!sendOk) {
      // Odeslání selhalo — ukaž chybu
      if (messageError) {
        messageError.textContent = 'Odeslání selhalo, zkus to znovu nebo napiš přímo na Instagram.';
      }
      return;
    }

    if (successMsg) successMsg.style.display = 'flex';
    form.reset();

    // Scroll to success message
    successMsg?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Hide success after 8 seconds
    setTimeout(() => {
      if (successMsg) successMsg.style.display = 'none';
    }, 8000);
  });
}

/* ============================================================
   8. BACK TO TOP BUTTON
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('is-visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   9. HERO IMAGE PARALLAX + LOAD FADE
   ============================================================ */
function initHeroImage() {
  // Inner-page hero images (about, gallery, booking)
  document.querySelectorAll('.page-hero__bg img').forEach(img => {
    img.addEventListener('load', () => img.classList.add('is-loaded'));
    if (img.complete) img.classList.add('is-loaded');
  });

  const bgImg = document.getElementById('heroBgImg');
  if (!bgImg) return;

  // Fade in on load
  bgImg.addEventListener('load', () => bgImg.classList.add('is-loaded'));
  if (bgImg.complete) bgImg.classList.add('is-loaded');

  // Subtle parallax on scroll
  window.addEventListener('scroll', () => {
    const scrollY   = window.scrollY;
    const heroHeight = document.querySelector('.hero')?.offsetHeight || window.innerHeight;

    if (scrollY < heroHeight) {
      const offset = scrollY * 0.25;
      bgImg.style.transform = `scale(1) translateY(${offset}px)`;
    }
  }, { passive: true });
}

/* ============================================================
   10. INJECT SHAKE KEYFRAMES (for form validation)
   ============================================================ */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%       { transform: translateX(-8px); }
    40%       { transform: translateX(8px); }
    60%       { transform: translateX(-5px); }
    80%       { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);

/* ============================================================
   11. SCROLL PROGRESS BAR
   ============================================================ */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);
  // Animace je čistě CSS — žádný scroll listener potřeba
}

/* ============================================================
   12. MAGNETIC BUTTONS
   ============================================================ */
function initMagneticButtons() {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.btn--accent, .nav__cta').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r   = btn.getBoundingClientRect();
      const x   = e.clientX - r.left - r.width  / 2;
      const y   = e.clientY - r.top  - r.height / 2;
      btn.style.transform    = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      btn.style.transition   = 'transform 0.15s ease, box-shadow 0.28s ease, background 0.28s ease';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform  = '';
      btn.style.transition = 'transform 0.55s cubic-bezier(0.16,1,0.3,1), box-shadow 0.28s ease, background 0.28s ease';
    });
  });
}

/* ============================================================
   13. TEXT SCRAMBLE  (page hero titles)
   ============================================================ */
function initTextScramble() {
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#!@%&';

  function scrambleNode(textNode, original) {
    let iter = 0;
    const len = original.length;
    const id  = setInterval(() => {
      textNode.textContent = original
        .split('')
        .map((ch, i) => {
          if (ch === ' ' || i < iter) return original[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');
      iter += 0.55;
      if (iter >= len) {
        textNode.textContent = original;
        clearInterval(id);
      }
    }, 38);
  }

  // Apply to the first plain text node inside .page-hero__title
  const title = document.querySelector('.page-hero__title');
  if (!title) return;

  // Find the first text node that has real content
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const txt = node.textContent.trim();
    if (txt.length > 0) {
      const saved = node.textContent;
      setTimeout(() => scrambleNode(node, saved), 220);
      break; // only first text node
    }
  }
}

/* ============================================================
   14. INNER PAGE HERO PARALLAX
   ============================================================ */
function initPageHeroParallax() {
  const hero = document.querySelector('.page-hero');
  const img  = hero?.querySelector('.page-hero__bg img');
  if (!hero || !img) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < hero.offsetHeight * 1.5) {
      img.style.transform = `scale(1) translateY(${y * 0.18}px)`;
    }
  }, { passive: true });
}

/* ============================================================
   15. 3D CARD TILT
   ============================================================ */
function initCardTilt() {
  if (window.matchMedia('(hover: none)').matches) return;

  const TILT_MAX = 9; // degrees

  document.querySelectorAll('.feature-card, .booking-type, .genre-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r    = card.getBoundingClientRect();
      const xPct = (e.clientX - r.left)  / r.width;
      const yPct = (e.clientY - r.top)   / r.height;
      const rotX = (0.5 - yPct) * TILT_MAX;
      const rotY = (xPct - 0.5) * TILT_MAX;
      card.style.transform  = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      card.style.transition = 'transform 0.12s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform 0.55s cubic-bezier(0.16,1,0.3,1), border-color 0.28s ease, box-shadow 0.28s ease, background 0.28s ease';
    });
  });
}

/* ============================================================
   16. SMOOTH ANCHOR SCROLL (for older browsers)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
