/* ══════════════════════════════════════
   PSG Academy Uruguay — i18n.js
   Selector de idioma ES (base) / EN.

   Cómo funciona:
   · El HTML está escrito en ESPAÑOL (idioma base).
   · Cada texto traducible lleva data-i18n="clave"
     (y data-i18n-ph="clave" para los placeholders).
   · Aquí abajo solo se define la versión EN de cada clave.
   · Al elegir "ES" se restaura el texto original del HTML;
     al elegir "EN" se aplica la traducción de este archivo.

   Para AGREGAR/EDITAR una traducción:
     1. Poné data-i18n="mi.clave" en el HTML (texto en español).
     2. Agregá  'mi.clave': 'English text'  en el objeto EN de abajo.
   ══════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Diccionario: versión en INGLÉS de cada clave ── */
  const EN = {
    'skip': 'Skip to content',

    /* NAV / CTA */
    'nav.inicio': 'Home',
    'nav.metodologia': 'Methodology',
    'nav.programas': 'Programs',
    'nav.sponsors': 'Sponsors',
    'nav.videos': 'Videos',
    'nav.contacto': 'Contact',
    'cta.inscribite': 'Register',

    /* HERO */
    'hero.tagline': 'Official Paris Saint-Germain football school in Uruguay',
    'hero.programas': 'View programs',

    /* METODOLOGÍA */
    'met.eyebrow': 'Our philosophy',
    'met.title': 'Methodology',
    'met.body': 'PSG Academy Uruguay is the official Paris Saint-Germain football school. We develop grassroots players using the club’s own methodology, delivered by certified coaches with European experience right here in Uruguay.',
    'met.li1': 'Athletes aged 4 to 17',
    'met.li2': "Boys', girls' and mixed groups",
    'met.li3': 'Exclusive Paris Saint-Germain methodology',
    'met.li4': 'Coaches arriving from France',
    'met.li5': 'Worldwide network of PSG academies',
    'met.cta': 'Join our team',
    'met.videotag': 'See how we train',

    /* PROGRAMAS */
    'prog.eyebrow': 'Our programs',
    'prog.title': 'A journey of growth<br>and opportunity',
    'prog.body': 'From the first touch of the ball to international competition, we support every player at each stage of their development.',
    'prog.badge.age': 'Ages 6 to 17',
    'prog.consult': 'Ask about this program',
    'prog.inscribite': 'Register now',

    'prog.campus.name': 'Campus',
    'prog.campus.date': 'December 2026',
    'prog.campus.venue': 'Los Nogales · Montevideo',
    'prog.campus.f1': 'Intensive summer campus',
    'prog.campus.f2': 'Training with the official PSG methodology',
    'prog.campus.f3': 'Coaches arriving from France',
    'prog.campus.f4': 'Official PSG kit included',
    'prog.campus.f5': 'Exclusive club content',

    'prog.anual.name': 'Annual Academy',
    'prog.anual.date': 'From February 2027',
    'prog.anual.venue': 'Parque Palermo · Montevideo',
    'prog.anual.f1': 'Year-round continuous development program',
    'prog.anual.f2': 'Weekly training with the PSG approach',
    'prog.anual.f3': 'Regional competitions and friendlies',
    'prog.anual.f4': 'PSG Academy Cup Brazil',
    'prog.anual.f5': 'PSG Academy World Cup',

    /* STATS */
    'stat.paises': 'Countries with an Academy',
    'stat.edad': 'Years of age',
    'stat.club': 'Club in France',
    'stat.metodo': 'Official methodology',

    /* SPONSORS */
    'sponsors.eyebrow': 'Those who support us',
    'sponsors.title': 'Official Sponsors',
    'sponsors.note': 'Want to support the next generation?',
    'sponsors.link': 'Become a sponsor',

    /* VIDEOS */
    'videos.eyebrow': 'Testimonials',
    'videos.title': 'Videos &amp; Testimonials',
    'videos.watch': 'Watch video',
    'videos.cap1': 'PSG Academy Uruguay opening',
    'videos.cap2': 'PSG Academy World Cup 2025',
    'videos.cap3': 'The PSG Academy experience',
    'videos.channel': 'Visit our channel',

    /* CONTACTO */
    'contact.eyebrow': 'Contact',
    'contact.title': 'Get in touch with the Academy',
    'contact.body': 'Choose the channel you prefer: fill out the form and our team will get back to you, or message us directly on WhatsApp.',

    'contact.form.title': 'Send us your inquiry',
    'contact.form.sub': 'All fields are required.',
    'contact.form.nombre': 'Name',
    'contact.form.nombre.ph': 'Your first and last name',
    'contact.form.email': 'Email',
    'contact.form.email.ph': 'you@email.com',
    'contact.form.asunto': 'Subject',
    'contact.form.asunto.ph': 'E.g.: Inquiry about the summer Campus',
    'contact.form.mensaje': 'Inquiry / Message',
    'contact.form.mensaje.ph': 'Tell us the player’s age, the program you’re interested in and your question…',
    'contact.form.submit': 'Send inquiry',
    'contact.form.success': '✓ Your inquiry was sent successfully. Our team will get in touch with you.',

    'contact.wa.title': 'WhatsApp support',
    'contact.wa.body': 'Message us directly and chat with the Academy team about programs, venues and registration.',
    'contact.wa.btn': 'Open WhatsApp',

    'contact.info.title': 'Information',
    'contact.info.sedes': 'Venues in Montevideo',
    'contact.info.sedes.sub': 'Los Nogales · Parque Palermo',
    'contact.info.red': 'Worldwide PSG Academy network',
    'contact.info.red.sub': 'Official Paris Saint-Germain program',
    'contact.info.edad': 'Players aged 4 to 17',
    'contact.info.edad.sub': "Boys', girls' and mixed categories",

    /* FOOTER */
    'footer.desc': 'Official Paris Saint-Germain football school in Uruguay.<br>We develop players aged 4 to 17 with European methodology and a champion’s mindset.',
    'footer.venues': '<strong>Los Nogales</strong> · Campus Dec. 2026<br><strong>Parque Palermo</strong> · Annual Academy Feb. 2027',
    'footer.links': 'Useful links',
    'footer.redes': 'Social media',
    'footer.copy': '© 2026 PSG Academy Uruguay · Paris Saint-Germain · All rights reserved',
  };

  /* Etiquetas <html lang> y meta description por idioma */
  const META = {
    es: {
      lang: 'es',
      desc: 'PSG Academy Uruguay — Escuela de fútbol oficial del Paris Saint-Germain. Formamos jugadores de 4 a 17 años con metodología europea.',
    },
    en: {
      lang: 'en',
      desc: 'PSG Academy Uruguay — Official Paris Saint-Germain football school. We develop players aged 4 to 17 with European methodology.',
    },
  };

  const STORAGE_KEY = 'psg-lang';

  /* Guardamos el texto ORIGINAL en español la primera vez */
  let esSnapshot = null;

  function snapshotSpanish() {
    esSnapshot = { text: {}, ph: {} };
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (!(key in esSnapshot.text)) esSnapshot.text[key] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (!(key in esSnapshot.ph)) esSnapshot.ph[key] = el.getAttribute('placeholder') || '';
    });
  }

  function applyLang(lang) {
    const toEN = lang === 'en';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (toEN) {
        if (key in EN) el.innerHTML = EN[key];
      } else if (esSnapshot && key in esSnapshot.text) {
        el.innerHTML = esSnapshot.text[key];
      }
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (toEN) {
        if (key in EN) el.setAttribute('placeholder', EN[key]);
      } else if (esSnapshot && key in esSnapshot.ph) {
        el.setAttribute('placeholder', esSnapshot.ph[key]);
      }
    });

    /* <html lang> + meta description */
    const meta = META[lang] || META.es;
    document.documentElement.setAttribute('lang', meta.lang);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.desc);

    /* Estado visual de los botones del selector */
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* sin storage: igual funciona en la sesión */ }
  }

  function init() {
    snapshotSpanish();

    let saved = 'es';
    try { saved = localStorage.getItem(STORAGE_KEY) || 'es'; } catch (e) { saved = 'es'; }
    if (saved !== 'en') saved = 'es';

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
    });

    applyLang(saved);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
