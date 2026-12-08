/*
 * Asistente Xlerion â€” widget embebible (vanilla JS, sin dependencias).
 *
 * Siempre visible. Si /api/chat-proxy.php?health=1 responde { enabled: true }
 * el chat funciona contra el proxy; si no, el panel muestra el protocolo de
 * respaldo con contacto directo y la informacion basica de servicios.
 *
 * Se llama al archivo PHP directo, no a /api/chat: la regla de reescritura
 * del .htaccess no se aplica en todos los servidores (LiteSpeed del hosting
 * devuelve 404 a las rutas /api/<sin extension>) y el proxy es el endpoint.
 *
 * Privacidad (Ley 1581 de 2012 / Decreto 1377 de 2013): el usuario acepta el
 * aviso antes de la primera consulta; el proxy no guarda el texto, solo un
 * hash tecnico para auditoria.
 */
(function () {
  'use strict';

  var ENDPOINT = '/api/chat-proxy.php';
  var CONSENT_VERSION = '2026-11';
  var CONSENT_KEY = 'xlerion_chat_consent';
  var PRIVACY_URL = '/legal/privacidad';
  var MAX_HISTORY = 6;

  var history = [];
  var busy = false;
  var live = null;
  var fallbackShown = false;

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* modo privado: la sesion vive en memoria */
    }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function mount() {
    if (document.getElementById('xlerion-chat-root')) return;

    var host = document.createElement('div');
    host.id = 'xlerion-chat-root';
    document.body.appendChild(host);

    var root = host.attachShadow({ mode: 'open' });

    var style = document.createElement('style');
    style.textContent = [
      "@import url('https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700&display=swap');",
      ':host{all:initial}',
      '.fab{position:fixed;right:20px;bottom:20px;z-index:2147483000;display:flex;align-items:center;justify-content:center;width:58px;height:58px;border:0;border-radius:50%;cursor:pointer;background:radial-gradient(circle at 50% 50%,#070710 0 58%,transparent 59%),linear-gradient(135deg,#00e9fa,#7c3aed);box-shadow:0 10px 30px rgba(0,233,250,.35)}',
      'input{cursor:text}',
      '.fab-icon{width:32px;height:32px;object-fit:contain;display:block}',
      '.fab:focus-visible{outline:2px solid #00e9fa;outline-offset:3px}',
      '.panel{position:fixed;right:20px;bottom:88px;z-index:2147483000;display:none;flex-direction:column;width:min(380px,calc(100vw - 40px));height:min(560px,calc(100vh - 120px));border-radius:16px;background:#0a0a12;color:#e8eaf2;border:1px solid rgba(0,233,250,.25);overflow:hidden;font:14px/1.5 \'Noto Sans\',\'Segoe UI\',system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.55);overscroll-behavior:contain;cursor:auto}',
      '.panel.open{display:flex}',
      'header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:14px 16px;background:linear-gradient(135deg,rgba(0,233,250,.14),rgba(10,18,24,.0) 55%), linear-gradient(180deg,#121a21,#0d1419);border-bottom:1px solid rgba(0,233,250,.14)}',
      'header strong{display:block;font-size:14px;letter-spacing:.04em;color:#f4fbfc}',
      'header small{color:#8fb7bd;font-size:11px}',
      '.close{border:0;background:transparent;color:#9aa3b2;font-size:20px;line-height:1;cursor:pointer;padding:0 2px}',
      'a,button{cursor:pointer}',
      '.close:hover{color:#e8eaf2}',
      '.log{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:14px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin;scrollbar-color:#00e9fa #12121d}',
      '.log::-webkit-scrollbar{width:10px}',
      '.log::-webkit-scrollbar-track{background:#12121d;border-radius:8px}',
      '.log::-webkit-scrollbar-thumb{background:#2a7f8a;border-radius:8px;border:2px solid #12121d}',
      '.log::-webkit-scrollbar-thumb:hover{background:#00e9fa}',
      '.msg{max-width:86%;padding:10px 12px;border-radius:12px;white-space:pre-wrap;word-wrap:break-word}',
      '.msg.bot{align-self:flex-start;background:#111920;border:1px solid rgba(0,233,250,.10)}',
      '.msg.user{align-self:flex-end;background:rgba(0,233,250,.14);border:1px solid rgba(0,233,250,.28)}',
      '.meta{font-size:11px;color:#8a93a5;margin-top:8px;white-space:normal}',
      '.meta a{color:#00e9fa;text-decoration:none;margin-right:6px}',
      '.msg p{margin:0 0 8px}',
      '.msg p:last-child{margin:0}',
      '.msg .sec{display:block;font-weight:600;color:#e8eaf2;margin:10px 0 6px}',
      '.msg ul{margin:0 0 8px 18px;padding:0}',
      '.msg li{margin:0 0 6px}',
      '.msg a{color:#00e9fa}',
      '.gate{padding:14px;border-top:1px solid rgba(255,255,255,.08);background:#0d0d17}',
      '.gate p{margin:0 0 10px;font-size:12px;color:#c3c9d6}',
      '.gate a{color:#00e9fa}',
      '.row{display:flex;gap:8px}',
      '.row[hidden]{display:none}',
      'input{flex:1;min-width:0;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:#070710;color:#e8eaf2;font:inherit}',
      'input:focus{outline:2px solid rgba(0,233,250,.45);outline-offset:1px}',
      'button.primary{padding:10px 14px;border:0;border-radius:10px;cursor:pointer;font-weight:700;color:#071013;background:linear-gradient(135deg,#00e9fa,#67f3ff);box-shadow:0 6px 18px rgba(0,233,250,.18)}',
      'button.primary[disabled]{opacity:.45;cursor:not-allowed}',
      '.foot{padding:0 14px 10px;font-size:10px;color:#6f7889;margin:0}',
      '.foot[hidden]{display:none}',
      '[hidden]{display:none!important}'
    ].join('\n');
    root.appendChild(style);

    var fab = el('button', 'fab');
    fab.type = 'button';
    fab.setAttribute('aria-label', 'Abrir asistente Xlerion');
    var fabIcon = document.createElement('img');
    fabIcon.src = '/LogoX_mark.svg';
    fabIcon.alt = '';
    fabIcon.width = 32;
    fabIcon.height = 32;
    fabIcon.className = 'fab-icon';
    fab.appendChild(fabIcon);

    var panel = el('section', 'panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Asistente Xlerion');

    var header = el('header');
    var brand = el('div');
    brand.style.cssText = 'display:flex;align-items:center;gap:10px;min-width:0;';
    var logo = document.createElement('img');
    logo.src = '/LogoX_mark.svg';
    logo.alt = 'Xlerion';
    logo.width = 28; logo.height = 28;
    logo.style.cssText = 'width:28px;height:28px;object-fit:contain;filter:drop-shadow(0 0 8px rgba(0,233,250,.25));flex:0 0 auto;';
    var titles = el('div');
    titles.appendChild(el('strong', null, 'Asistente Xlerion'));
    var sub = el('small', null, 'Contacto directo con el equipo');
    titles.appendChild(sub);
    brand.appendChild(logo);
    brand.appendChild(titles);
    var closeBtn = el('button', 'close', '\u00d7');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Cerrar asistente');
    header.appendChild(brand);
    header.appendChild(closeBtn);

    var log = el('div', 'log');
    log.setAttribute('aria-live', 'polite');

    var gate = el('div', 'gate');
    var gateText = el('p');
    gateText.appendChild(el('strong', null, 'Aviso de privacidad. '));
    gateText.appendChild(document.createTextNode(
      'Antes de continuar: este sitio usa cookies/almacenamiento local necesarios para que funciones básicas operen (recordar idioma, sesión del OS, preferencias, seguridad y funcionamiento del chat). ' +
      'Sin estas cookies necesarias el sitio puede no funcionar correctamente. ' +
      'Tus mensajes se tratan conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013. ' +
      'En este sitio no se almacena el texto de la conversación, solo un hash técnico para auditoría; el procesamiento se realiza con un proveedor de IA externo. '
    ));
    var privacyLink = el('a', null, 'Política de tratamiento');
    privacyLink.href = PRIVACY_URL;
    privacyLink.target = '_blank';
    privacyLink.rel = 'noopener';
    gateText.appendChild(privacyLink);
    gateText.appendChild(document.createTextNode('.'));
    var acceptBtn = el('button', 'primary', 'Aceptar y continuar');
    acceptBtn.type = 'button';
    gate.appendChild(gateText);
    gate.appendChild(acceptBtn);

    var composer = el('div', 'row');
    composer.hidden = true;
    composer.style.position = 'relative';
    var suggestions = el('div');
    suggestions.style.cssText = 'display:none;position:absolute;left:10px;right:10px;bottom:56px;background:#10131a;border:1px solid rgba(255,255,255,.12);border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.35);overflow:hidden;z-index:5;';
    var input = el('input');
    input.type = 'text';
    input.maxLength = 500;
    input.placeholder = 'Escribe tu pregunta o usa /comandos...';
    input.setAttribute('aria-label', 'Tu pregunta');
    var sendBtn = el('button', 'primary', 'Enviar');
    sendBtn.type = 'button';
    composer.appendChild(suggestions);
    composer.appendChild(input);
    composer.appendChild(sendBtn);

    var foot = el('p', 'foot', 'La IA puede equivocarse. Verifica siempre la fuente citada.');
    foot.hidden = true;

    panel.appendChild(header);
    panel.appendChild(log);
    panel.appendChild(gate);
    panel.appendChild(composer);
    panel.appendChild(foot);

    root.appendChild(fab);
    // Integrated with OS taskbar
    fab.style.display = 'none';
    panel.style.bottom = '84px';
    panel.style.right = '12px';
    window.XlerionChat = {
      toggle: function(){ fab.click(); },
      open: function(){ if(!panel.classList.contains('open')) fab.click(); },
      close: function(){ if(panel.classList.contains('open')) fab.click(); },
      isOpen: function(){ return panel.classList.contains('open'); }
    };
    root.appendChild(panel);

    function link(href, label) {
      var a = el('a', null, label);
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      return a;
    }

    function addListItem(list, title, text) {
      var li = el('li');
      if (title) li.appendChild(el('strong', null, title));
      if (text) li.appendChild(document.createTextNode(title ? ' ' + text : text));
      list.appendChild(li);
    }

    function addFallback() {
      if (fallbackShown) return;
      fallbackShown = true;
      sub.textContent = 'Contacto directo con el equipo';

      var msg = el('div', 'msg bot');
      msg.appendChild(el('p', null,
        '\u26a0\ufe0f Nuestro asistente de IA no está disponible en este momento. ' +
        'Para atenderte rápido, te ofrecemos estas opciones:'));

      msg.appendChild(el('span', 'sec', '\ud83d\udcde Contacto directo con especialistas'));
      var contacts = el('ul');
      var wa = el('li');
      wa.appendChild(document.createTextNode('WhatsApp: '));
      wa.appendChild(link('https://wa.me/573222550163', '+57 322 255 0163'));
      contacts.appendChild(wa);
      var mail = el('li');
      mail.appendChild(document.createTextNode('Email: '));
      mail.appendChild(link('mailto:contacto@xlerion.com.co', 'contacto@xlerion.com.co'));
      contacts.appendChild(mail);
      var li = el('li');
      li.appendChild(document.createTextNode('LinkedIn: '));
      li.appendChild(link('https://www.linkedin.com/in/mikerodriguez84', 'linkedin.com/in/mikerodriguez84'));
      contacts.appendChild(li);
      msg.appendChild(contacts);

      msg.appendChild(el('span', 'sec', '\ud83d\udccb Mientras tanto, informaci\u00f3n b\u00e1sica sobre nuestros servicios'));
      var faq = el('ul');
      addListItem(faq, 'Página web profesional.',
        'Sitio claro y rápido para que tu negocio se entienda y te contacten (diseño responsive, WhatsApp/formulario, analítica básica).');
      addListItem(faq, 'Aplicación o sistema a medida.',
        'Paneles, portales y automatización de procesos para ordenar tu operación y escalar por etapas.');
      addListItem(faq, 'IA y automatización / 3D interactivo.',
        'Asistentes con IA sobre tu información y experiencias 3D para explicar, vender o capacitar mejor.');
      msg.appendChild(faq);

      msg.appendChild(el('p', null,
        'Hito institucional: Xlerion se encuentra inscrita en el Banco de Postulaci\u00f3n de Empresas de la ' +
        'Industria Digital del MinTIC (documento p\u00fablico del 19 de agosto de 2025, NIT 81720164, Cundinamarca).'));
      msg.appendChild(el('p', null,
        '\ud83d\udd12 Tus datos ser\u00e1n tratados conforme a la Ley 1581 de 2012 (Habeas Data). ' +
        'Gracias por tu paciencia. El equipo de Xlerion.'));

      log.appendChild(msg);
      /* El aviso de disculpa y los contactos van al inicio: no saltar al final. */
      log.scrollTop = 0;
    }

    function greet() {
      if (log.children.length) return;
      addMessage('bot', 'Hola. Soy el asistente de Xlerion. Puedo contarte qué hacemos, servicios, casos y cómo empezar.\n\nTip: escribe / para ver comandos internos (tour, soluciones, Game Studio, temas, etc.).');
    }

    function applyMode() {
      if (live === false) {
        sub.textContent = 'Contacto directo con el equipo';
        composer.hidden = true;
        foot.hidden = true;
        if (hasConsent()) addFallback();
      } else {
        sub.textContent = 'Respuestas basadas en fuentes oficiales';
        if (hasConsent()) {
          composer.hidden = false;
          foot.hidden = false;
          greet();
        }
      }
    }

    function setConsent() {
      storageSet(CONSENT_KEY, CONSENT_VERSION);
      gate.hidden = true;
      applyMode();
      if (live !== false) input.focus();
    }

    function hasConsent() {
      return storageGet(CONSENT_KEY) === CONSENT_VERSION;
    }

    function refreshLive() {
      return fetch(ENDPOINT + '?health=1', { cache: 'no-store' })
        .then(function (response) { return response.ok ? response.json() : null; })
        .then(function (health) { live = !!(health && health.enabled === true); })
        .catch(function () { live = false; })
        .then(function () { applyMode(); return live; });
    }

    function togglePanel(force) {
      var open = typeof force === 'boolean' ? force : !panel.classList.contains('open');
      panel.classList.toggle('open', open);
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && hasConsent()) applyMode();
      if (open && live === false && !fallbackShown) refreshLive();
      if (open && live !== false) input.focus();
    }

    function addMessage(role, text, sources) {
      var msg = el('div', 'msg ' + role, text);
      if (sources && sources.length) {
        var meta = el('div', 'meta', 'Fuente: ');
        sources.forEach(function (s) {
          var a = el('a', null, s.title || s.url);
          a.href = s.url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          meta.appendChild(a);
        });
        msg.appendChild(meta);
      }
      log.appendChild(msg);
      log.scrollTop = log.scrollHeight;
      return msg;
    }

    function setInvertMode(force) {
      var root = document.documentElement;
      var on = typeof force === 'boolean' ? force : !root.classList.contains('xlerion-invert');
      root.classList.toggle('xlerion-invert', on);
      var st = document.getElementById('xlerion-invert-style');
      if (!st) { st = document.createElement('style'); st.id = 'xlerion-invert-style'; document.head.appendChild(st); }
      st.textContent = 'html{transition:filter 900ms ease, background-color 900ms ease;} html.xlerion-invert{filter:invert(1) hue-rotate(180deg) contrast(1.08);} html.xlerion-invert img, html.xlerion-invert video, html.xlerion-invert canvas, html.xlerion-invert iframe, html.xlerion-invert picture{filter:invert(1) hue-rotate(180deg) contrast(0.96) !important;} html.xlerion-invert svg{filter:drop-shadow(0 0 1px rgba(0,0,0,.35));} html.xlerion-invert [class*="text-white"], html.xlerion-invert button, html.xlerion-invert a{ text-shadow:0 0 0.5px rgba(0,0,0,.25);}';
      try { window.dispatchEvent(new CustomEvent('xlerion:easter-egg', { detail: { type: 'invert', on: on } })); } catch (_) {}
      return on;
    }

    var COMMANDS = [
      { cmd: '/xlerion', name: 'Xlerion', desc: 'Narra la historia de Xlerion y recorre la web.' },
      { cmd: '/soluciones', name: 'Soluciones', desc: 'Recorrido por las soluciones que ofrece Xlerion.' },
      { cmd: '/tour', name: 'Tour', desc: 'Tour completo para ayudarte a elegir el servicio adecuado.' },
      { cmd: '/gamestudio', name: 'Game Studio', desc: 'Tour por Xlerion Game Studio y sus experiencias interactivas.' },
      { cmd: '/colors', name: 'Colors', desc: 'Invierte/restaura los colores del sitio.' },
      { cmd: '/mac', name: 'Mac', desc: 'Activa estilo macOS/iPhone según dispositivo.' },
      { cmd: '/linux', name: 'Linux', desc: 'Activa estilo Linux Mint/Android según dispositivo.' },
      { cmd: '/windows', name: 'Windows', desc: 'Vuelve al estilo Windows.' },
      { cmd: '/normal', name: 'Normal', desc: 'Restaura el estilo original.' },
      { cmd: '/interactive', name: 'Interactivo', desc: 'Explora el fondo estelar en primera persona.' },
      { cmd: '/ayuda', name: 'Ayuda', desc: 'Muestra los comandos disponibles.' }
    ];

    function renderSuggestions() {
      var v = (input.value || '').trim().toLowerCase();
      if (!v.startsWith('/')) { suggestions.style.display = 'none'; suggestions.innerHTML = ''; return; }
      var q = v.slice(1);
      var items = COMMANDS.filter(function(c){ return c.cmd.slice(1).indexOf(q) === 0 || c.name.toLowerCase().indexOf(q) === 0; });
      if (!items.length) { suggestions.style.display = 'none'; suggestions.innerHTML = ''; return; }
      suggestions.innerHTML = '';
      items.forEach(function(item){
        var b = document.createElement('button');
        b.type = 'button';
        b.style.cssText = 'display:block;width:100%;text-align:left;padding:10px 12px;background:transparent;border:0;border-bottom:1px solid rgba(255,255,255,.06);color:#e8eaf2;cursor:pointer;font:inherit;';
        b.innerHTML = '<strong style="color:#00e9fa">' + item.cmd + '</strong> <span style="color:#aeb4c2;font-size:12px">- ' + item.desc + '</span>';
        b.addEventListener('mouseenter', function(){ b.style.background='rgba(255,255,255,.06)'; });
        b.addEventListener('mouseleave', function(){ b.style.background='transparent'; });
        b.addEventListener('mousedown', function(ev){ ev.preventDefault(); input.value = item.cmd; suggestions.style.display='none'; ask(); });
        suggestions.appendChild(b);
      });
      suggestions.style.display = 'block';
    }

    function startTour(type) {
      try { window.dispatchEvent(new CustomEvent('xlerion:tour', { detail: { type: type } })); } catch (_) {}
    }

    function runCommand(raw) {
      var cmd = (raw || '').toLowerCase().trim();
      if (cmd.charAt(0) === '/') cmd = cmd.slice(1);
      if (cmd === 'colors') {
        var on = setInvertMode();
        return on ? 'Comando Colors: colores invertidos activados.' : 'Comando Colors: colores normales restaurados.';
      }
      if (cmd === 'mac' || cmd === 'macos' || cmd === 'iphone') {
        document.documentElement.setAttribute('data-os-theme', 'mac');
        try { window.dispatchEvent(new CustomEvent('xlerion:os-command', { detail: { command: 'mac' } })); } catch (_) {}
        return 'Comando Mac: estilo macOS/iPhone activado según tu dispositivo.';
      }
      if (cmd === 'linux' || cmd === 'mint' || cmd === 'android') {
        document.documentElement.setAttribute('data-os-theme', 'linux');
        try { window.dispatchEvent(new CustomEvent('xlerion:os-command', { detail: { command: 'linux' } })); } catch (_) {}
        return 'Comando Linux: estilo Linux Mint/Android activado según tu dispositivo.';
      }
      if (cmd === 'windows' || cmd === 'win') {
        document.documentElement.setAttribute('data-os-theme', 'windows');
        try { window.dispatchEvent(new CustomEvent('xlerion:os-command', { detail: { command: 'windows' } })); } catch (_) {}
        return 'Comando Windows: diseño de escritorio tipo Windows restaurado.';
      }
      if (cmd === 'normal' || cmd === 'reset') {
        setInvertMode(false);
        document.documentElement.setAttribute('data-os-theme', 'windows');
        try { window.dispatchEvent(new CustomEvent('xlerion:os-command', { detail: { command: 'normal' } })); } catch (_) {}
        try { window.dispatchEvent(new CustomEvent('xlerion:interactive-mode', { detail: { on: false } })); } catch (_) {}
        return 'Comando Normal: se restauró el estilo original.';
      }
      if (cmd === 'interactive' || cmd === 'interactivo') {
        try { window.dispatchEvent(new CustomEvent('xlerion:interactive-mode', { detail: { on: true } })); } catch (_) {}
        return 'Modo interactivo activado: explora el fondo de estrellas. Arrastra para mirar, W/S o rueda para eje Z (acercar/alejar), A/D lateral, Q/E vertical y click en una estrella escaneada para ir a ella.';
      }
      if (cmd === 'xlerion') {
        startTour('xlerion');
        return 'Iniciando recorrido: historia de Xlerion. Te voy mostrando la web mientras narro quiénes somos y por qué existimos.';
      }
      if (cmd === 'soluciones') {
        startTour('soluciones');
        return 'Iniciando recorrido de soluciones. Te mostraré las opciones de Xlerion y para qué sirve cada una.';
      }
      if (cmd === 'tour') {
        startTour('tour');
        return 'Iniciando tour completo. Te guiaré por el sitio para ayudarte a elegir el servicio adecuado.';
      }
      if (cmd === 'gamestudio' || cmd === 'game-studio' || cmd === 'game studio') {
        startTour('gamestudio');
        return 'Iniciando tour de Xlerion Game Studio. Te mostraré cómo usamos simuladores y experiencias interactivas.';
      }
      if (cmd === 'ayuda' || cmd === 'help' || cmd === 'comandos' || cmd === 'guia' || cmd === 'guía') {
        return 'Comandos disponibles:\n/xlerion - historia de Xlerion y recorrido\n/soluciones - tour de soluciones\n/tour - tour completo para elegir servicio\n/gamestudio - tour de Game Studio\n/colors - invertir colores\n/mac - modo Mac/iPhone\n/linux - modo Linux/Android\n/windows - modo Windows\n/interactive - explorar estrellas\n/normal - restaurar estilo\n\nTip: también puedes escribir / y elegir un comando.';
      }
      return null;
    }

    function ask() {
      suggestions.style.display = 'none';
      var text = input.value.trim();
      if (!text || busy) return;
      var normalized = text.toLowerCase().replace(/\s+/g, ' ').trim();
      var cmd = runCommand(normalized);
      if (cmd) {
        input.value = '';
        addMessage('user', text);
        addMessage('bot', cmd);
        setTimeout(function(){ togglePanel(false); }, 350);
        return;
      }
      var helpIntent = /(^|\b)(ayuda|help|guia|guía|comandos|que comandos|qué comandos|como uso|cómo uso)(\b|$)/i.test(normalized);
      if (helpIntent) {
        input.value = '';
        addMessage('user', text);
        addMessage('bot', 'Puedes usar comandos internos escribiendo / en el chat.\n\nComandos disponibles:\n/xlerion - historia de Xlerion y recorrido\n/soluciones - tour de soluciones\n/tour - tour completo para elegir servicio\n/gamestudio - tour de Game Studio\n/colors - invertir colores\n/mac - modo Mac/iPhone\n/linux - modo Linux/Android\n/windows - modo Windows\n/interactive - explorar estrellas\n/normal - restaurar estilo');
        return;
      }
      if (live === false) {
        addFallback();
        return;
      }

      busy = true;
      sendBtn.disabled = true;
      input.value = '';
      addMessage('user', text);
      var pending = addMessage('bot', 'Pensando...');

      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          question: text,
          history: history.slice(-MAX_HISTORY),
          consent: true,
          consent_version: CONSENT_VERSION
        })
      })
        .then(function (response) {
          return response.json()
            .catch(function () { return {}; })
            .then(function (body) { return { ok: response.ok, status: response.status, body: body }; });
        })
        .then(function (result) {
          pending.remove();
          if (!result.ok || !result.body.answer) {
            if (result.status === 429) {
              addMessage('bot', 'Has alcanzado el límite de consultas por minuto. Espera un momento e intenta de nuevo.');
            } else {
              addFallback();
            }
            return;
          }
          addMessage('bot', result.body.answer, result.body.sources);
          history.push({ role: 'user', content: text });
          history.push({ role: 'assistant', content: result.body.answer });
          if (history.length > MAX_HISTORY) history = history.slice(-MAX_HISTORY);
        })
        .catch(function () {
          pending.remove();
          addFallback();
        })
        .finally(function () {
          busy = false;
          sendBtn.disabled = false;
          input.focus();
        });
    }

    fab.addEventListener('click', function () { togglePanel(); });
    closeBtn.addEventListener('click', function () { togglePanel(false); });
    acceptBtn.addEventListener('click', setConsent);
    sendBtn.addEventListener('click', ask);
    input.addEventListener('input', renderSuggestions);
    input.addEventListener('focus', renderSuggestions);
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { suggestions.style.display = 'none'; return; }
      if (event.key === 'Enter') { suggestions.style.display = 'none'; ask(); }
    });
    panel.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') togglePanel(false);
    });

    if (hasConsent()) gate.hidden = true;
    applyMode();
    refreshLive();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();

