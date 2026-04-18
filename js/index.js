/* ═══════════════════════════════════════════════════════════
   index.js — Gerard Premium Portfolio v2.0
   ═══════════════════════════════════════════════════════════ */

/* ────────────────────────────────────────────────────────────
   1. TRANSLATIONS (i18n)
   ──────────────────────────────────────────────────────────── */
const translations = {
  es: {
    "nav.about":        "Sobre Mí",
    "nav.skills":       "Skills",
    "nav.projects":     "Proyectos",
    "nav.services":     "Servicios",
    "nav.contact":      "Contacto",

    "hero.available":   "Disponible Para Proyectos",
    "hero.hi":          "Hola, Soy",
    "hero.rolePrefix":  "Full-Stack",
    "hero.desc":        "Construyo Experiencias Digitales De Alto Impacto. Webs Que Convierten Visitas En Clientes, Con Código Limpio Y Diseño Que Impresiona.",
    "hero.cta1":        "Contratar Ahora",
    "hero.cta2":        "Contactar",
    "hero.stat1":       "Proyectos",
    "hero.stat2":       "Años De Exp.",
    "hero.stat3":       "Satisfacción",
    "hero.scroll":      "Scroll",

    "about.tag":         "Sobre Mí",
    "about.title":       "Quién Está Detrás Del Código",
    "about.badgeLaunch": "Launch",
    "about.subtitle":    "Apasionado Por Crear Cosas Que Importan",
    "about.p1":          "Soy Gerard, Desarrollador Web Con Más De 3 Años Construyendo Productos Digitales Que Conectan Marcas Con Personas. Me Especializo En Crear Interfaces Rápidas, Elegantes Y Funcionales.",
    "about.p2":          "Mi Enfoque Combina Diseño UX Intuitivo Con Código Robusto Y Escalable. No Solo Entrego Webs — Entrego Herramientas Que Hacen Crecer Tu Negocio.",
    "about.cta":         "Ver Mis Servicios",

    "skills.tag":   "Habilidades",
    "skills.title": "Mi Stack Tecnológico",
    "skills.sub":   "Herramientas Con Las Que Construyo Productos De Alto Nivel",
    "skill.html":   "Estructura Semántica, Accesible Y Optimizada Para SEO.",
    "skill.css":    "Estilos Modernos, Animaciones Fluidas Y Diseño Responsive.",
    "skill.js":     "Interactividad Avanzada, Lógica De Negocio Y UX Dinámica.",
    "skill.react":  "SPAs Y Componentes Reutilizables Con Performance Optimizada.",
    "skill.node":   "APIs REST, Servidores Escalables Y Back-End Sólido.",
    "skill.db":     "Gestión Eficiente De Datos Relacionales Y No Relacionales.",
    "skill.ux":     "Diseño Centrado En El Usuario. Figma, Wireframes Y Prototipos.",
    "skill.seo":    "Optimización Técnica Para Mejorar Posicionamiento Y Velocidad.",

    "projects.tag":       "Proyectos",
    "projects.title":     "Trabajo Reciente",
    "projects.sub":       "Algunos De Los Proyectos Que He Construido",
    "projects.view":      "Ver Proyecto",
    "projects.more":      "Ver Todos Los Proyectos",
    "projects.p1.title":  "E-Commerce Premium",
    "projects.p1.desc":   "Tienda online completa con carrito, pagos y panel de gestión en tiempo real.",
    "projects.p2.title":  "Dashboard Analytics",
    "projects.p2.desc":   "Panel de analytics con gráficos en tiempo real y reportes automatizados.",
    "projects.p3.title":  "Landing Page Corporativa",
    "projects.p3.desc":   "Landing de alto impacto con animaciones avanzadas y conversión optimizada.",

    "services.tag":        "Servicios",
    "services.title":      "¿Qué Puedo Hacer Por Ti?",
    "services.sub":        "Soluciones Digitales Adaptadas A Cada Necesidad Y Presupuesto",
    "services.popular":    "Más Popular",
    "services.web.title":  "Landing Page Premium",
    "services.web.desc":   "Diseño Único, Animaciones, Formularios, SEO Básico Y Responsive. Lista Para Convertir Visitas En Clientes.",
    "services.web.f1":     "Diseño Personalizado",
    "services.web.f2":     "Mobile-First 100%",
    "services.web.f3":     "Optimizada Para SEO",
    "services.web.f4":     "Entrega En 7 Días",
    "services.ecom.title": "Tienda Online",
    "services.ecom.desc":  "E-Commerce Completo Con Carrito, Pagos Y Panel De Administración. Tu Negocio Disponible 24/7.",
    "services.ecom.f1":    "Carrito + Checkout",
    "services.ecom.f2":    "Panel De Gestión",
    "services.ecom.f3":    "Pasarela De Pago",
    "services.ecom.f4":    "Integración Con Stock",
    "services.app.title":  "Web App / Dashboard",
    "services.app.desc":   "Aplicaciones Web Interactivas, Dashboards De Datos O Herramientas Internas Para Tu Equipo.",
    "services.app.f1":     "React / Node.js",
    "services.app.f2":     "Base De Datos",
    "services.app.f3":     "Autenticación",
    "services.app.f4":     "Dashboard En Tiempo Real",
    "services.cta":        "Solicitar Servicio",

    "request.tag":       "Solicitar Proyecto",
    "request.title":     "Empecemos A Trabajar",
    "request.sub":       "Cuéntame Tu Idea Y Te Respondo En Menos De 24h",
    "form.name":         "Nombre Completo",
    "form.namePh":       "Tu Nombre",
    "form.email":        "Email",
    "form.emailPh":      "tu@email.com",
    "form.type":         "Tipo De Proyecto",
    "form.typePh":       "Selecciona El Tipo",
    "form.t1":           "Landing Page",
    "form.t2":           "Tienda Online",
    "form.t3":           "Web App / Dashboard",
    "form.t4":           "Rediseño De Sitio",
    "form.t5":           "Otro",
    "form.desc":         "Describe Tu Proyecto",
    "form.descPh":       "Cuéntame qué necesitas, tus objetivos, referencias…",
    "form.budget":       "Presupuesto Estimado",
    "form.submit":       "Enviar Solicitud 🚀",
    "form.sending":      "Enviando…",
    "form.successTitle": "¡Solicitud Enviada!",
    "form.successMsg":   "Gracias, Te Responderé En Menos De 24 Horas.",
    "form.errName":      "Por favor ingresa tu nombre.",
    "form.errEmail":     "Por favor ingresa un email válido.",
    "form.errType":      "Por favor selecciona un tipo de proyecto.",
    "form.errDesc":      "Por favor describe tu proyecto (mínimo 10 caracteres).",
    "form.errBudget":    "Por favor selecciona un presupuesto.",

    "contact.tag":      "Contacto",
    "contact.title":    "Hablemos Directamente",
    "contact.sub":      "Elige Cómo Prefieres Contactarme",
    "contact.telegram": "Respuesta Rápida Y Eficiente",
    "contact.whatsapp": "Soporte Y Consultas",
    "contact.email":    "gt9362662@gmail.com",

    "footer.desc":     "Construyo Experiencias Digitales Que Impulsan Negocios. Código Limpio, Diseño Premium.",
    "footer.nav":      "Navegación",
    "footer.services": "Servicios",
    "footer.request":  "Solicitar Proyecto",
    "footer.s1":       "Landing Page",
    "footer.s2":       "Tienda Online",
    "footer.s3":       "Web App",
    "footer.s4":       "Rediseño",
    "footer.rights":   "Todos Los Derechos Reservados.",
    "footer.made":     "Diseñado Y Desarrollado Con 💙 Por Gerard",
  },

  en: {
    "nav.about":        "About",
    "nav.skills":       "Skills",
    "nav.projects":     "Projects",
    "nav.services":     "Services",
    "nav.contact":      "Contact",

    "hero.available":   "Available for projects",
    "hero.hi":          "Hi, I'm",
    "hero.rolePrefix":  "Full-Stack",
    "hero.desc":        "I build high-impact digital experiences. Websites that turn visitors into clients — with clean code and impressive design.",
    "hero.cta1":        "Hire me now",
    "hero.cta2":        "Get in touch",
    "hero.stat1":       "Projects",
    "hero.stat2":       "Yrs of exp.",
    "hero.stat3":       "Satisfaction",
    "hero.scroll":      "Scroll",

    "about.tag":         "About",
    "about.title":       "Who's behind the code",
    "about.badgeLaunch": "Launch",
    "about.subtitle":    "Passionate about building things that matter",
    "about.p1":          "I'm Gerard, a web developer with 3+ years building digital products that connect brands with people. I specialize in fast, elegant, and functional interfaces.",
    "about.p2":          "My approach blends intuitive UX design with robust, scalable code. I don't just deliver websites — I deliver tools that grow your business.",
    "about.cta":         "View my services",

    "skills.tag":   "Skills",
    "skills.title": "My tech stack",
    "skills.sub":   "Tools I use to build top-tier products",
    "skill.html":   "Semantic, accessible structure optimized for SEO.",
    "skill.css":    "Modern styles, smooth animations and responsive design.",
    "skill.js":     "Advanced interactivity, business logic and dynamic UX.",
    "skill.react":  "SPAs and reusable components with optimized performance.",
    "skill.node":   "REST APIs, scalable servers and solid back-end.",
    "skill.db":     "Efficient management of relational and non-relational data.",
    "skill.ux":     "User-centered design. Figma, wireframes and prototypes.",
    "skill.seo":    "Technical optimization to improve ranking and speed.",

    "projects.tag":       "Projects",
    "projects.title":     "Recent work",
    "projects.sub":       "Some of the projects I've built",
    "projects.view":      "View project",
    "projects.more":      "View all projects",
    "projects.p1.title":  "Premium E-Commerce",
    "projects.p1.desc":   "Full online store with cart, payments and real-time admin panel.",
    "projects.p2.title":  "Analytics Dashboard",
    "projects.p2.desc":   "Analytics panel with real-time charts and automated reporting.",
    "projects.p3.title":  "Corporate Landing Page",
    "projects.p3.desc":   "High-impact landing with advanced animations and optimized conversion.",

    "services.tag":        "Services",
    "services.title":      "What can I do for you?",
    "services.sub":        "Digital solutions tailored to every need and budget",
    "services.popular":    "Most popular",
    "services.web.title":  "Premium Landing Page",
    "services.web.desc":   "Unique design, animations, forms, basic SEO and responsive. Ready to convert visits into clients.",
    "services.web.f1":     "Custom design",
    "services.web.f2":     "100% Mobile-first",
    "services.web.f3":     "SEO optimized",
    "services.web.f4":     "7-day delivery",
    "services.ecom.title": "Online Store",
    "services.ecom.desc":  "Full e-commerce with cart, payments and admin panel. Your business available 24/7.",
    "services.ecom.f1":    "Cart + checkout",
    "services.ecom.f2":    "Admin panel",
    "services.ecom.f3":    "Payment gateway",
    "services.ecom.f4":    "Stock integration",
    "services.app.title":  "Web App / Dashboard",
    "services.app.desc":   "Interactive web apps, data dashboards or internal tools for your team.",
    "services.app.f1":     "React / Node.js",
    "services.app.f2":     "Database",
    "services.app.f3":     "Authentication",
    "services.app.f4":     "Real-time dashboard",
    "services.cta":        "Request service",

    "request.tag":       "Request project",
    "request.title":     "Let's start working",
    "request.sub":       "Tell me your idea and I'll reply within 24h",
    "form.name":         "Full name",
    "form.namePh":       "Your name",
    "form.email":        "Email",
    "form.emailPh":      "you@email.com",
    "form.type":         "Project type",
    "form.typePh":       "Select type",
    "form.t1":           "Landing Page",
    "form.t2":           "Online Store",
    "form.t3":           "Web App / Dashboard",
    "form.t4":           "Website redesign",
    "form.t5":           "Other",
    "form.desc":         "Describe your project",
    "form.descPh":       "Tell me what you need, your goals, references…",
    "form.budget":       "Estimated budget",
    "form.submit":       "Send request 🚀",
    "form.sending":      "Sending…",
    "form.successTitle": "Request sent!",
    "form.successMsg":   "Thanks! I'll get back to you within 24 hours.",
    "form.errName":      "Please enter your name.",
    "form.errEmail":     "Please enter a valid email.",
    "form.errType":      "Please select a project type.",
    "form.errDesc":      "Please describe your project (minimum 10 characters).",
    "form.errBudget":    "Please select a budget.",

    "contact.tag":      "Contact",
    "contact.title":    "Let's talk directly",
    "contact.sub":      "Choose how you prefer to reach me",
    "contact.telegram": "Quick reply",
    "contact.whatsapp": "Support & inquiries",
    "contact.email":    "gt9362662@gmail.com",

    "footer.desc":     "I build digital experiences that drive businesses. Clean code, premium design.",
    "footer.nav":      "Navigation",
    "footer.services": "Services",
    "footer.request":  "Request project",
    "footer.s1":       "Landing Page",
    "footer.s2":       "Online Store",
    "footer.s3":       "Web App",
    "footer.s4":       "Redesign",
    "footer.rights":   "All rights reserved.",
    "footer.made":     "Designed and developed with 💙 by Gerard",
  }
};

/* ────────────────────────────────────────────────────────────
   2. STATE
   ──────────────────────────────────────────────────────────── */
let currentLang  = localStorage.getItem('gerard-lang')  || 'es';
let currentTheme = localStorage.getItem('gerard-theme') || 'dark';

/* ────────────────────────────────────────────────────────────
   3. PARTICLES CANVAS
   ──────────────────────────────────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  const PARTICLE_COUNT = window.innerWidth < 768 ? 45 : 90;
  const BLUE = { r: 37, g: 99, b: 235 };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.5 + 0.3,
      alpha: Math.random() * 0.5 + 0.1,
      pulsePhase: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.008,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
  }

  let mouseX = -9999, mouseY = -9999;
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  let animId;
  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach((p, i) => {
      // Drift
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around
      if (p.x < -5) p.x = W + 5;
      if (p.x > W + 5) p.x = -5;
      if (p.y < -5) p.y = H + 5;
      if (p.y > H + 5) p.y = -5;

      // Pulse alpha
      const pulse = Math.sin(Date.now() * p.pulseSpeed + p.pulsePhase) * 0.15;
      const alpha = Math.max(0.05, p.alpha + pulse);

      // Mouse repulsion (subtle)
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        const force = (100 - dist) / 100 * 0.4;
        p.x += (dx / dist) * force;
        p.y += (dy / dist) * force;
      }

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${BLUE.r},${BLUE.g},${BLUE.b},${alpha})`;
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const cx = p.x - q.x;
        const cy = p.y - q.y;
        const d  = Math.sqrt(cx * cx + cy * cy);
        if (d < 130) {
          const lineAlpha = (1 - d / 130) * 0.12;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${BLUE.r},${BLUE.g},${BLUE.b},${lineAlpha})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    });

    animId = requestAnimationFrame(draw);
  }

  init();
  draw();

  window.addEventListener('resize', () => {
    cancelAnimationFrame(animId);
    init();
    draw();
  }, { passive: true });
})();

/* ────────────────────────────────────────────────────────────
   4. LOADER
   ──────────────────────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.querySelectorAll('#hero .reveal-fade, #hero .reveal-up').forEach(el => {
      el.classList.add('revealed');
    });
    // Start counter animation after loader
    animateHeroCounters();
  }, 2000);
});

/* ────────────────────────────────────────────────────────────
   5. THEME TOGGLE
   ──────────────────────────────────────────────────────────── */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('gerard-theme', theme);
  currentTheme = theme;
}

const themeToggleBtn = document.getElementById('themeToggle');
if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
}
applyTheme(currentTheme);

/* ────────────────────────────────────────────────────────────
   6. LANGUAGE TOGGLE
   ──────────────────────────────────────────────────────────── */
function applyLang(lang) {
  document.documentElement.setAttribute('data-lang', lang);
  localStorage.setItem('gerard-lang', lang);
  currentLang = lang;

  const t = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (t[key] !== undefined) el.setAttribute('placeholder', t[key]);
  });

  const flag  = document.getElementById('langFlag');
  const label = document.getElementById('langLabel');
  if (flag)  flag.textContent  = lang === 'es' ? '🇪🇸' : '🇺🇸';
  if (label) label.textContent = lang === 'es' ? 'ES'   : 'EN';
}

const langToggleBtn = document.getElementById('langToggle');
if (langToggleBtn) {
  langToggleBtn.addEventListener('click', () => {
    applyLang(currentLang === 'es' ? 'en' : 'es');
  });
}
applyLang(currentLang);

/* ────────────────────────────────────────────────────────────
   7. REAL-TIME CLOCK
   ──────────────────────────────────────────────────────────── */
function updateClock() {
  const el = document.getElementById('navClock');
  if (!el) return;
  const now  = new Date();
  const opts = { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true };
  el.textContent = now.toLocaleTimeString('en-US', opts);
}
updateClock();
setInterval(updateClock, 1000);

/* ────────────────────────────────────────────────────────────
   8. NAVBAR SCROLL
   ──────────────────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ────────────────────────────────────────────────────────────
   9. HAMBURGER / MOBILE MENU
   ──────────────────────────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && mobileMenu.classList.contains('open')) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
  });
}

/* ────────────────────────────────────────────────────────────
   10. CUSTOM CURSOR
   ──────────────────────────────────────────────────────────── */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');

if (dot && ring && window.matchMedia('(pointer: fine)').matches) {
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  (function animateCursor() {
    ringX += (mouseX - ringX) * 0.1;
    ringY += (mouseY - ringY) * 0.1;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateCursor);
  })();

  const interactors = 'a, button, .skill-card, .service-card, .contact-card, .project-card, .budget-opt, input, textarea, select, label, .pill, .tech-pill';

  document.querySelectorAll(interactors).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });

  // Hide cursor on page leave
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
}

/* ────────────────────────────────────────────────────────────
   11. SCROLL REVEAL
   ──────────────────────────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal-fade, .reveal-up, .reveal-left, .reveal-right').forEach(el => {
  if (!el.closest('#hero')) revealObserver.observe(el);
});

/* ────────────────────────────────────────────────────────────
   12. SKILL BAR ANIMATION
   ──────────────────────────────────────────────────────────── */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('bar-animated');
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => {
  skillObserver.observe(card);
});

/* ────────────────────────────────────────────────────────────
   13. HERO COUNTER ANIMATION
   ──────────────────────────────────────────────────────────── */
function animateCounter(el, target, duration) {
  let start = 0;
  const step = 16;
  const increments = Math.ceil(duration / step);
  const inc = target / increments;
  let current = 0;
  const timer = setInterval(() => {
    current += inc;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.round(current);
  }, step);
}

function animateHeroCounters() {
  document.querySelectorAll('.stat-num[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    animateCounter(el, target, 1200);
  });
}

/* ────────────────────────────────────────────────────────────
   14. RIPPLE EFFECT
   ──────────────────────────────────────────────────────────── */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect   = this.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);
    const x      = e.clientX - rect.left - size / 2;
    const y      = e.clientY - rect.top  - size / 2;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

/* ────────────────────────────────────────────────────────────
   15. ROLE TYPEWRITER
   ──────────────────────────────────────────────────────────── */
const roles = {
  es: ['Developer', 'Diseñador Web', 'Freelancer', 'Creativo Digital', 'Problem Solver'],
  en: ['Developer', 'Web Designer',  'Freelancer', 'Digital Creator',  'Problem Solver'],
};

let roleIndex  = 0;
let charIndex  = 0;
let isDeleting = false;
const roleEl   = document.getElementById('roleAnimated');

function typeRole() {
  if (!roleEl) return;
  const list    = roles[currentLang];
  const current = list[roleIndex % list.length];

  if (!isDeleting) {
    charIndex++;
    roleEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeRole, 2000);
      return;
    }
  } else {
    charIndex--;
    roleEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex++;
    }
  }

  setTimeout(typeRole, isDeleting ? 45 : 85);
}

setTimeout(typeRole, 2200);

/* ────────────────────────────────────────────────────────────
   16. SCROLL TO TOP
   ──────────────────────────────────────────────────────────── */
const scrollTopBtn = document.getElementById('scrollTop');

if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ────────────────────────────────────────────────────────────
   17. SMOOTH SCROLL
   ──────────────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href   = this.getAttribute('href');
    const target = document.querySelector(href);
    if (target && href !== '#') {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ────────────────────────────────────────────────────────────
   18. FORM VALIDATION & SUBMISSION
   ──────────────────────────────────────────────────────────── */
const form        = document.getElementById('projectForm');
const submitBtn   = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

function getT(key) {
  return (translations[currentLang] && translations[currentLang][key]) || key;
}

function showErr(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function clearErrs() {
  ['fnameErr', 'femailErr', 'ftypeErr', 'fdescErr', 'fbudgetErr'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
}

function validateForm() {
  let valid   = true;
  clearErrs();

  const name   = document.getElementById('fname')  ?.value.trim()  || '';
  const email  = document.getElementById('femail') ?.value.trim()  || '';
  const type   = document.getElementById('ftype')  ?.value         || '';
  const desc   = document.getElementById('fdesc')  ?.value.trim()  || '';
  const budget = document.querySelector('input[name="budget"]:checked');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name)                       { showErr('fnameErr',  getT('form.errName'));   valid = false; }
  if (!email || !emailRe.test(email)) { showErr('femailErr', getT('form.errEmail'));  valid = false; }
  if (!type)                       { showErr('ftypeErr',  getT('form.errType'));   valid = false; }
  if (!desc || desc.length < 10)   { showErr('fdescErr',  getT('form.errDesc'));   valid = false; }
  if (!budget)                     { showErr('fbudgetErr',getT('form.errBudget')); valid = false; }

  return valid;
}

if (form) {
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    if (!validateForm()) return;

    const submitText    = submitBtn.querySelector('.submit-text');
    const submitLoading = submitBtn.querySelector('.submit-loading');
    submitText.style.display    = 'none';
    submitLoading.style.display = 'inline-flex';
    submitBtn.disabled = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body:   new FormData(form),
        headers: { 'Accept': 'application/json' },
      });

      if (res.ok) {
        form.style.display        = 'none';
        formSuccess.style.display = 'block';
      } else {
        throw new Error('server');
      }
    } catch {
      submitText.style.display    = 'inline';
      submitLoading.style.display = 'none';
      submitBtn.disabled = false;
      alert(currentLang === 'es'
        ? 'Error al enviar. Intenta de nuevo o contáctame por Telegram.'
        : 'Error sending. Please try again or contact me via Telegram.');
    }
  });

  // Live validation
  ['fname', 'femail', 'ftype', 'fdesc'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        const errEl = document.getElementById(id + 'Err');
        if (errEl && errEl.textContent) validateForm();
      });
    }
  });
}

/* ────────────────────────────────────────────────────────────
   19. FOOTER YEAR
   ──────────────────────────────────────────────────────────── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ────────────────────────────────────────────────────────────
   20. ACTIVE NAV LINK
   ──────────────────────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a, .mobile-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active-link'));
      document.querySelectorAll(`a[href="#${entry.target.id}"]`)
        .forEach(l => l.classList.add('active-link'));
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionObserver.observe(s));

/* ────────────────────────────────────────────────────────────
   21. SKILL CARD GLOW TRACK
   ──────────────────────────────────────────────────────────── */
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
    const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
    const glow = this.querySelector('.skill-glow');
    if (glow) {
      glow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(37,99,235,0.14) 0%, transparent 60%)`;
    }
  });
});

/* ────────────────────────────────────────────────────────────
   22. SERVICE CARD TILT
   ──────────────────────────────────────────────────────────── */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect  = this.getBoundingClientRect();
    const xMid  = rect.left + rect.width  / 2;
    const yMid  = rect.top  + rect.height / 2;
    const rotX  = ((e.clientY - yMid) / (rect.height / 2) * -5).toFixed(2);
    const rotY  = ((e.clientX - xMid) / (rect.width  / 2) *  5).toFixed(2);
    this.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-5px)`;
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

/* ────────────────────────────────────────────────────────────
   23. PROJECT CARD TILT
   ──────────────────────────────────────────────────────────── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const xMid = rect.left + rect.width  / 2;
    const yMid = rect.top  + rect.height / 2;
    const rotX = ((e.clientY - yMid) / (rect.height / 2) * -4).toFixed(2);
    const rotY = ((e.clientX - xMid) / (rect.width  / 2) *  4).toFixed(2);
    this.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-5px)`;
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

/* ────────────────────────────────────────────────────────────
   24. CURSOR CURSOR ALWAYS NONE ON BUTTONS
   ──────────────────────────────────────────────────────────── */
const cursorStyle = document.createElement('style');
cursorStyle.textContent = `
  .btn, a, button, label, select, input { cursor: none; }
  @media (pointer: coarse) { .btn, a, button, label, select, input { cursor: pointer; } }
`;
document.head.appendChild(cursorStyle);

/* ────────────────────────────────────────────────────────────
   25. CONSOLE BRANDING
   ──────────────────────────────────────────────────────────── */
console.log(
  '%c⚡ Gerard Dev Portfolio v2.0\n%cBuilt with passion & blue code\n%cAvailable for freelance projects',
  'font-size:16px;font-weight:bold;color:#3b82f6;',
  'font-size:12px;color:#64748b;',
  'font-size:12px;color:#10b981;',
);