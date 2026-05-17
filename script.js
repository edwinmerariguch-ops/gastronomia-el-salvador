/**
 * SABORES DE EL SALVADOR — script.js
 * DOM Manipulation, Form Validation & Interactivity
 */

/* ── CONSTANTS ──────────────────────────────────────────── */
const SELECTORS = {
  navbar:       '#navbar',
  hamburger:    '#hamburger',
  navLinks:     '#nav-links',
  navLink:      '.nav-link',
  menuTabs:     '.menu-tab',
  menuPanels:   '.menu-panel',
  reservaForm:  '#reserva-form',
  formSuccess:  '#form-success',
  successDetail:'#success-detail',
  newReserva:   '#nueva-reserva',
  backToTop:    '#back-to-top',
  year:         '#year',
  revealEls:    '.reveal',
};

/* ── NAVBAR SCROLL BEHAVIOR ─────────────────────────────── */
const navbar = document.querySelector(SELECTORS.navbar);

function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll(); // run on load

/* ── HAMBURGER MENU ─────────────────────────────────────── */
const hamburger = document.querySelector(SELECTORS.hamburger);
const navLinksEl = document.querySelector(SELECTORS.navLinks);

hamburger.addEventListener('click', () => {
  const isOpen = navLinksEl.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close nav on link click
document.querySelectorAll(SELECTORS.navLink).forEach(link => {
  link.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close nav on outside click
document.addEventListener('click', (e) => {
  if (navLinksEl.classList.contains('open') &&
      !navLinksEl.contains(e.target) &&
      !hamburger.contains(e.target)) {
    navLinksEl.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

/* ── ACTIVE NAV LINK ON SCROLL ──────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll(SELECTORS.navLink);

function setActiveNav() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    const href = link.getAttribute('href').substring(1);
    link.style.color = href === current
      ? 'var(--c-gold)'
      : '';
  });
}

window.addEventListener('scroll', setActiveNav, { passive: true });

/* ── MENU TABS ──────────────────────────────────────────── */
const menuTabs   = document.querySelectorAll(SELECTORS.menuTabs);
const menuPanels = document.querySelectorAll(SELECTORS.menuPanels);

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetTab = tab.dataset.tab;

    // Update tabs
    menuTabs.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    // Update panels with animation
    menuPanels.forEach(panel => {
      if (panel.id === `tab-${targetTab}`) {
        panel.style.animation = 'none';
        panel.classList.add('active');
        // Trigger reflow
        void panel.offsetWidth;
        panel.style.animation = 'fadeInUp .35s ease forwards';
      } else {
        panel.classList.remove('active');
      }
    });
  });
});

/* ── SCROLL REVEAL ──────────────────────────────────────── */
// Add .reveal class to key elements
const revealTargets = [
  '.nosotros-grid',
  '.servicios-grid > *',
  '.menu-item',
  '.historia-item',
  '.info-card',
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('reveal');
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── BACK TO TOP ────────────────────────────────────────── */
const backToTop = document.querySelector(SELECTORS.backToTop);

window.addEventListener('scroll', () => {
  backToTop.hidden = window.scrollY < 400;
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── SET CURRENT YEAR IN FOOTER ─────────────────────────── */
const yearEl = document.querySelector(SELECTORS.year);
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── FORM VALIDATION ────────────────────────────────────── */
const form          = document.querySelector(SELECTORS.reservaForm);
const formSuccess   = document.querySelector(SELECTORS.formSuccess);
const successDetail = document.querySelector(SELECTORS.successDetail);
const newReservaBtn = document.querySelector(SELECTORS.newReserva);

/**
 * Validators — each returns null (valid) or an error string
 */
const validators = {
  nombre: (value) => {
    if (!value.trim()) return 'El nombre es obligatorio.';
    if (value.trim().length < 3) return 'El nombre debe tener al menos 3 caracteres.';
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]+$/.test(value.trim()))
      return 'El nombre solo puede contener letras y espacios.';
    return null;
  },
  telefono: (value) => {
    if (!value.trim()) return 'El teléfono es obligatorio.';
    const cleaned = value.replace(/[\s\-\(\)]/g, '');
    if (!/^(\+?503)?[267]\d{7}$/.test(cleaned) && !/^\+?[1-9]\d{6,14}$/.test(cleaned))
      return 'Ingresa un número de teléfono válido (Ej: +503 7000-0000).';
    return null;
  },
  email: (value) => {
    if (!value.trim()) return 'El correo electrónico es obligatorio.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()))
      return 'Ingresa un correo electrónico válido.';
    return null;
  },
  fecha: (value) => {
    if (!value) return 'La fecha de reserva es obligatoria.';
    const selected = new Date(value + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) return 'La fecha de reserva debe ser hoy o una fecha futura.';
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 6);
    if (selected > maxDate) return 'Solo podemos reservar con hasta 6 meses de anticipación.';
    return null;
  },
  hora: (value) => {
    if (!value) return 'Selecciona una hora de reserva.';
    return null;
  },
  personas: (value) => {
    if (!value) return 'Indica cuántas personas serán.';
    return null;
  },
  servicio: (value) => {
    if (!value) return 'Selecciona el tipo de servicio.';
    return null;
  },
  terminos: () => {
    const checked = document.querySelector('#terminos').checked;
    if (!checked) return 'Debes aceptar los términos y condiciones para continuar.';
    return null;
  },
};

/**
 * Show or clear error for a field
 */
function setFieldError(fieldId, message) {
  const field = document.querySelector(`#${fieldId}`);
  const errorEl = document.querySelector(`#error-${fieldId}`);
  if (!field || !errorEl) return;

  if (message) {
    field.classList.add('error');
    errorEl.textContent = message;
    errorEl.setAttribute('role', 'alert');
  } else {
    field.classList.remove('error');
    errorEl.textContent = '';
    errorEl.removeAttribute('role');
  }
}

/**
 * Validate a single field on blur/change
 */
function validateField(fieldId) {
  const field = document.querySelector(`#${fieldId}`);
  if (!field) return true;
  const value = field.type === 'checkbox' ? field.checked : field.value;
  const validator = validators[fieldId];
  if (!validator) return true;
  const error = validator(String(value));
  setFieldError(fieldId, error);
  return !error;
}

// Set minimum date to today
const fechaInput = document.querySelector('#fecha');
if (fechaInput) {
  const today = new Date();
  const yyyy  = today.getFullYear();
  const mm    = String(today.getMonth() + 1).padStart(2, '0');
  const dd    = String(today.getDate()).padStart(2, '0');
  fechaInput.min = `${yyyy}-${mm}-${dd}`;
  // Max date: 6 months
  const max = new Date();
  max.setMonth(max.getMonth() + 6);
  fechaInput.max = `${max.getFullYear()}-${String(max.getMonth()+1).padStart(2,'0')}-${String(max.getDate()).padStart(2,'0')}`;
}

// Real-time validation on blur
['nombre','telefono','email','fecha','hora','personas','servicio'].forEach(id => {
  const el = document.querySelector(`#${id}`);
  if (el) {
    el.addEventListener('blur', () => validateField(id));
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(id);
    });
    el.addEventListener('change', () => validateField(id));
  }
});

// Checkbox
document.querySelector('#terminos')?.addEventListener('change', () => validateField('terminos'));

/**
 * Validate all fields at once; returns true if all pass
 */
function validateAll() {
  const fields = ['nombre','telefono','email','fecha','hora','personas','servicio','terminos'];
  const results = fields.map(id => validateField(id));
  return results.every(Boolean);
}

/**
 * Format the confirmation message
 */
function buildSuccessMessage(data) {
  const serviceMap = {
    pupuseria:  'Pupusería Artesanal',
    restaurante:'Restaurante Típico',
    tour:       'Tour Gastronómico',
    evento:     'Evento Privado',
  };
  const hourMap = {
    '07:00':'7:00 AM','08:00':'8:00 AM','09:00':'9:00 AM',
    '10:00':'10:00 AM','11:00':'11:00 AM','12:00':'12:00 PM',
    '13:00':'1:00 PM','14:00':'2:00 PM','15:00':'3:00 PM',
    '16:00':'4:00 PM','17:00':'5:00 PM','18:00':'6:00 PM',
    '19:00':'7:00 PM','20:00':'8:00 PM',
  };
  const dateFormatted = new Date(data.fecha + 'T12:00:00').toLocaleDateString('es-SV', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  return `Hola ${data.nombre}, tu reserva para ${data.personas} persona(s) en nuestra ${serviceMap[data.servicio] || data.servicio} el ${dateFormatted} a las ${hourMap[data.hora] || data.hora} ha sido recibida con éxito.`;
}

/**
 * Form submit handler
 */
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!validateAll()) {
    // Scroll to first error
    const firstError = form.querySelector('.error');
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstError.focus();
    }
    return;
  }

  // Simulate submission
  const submitBtn = document.querySelector('#submit-btn');
  submitBtn.disabled = true;
  submitBtn.querySelector('.btn-text').textContent = 'Enviando reserva…';

  // Collect form data
  const formData = {
    nombre:   document.querySelector('#nombre').value.trim(),
    telefono: document.querySelector('#telefono').value.trim(),
    email:    document.querySelector('#email').value.trim(),
    fecha:    document.querySelector('#fecha').value,
    hora:     document.querySelector('#hora').value,
    personas: document.querySelector('#personas').value,
    servicio: document.querySelector('#servicio').value,
    mensaje:  document.querySelector('#mensaje').value.trim(),
  };

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1400));

  // Show success
  form.hidden = true;
  formSuccess.hidden = false;
  successDetail.textContent = buildSuccessMessage(formData);
  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Store in sessionStorage as demo
  try {
    sessionStorage.setItem('lastReserva', JSON.stringify({ ...formData, timestamp: Date.now() }));
  } catch (_) { /* ignore if unavailable */ }
});

/**
 * Nueva reserva button
 */
newReservaBtn?.addEventListener('click', () => {
  form.reset();
  form.hidden = false;
  formSuccess.hidden = true;

  // Reset error states
  Object.keys(validators).forEach(id => setFieldError(id, null));

  // Re-enable submit button
  const submitBtn = document.querySelector('#submit-btn');
  submitBtn.disabled = false;
  submitBtn.querySelector('.btn-text').textContent = 'Confirmar Reserva';

  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* ── SMOOTH ANCHOR SCROLL ───────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h')) || 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── PLATE EMOJI ROTATOR (hero DOM interaction) ─────────── */
const plateEmojis = ['🫓','🍲','🌽','🫘','🌿','🍽️','🥘'];
const plateEmoji  = document.querySelector('.plate-emoji');
const plateLabel  = document.querySelector('.plate-center p');
const plateNames  = [
  'Pupusa de Revuelta',
  'Sopa de Gallina India',
  'Maíz Criollo',
  'Frijoles Negros',
  'Chipilín Fresco',
  'Plato del Día',
  'Yuca con Chicharrón',
];

let plateIndex = 0;
if (plateEmoji) {
  setInterval(() => {
    plateIndex = (plateIndex + 1) % plateEmojis.length;
    plateEmoji.style.transform = 'scale(0) rotate(-20deg)';
    plateEmoji.style.opacity = '0';
    plateLabel.style.opacity = '0';
    setTimeout(() => {
      plateEmoji.textContent = plateEmojis[plateIndex];
      plateLabel.textContent = plateNames[plateIndex];
      plateEmoji.style.transition = 'transform .4s cubic-bezier(0.175,0.885,0.32,1.275), opacity .3s ease';
      plateLabel.style.transition = 'opacity .3s ease .1s';
      plateEmoji.style.transform = 'scale(1) rotate(0deg)';
      plateEmoji.style.opacity = '1';
      plateLabel.style.opacity = '1';
    }, 300);
  }, 2800);
}

/* ── CONSOLE CREDITS ────────────────────────────────────── */
console.log('%c🌽 Sabores de El Salvador', 'font-size:18px;font-weight:bold;color:#D4952A;');
console.log('%cLanding page — Gastronomía Salvadoreña', 'color:#5C3317;');
console.log('%cDesarrollado con HTML · CSS · JavaScript Vanilla', 'color:#8FAF7A;font-size:11px;');
