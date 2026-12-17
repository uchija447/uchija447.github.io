// Language switch. English lives in the HTML; this file holds the Spanish strings.
// Elements opt in with data-i18n="key" (text) or data-i18n-attr="attr:key;attr:key".
(function () {
  var es = {
    'meta.title': 'Victor Young · Desarrollador de soluciones de IA',
    'meta.description': 'Victor Young crea herramientas, automatizaciones e integraciones con IA para equipos pequeños. Desde Panamá, en remoto.',

    'nav.home': 'Victor Young, inicio',
    'nav.label': 'Principal',
    'nav.language': 'Idioma',
    'nav.work': 'Proyectos',
    'nav.experience': 'Experiencia',

    'cta.contact': 'Contáctame',
    'cta.work': 'Ver mi trabajo',

    'hero.meta': 'Agentes de IA, automatización e integraciones',
    'hero.title': 'Desarrollador de soluciones de IA',
    'hero.lead': 'Creo herramientas, automatizaciones e integraciones con IA que le quitan trabajo repetitivo a equipos pequeños.',

    'facts.focus': 'Enfoque',
    'facts.focusValue': 'Agentes de IA y automatización de procesos',
    'facts.location': 'Ubicación',
    'facts.locationValue': 'Panamá, remoto',
    'facts.availability': 'Disponibilidad',
    'facts.availabilityValue': 'Abierto a nuevas oportunidades',
    'facts.experience': 'Experiencia',
    'facts.experienceValue': '5 años en TI',
    'facts.agents': 'Agentes de código con IA',

    'work.title': 'Proyectos destacados',

    'glance.alt': 'Vista general de Glance en macOS: ventanas abiertas en una cuadrícula estable, con el número de escritorio arriba a la izquierda. El contenido de las ventanas está difuminado por privacidad.',
    'glance.body': 'Un reemplazo nativo de Mission Control para macOS. La app de pago que usaba era lenta y desordenada, así que construí la mía.',
    'glance.p1': 'Se abre con el gesto de cuatro dedos, usando el framework privado de multitouch',
    'glance.p2': 'Cambia de ventana al instante, sin animación',
    'glance.p3': 'Mantiene un orden de ventanas estable que solo cambia cuando las arrastras',
    'glance.p4': 'Suma herramientas: capturas al portapapeles, evitar la suspensión y salir al cerrar',
    'glance.source': 'Código en GitHub',

    'members.title': 'Plataforma de socios',
    'members.body': 'Una aplicación web para socios y apps en Flutter para Android e iOS, con base de datos SQL. Desarrollada mientras lideraba TI en SSYC.',
    'remote.title': 'Oficina remota segura',
    'remote.body': 'Acceso por escritorio remoto con Active Directory, unidades compartidas y permisos de mínimo privilegio para una clínica veterinaria.',

    'exp.title': 'Experiencia',
    'exp.mr.when': 'feb 2025 - actualidad',
    'exp.mr.role': 'Desarrollador de soluciones de IA',
    'exp.mr.where': 'Servicios M&R Commerce, freelance, remoto',
    'exp.mr.body': 'Mantengo y mejoro el sitio web del negocio, y desarrollo pequeñas funciones y scripts con IA usando agentes de código.',
    'exp.ssyc.when': 'may 2024 - ene 2025',
    'exp.ssyc.role': 'Líder de TI y desarrollador de software',
    'exp.ssyc.body': 'Lideré el soporte de TI y la atención de incidentes, y desarrollé la web de socios y sus apps móviles.',
    'exp.vet.when': 'dic 2022 - oct 2026',
    'exp.vet.role': 'Servicios de TI freelance',
    'exp.vet.where': 'Centro Veterinario Panamá, remoto',
    'exp.vet.body': 'Mantuve Windows Server 2019, el hardware y la red interna, y configuré un acceso remoto seguro.',
    'exp.suq.when': 'dic 2021 - may 2024',
    'exp.suq.role': 'Líder de TI',
    'exp.suq.body': 'Único responsable de TI y sistemas: infraestructura, inventario, mantenimiento de equipos y soporte diario.',

    'contact.title': '¿Tienes un proceso que te consume horas cada semana?',
    'contact.body': 'Cuéntamelo. Te diré con honestidad si vale la pena automatizarlo o usar IA.',

    'footer.note': 'Hecho con agentes de código con IA, dirigido y revisado por mí.'
  };

  var root = document.documentElement;
  var desc = document.querySelector('meta[name="description"]');
  var texts = document.querySelectorAll('[data-i18n]');
  var attrs = document.querySelectorAll('[data-i18n-attr]');
  var en = { 'meta.title': document.title, 'meta.description': desc ? desc.content : '' };

  // Remember the English that ships in the HTML so switching back needs no second dictionary.
  texts.forEach(function (el) { en[el.dataset.i18n] = el.textContent; });
  attrs.forEach(function (el) {
    el.dataset.i18nAttr.split(';').forEach(function (pair) {
      var p = pair.split(':');
      en[p[1]] = el.getAttribute(p[0]);
    });
  });

  function apply(lang) {
    var dict = lang === 'es' ? es : en;
    var t = function (key) { return dict[key] != null ? dict[key] : en[key]; };
    texts.forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    attrs.forEach(function (el) {
      el.dataset.i18nAttr.split(';').forEach(function (pair) {
        var p = pair.split(':');
        el.setAttribute(p[0], t(p[1]));
      });
    });
    document.title = t('meta.title');
    if (desc) desc.content = t('meta.description');
    root.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var initial = saved || ((navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  if (initial !== 'en') apply(initial);

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.dataset.lang);
      try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
    });
  });
})();
