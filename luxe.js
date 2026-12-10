/* =====================================================================
   Haythem Food — finition « luxe » (chargé en dernier, après fx.js)
   1. Icônes dorées (SVG) à la place des emojis de l'interface
   2. Haut de page : sélecteur de langue compact, statut avec point lumineux,
      note Google, bouton principal « Commander maintenant »
   3. « Nos incontournables » = carrousel des vrais plats les plus vendus
   4. Cartes produits : toute la carte s'ouvre, ruban doré « Le plus commandé »
   5. Barre panier : « Voir ma commande (2) · 17,00 € »
   Pour revenir à l'ancien design : retirer luxe.css et luxe.js de index.html.
   ===================================================================== */
(function () {
  'use strict';
  if (window.HF_SCREEN) return; /* écrans cuisine / file : rien ne change */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LG = function () { return (typeof lang !== 'undefined' && lang) || 'fr'; };
  var E = function (s) { return typeof esc === 'function' ? esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var NOEMO = function (s) { return String(s || '').replace(/[\p{Extended_Pictographic}\u2600-\u27BF\uFE0F\u200D\u2B50\u2B06\u2194-\u21FF]/gu, '').replace(/\s{2,}/g, ' ').trim(); };
  var cfg = function (k) { try { return typeof getCfg === 'function' ? getCfg(k) : ''; } catch (e) { return ''; } };

  /* ---------- Textes ---------- */
  var TX = {
    order: { fr: 'Commander maintenant', nl: 'Nu bestellen', en: 'Order now', es: 'Pedir ahora', ar: 'اطلب الآن' },
    cart: { fr: 'Voir ma commande', nl: 'Mijn bestelling', en: 'View my order', es: 'Ver mi pedido', ar: 'عرض طلبي' },
    search: { fr: 'Dürüm, tacos, sauce…', nl: 'Dürüm, taco’s, saus…', en: 'Dürüm, tacos, sauce…', es: 'Dürüm, tacos, salsa…', ar: 'دُرُم، تاكوس، صلصة…' },
    thint: { fr: 'Nouveau : mode clair ou sombre, touchez ici', nl: 'Nieuw: lichte of donkere modus, tik hier', en: 'New: light or dark mode, tap here', es: 'Nuevo: modo claro u oscuro, toca aquí', ar: 'جديد: الوضع الفاتح أو الداكن، اضغط هنا' },
    reviews: { fr: 'avis Google', nl: 'Google-reviews', en: 'Google reviews', es: 'reseñas en Google', ar: 'تقييم على Google' },
    wamsg: { fr: 'Bonjour Haythem Food, ', nl: 'Hallo Haythem Food, ', en: 'Hello Haythem Food, ', es: 'Hola Haythem Food, ', ar: 'مرحباً Haythem Food، ' },
    sCall: { fr: 'Appeler', nl: 'Bellen', en: 'Call', es: 'Llamar', ar: 'اتصل' },
    sWa: { fr: 'WhatsApp', nl: 'WhatsApp', en: 'WhatsApp', es: 'WhatsApp', ar: 'واتساب' },
    sMap: { fr: 'Itinéraire', nl: 'Route', en: 'Directions', es: 'Cómo llegar', ar: 'الطريق' },
    sRev: { fr: 'Avis', nl: 'Review', en: 'Review', es: 'Opinar', ar: 'تقييم' },
    waf: { fr: 'Nous écrire sur WhatsApp', nl: 'Stuur ons een WhatsApp', en: 'Message us on WhatsApp', es: 'Escríbenos por WhatsApp', ar: 'راسلنا على واتساب' },
    items: { fr: 'Vos articles', nl: 'Uw artikelen', en: 'Your items', es: 'Tus artículos', ar: 'طلباتك' },
    pick: { fr: 'Retrait', nl: 'Afhalen', en: 'Pick-up', es: 'Recogida', ar: 'الاستلام' },
    empty: { fr: 'Votre panier est vide', nl: 'Uw mandje is leeg', en: 'Your basket is empty', es: 'Tu cesta está vacía', ar: 'سلتك فارغة' },
    emptyS: { fr: 'Choisissez vos plats dans la carte, ils apparaîtront ici.', nl: 'Kies uw gerechten op de kaart, ze verschijnen hier.', en: 'Pick your dishes from the menu, they will appear here.', es: 'Elige tus platos en la carta, aparecerán aquí.', ar: 'اختر أطباقك من القائمة وستظهر هنا.' },
    seeMenu: { fr: 'Voir la carte', nl: 'Bekijk de kaart', en: 'See the menu', es: 'Ver la carta', ar: 'عرض القائمة' },
    cats: { fr: 'Catégories', nl: 'Categorieën', en: 'Categories', es: 'Categorías', ar: 'الفئات' },
    allc: { fr: 'Toutes les catégories', nl: 'Alle categorieën', en: 'All categories', es: 'Todas las categorías', ar: 'كل الفئات' },
    lang: { fr: 'Langue', nl: 'Taal', en: 'Language', es: 'Idioma', ar: 'اللغة' },
    top: { fr: 'Le plus commandé', nl: 'Meest besteld', en: 'Most ordered', es: 'El más pedido', ar: 'الأكثر طلباً' },
    nw: { fr: 'Nouveau', nl: 'Nieuw', en: 'New', es: 'Nuevo', ar: 'جديد' },
    add: { fr: 'Ajouter', nl: 'Toevoegen', en: 'Add', es: 'Añadir', ar: 'أضف' },
    plat: { fr: 'plat', nl: 'gerecht', en: 'item', es: 'plato', ar: 'طبق' },
    plats: { fr: 'plats', nl: 'gerechten', en: 'items', es: 'platos', ar: 'أطباق' },
    from: { fr: 'dès', nl: 'vanaf', en: 'from', es: 'desde', ar: 'ابتداءً من' },
    close: { fr: 'Refermer', nl: 'Sluiten', en: 'Close', es: 'Cerrar', ar: 'إغلاق' },
    findus: { fr: 'Nous trouver', nl: 'Vind ons', en: 'Find us', es: 'Encuéntranos', ar: 'موقعنا' },
    tapc: { fr: 'Touchez une catégorie pour voir ses plats', nl: 'Tik op een categorie om de gerechten te zien', en: 'Tap a category to see its dishes', es: 'Toca una categoría para ver sus platos', ar: 'اضغط على فئة لرؤية أطباقها' }
  };
  var tx = function (k) { return (TX[k] && (TX[k][LG()] || TX[k].fr)) || k; };
  /* nom de catégorie affiché (pluriel cohérent : « Paninis » comme « Dürüms », « Sandwichs »…) */
  var CL = function (c) { var t = T(c.l); return LG() === 'fr' && t === 'Panini' ? 'Paninis' : t; };
  var LNAME = { fr: 'Français', nl: 'Nederlands', en: 'English', es: 'Español', ar: 'العربية' };

  /* ---------- Icônes (traits fins, couleur = couleur du texte) ---------- */
  var P = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    again: '<path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    truck: '<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    hand: '<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10"/><path d="M12 9.5V4a1.5 1.5 0 0 1 3 0v6"/><path d="M15 9a1.5 1.5 0 0 1 3 0v4.5a7 7 0 0 1-7 7h-.6a6 6 0 0 1-4.8-2.4L3 14.5a1.6 1.6 0 0 1 2.5-2l2 2V8a1.5 1.5 0 0 1 3 0"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
    wa: '<path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z"/><path d="M9.2 8.6c-.3 2.7 2.6 5.9 5.6 6l1-1.2-1.8-1-.9.7c-.9-.4-1.9-1.4-2.3-2.3l.7-.9-.9-1.9z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    ban: '<circle cx="12" cy="12" r="9.5"/><path d="m5.3 5.3 13.4 13.4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    card: '<rect x="1.5" y="4.5" width="21" height="15" rx="2"/><path d="M1.5 10h21"/>',
    note: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    fries: '<path d="M6 11h12l-1.6 10H7.6z"/><path d="M8 11V5M11 11V3M14 11V4M16.5 11V6.5"/>',
    /* catégories */
    wrap: '<path d="M6.5 21 3 17.5 14.2 6.3a4.6 4.6 0 0 1 6.5 6.5z"/><path d="m12.5 8 3.5 3.5M9.5 11l3.5 3.5"/>',
    baguette: '<g transform="rotate(-35 12 12)"><rect x="1" y="8" width="22" height="8" rx="4"/><path d="m6.5 10 1.6 4M11 10l1.6 4M15.5 10l1.6 4"/></g>',
    panini: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m6 9 4 6M10.5 9l4 6M15 9l3 4.5"/>',
    taco: '<path d="M2 19a10 10 0 0 1 20 0z"/><path d="M5 13.5c1.1-1 2.2-1 3.3 0s2.2 1 3.3 0 2.2-1 3.3 0 2.2 1 3.3 0"/>',
    box: '<path d="M3 10h18l-2 10H5z"/><path d="M7 10c0-2.6 2.2-4.5 5-4.5s5 1.9 5 4.5"/><path d="M9.5 14h5"/>',
    menu: '<path d="M7 3v18M4.5 3v5a2.5 2.5 0 0 0 5 0V3"/><path d="M17 21V3c-2.2 1.6-3 4.5-3 9h3"/>',
    burger: '<path d="M4 11a8 6.5 0 0 1 16 0z"/><path d="M3 14.5h18"/><path d="M5 17.5h14a0 0 0 0 1 0 0 2 2 0 0 1-2 2.5H7a2 2 0 0 1-2-2.5z"/>',
    plate: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
    grill: '<path d="M3.5 20.5 20.5 3.5"/><circle cx="8.5" cy="15.5" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="15.5" cy="8.5" r="2.2"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    tajine: '<path d="M12 3.5 18.5 14h-13z"/><path d="M3 14h18"/><path d="M5 14a7 4 0 0 0 14 0"/><circle cx="12" cy="3" r=".6"/>',
    pot: '<path d="M6 10h12l-1 9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><rect x="5" y="6.5" width="14" height="3.5" rx="1"/>',
    plusc: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    cup: '<path d="M6.5 8h11l-1.3 13H7.8z"/><path d="M5.5 8h13"/><path d="m12 8 2-6h3"/>',
    ice: '<path d="m7.5 11 4.5 10.5L16.5 11"/><path d="M7 11a5 5 0 0 1 10 0z"/>'
  };
  P.up = '<path d="m18 15-6-6-6 6"/>';
  P.back = '<path d="m15 18-6-6 6-6"/>';
  P.grid = '<rect x="3" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.8"/>';
  P.x = '<path d="M18 6 6 18M6 6l12 12"/>';
  P.chili = '<path d="M13.5 7.2c3.6.4 6.3 3.3 6 7-.2 2.4-1.6 3.8-3.4 3.6-3-.3-4.4-3.4-8.3-3.3-2.4.1-4.6 1.2-4.8-.6-.3-3.2 4.7-7.1 10.5-6.7z"/><path d="M13.6 7.2c.2-1.9 1.2-3.2 3-3.6"/>';
  var ic = function (n, c) { return '<svg class="ic' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || P.menu) + '</svg>'; };
  var nk = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var catIc = function (n) {
    var k = nk(n);
    var M = [[/durum|wrap|pita/, 'wrap'], [/sandw/, 'baguette'], [/panini/, 'panini'], [/taco/, 'taco'], [/kapsalon/, 'box'], [/^menu/, 'menu'], [/bicky|burger/, 'burger'],
      [/assiet/, 'plate'], [/grill|brochet/, 'grill'], [/salad|bowl/, 'leaf'], [/special|tajine/, 'tajine'], [/frite/, 'fries'], [/sauce/, 'pot'], [/suppl|extra/, 'plusc'],
      [/boisson|drink/, 'cup'], [/dessert/, 'ice']];
    for (var i = 0; i < M.length; i++) if (M[i][0].test(k)) return M[i][1];
    return 'menu';
  };
  window.HF_ICON = ic;
  /* icône illustrée de catégorie (cat-icons.js), dans un médaillon doré ; repli sur l'icône au trait */
  var cart = function (n) { return window.HF_CAT ? '<span class="cmed">' + window.HF_CAT(n) + '</span>' : ic(catIc(n)); };
  var cartIn = function (n) { return window.HF_CAT ? window.HF_CAT(n) : ic(catIc(n)); };

  /* Police Cairo pour l'arabe : hébergée sur le site (fonts/cairo-arabic.woff2, déclarée dans luxe.css),
     plus de demande aux serveurs de Google (vie privée des visiteurs) */

  /* ---------- Astuce « mode clair / sombre » : le bouton s'anime et une bulle l'explique (2 visites max) ---------- */
  function thHintOff(box, forever) {
    var b = $('#thh'); if (b) { b.classList.add('out'); setTimeout(function () { if (b.parentNode) b.remove(); }, 400); }
    if (box) box.classList.remove('hint');
    clearTimeout(thHint.t);
    if (forever) try { localStorage.setItem('hfthint', '9'); } catch (x) {}
  }
  function thHint(box) {
    var n = 0; try { n = +localStorage.getItem('hfthint') || 0; } catch (x) { return; }
    if (n >= 2 || thHint.shown) return;
    if (document.body.classList.contains('k') || document.body.classList.contains('f')) return;
    var k = window.HFT || 1;
    var wait = function (tries) {
      if ($('#splash') && tries < 40) return setTimeout(function () { wait(tries + 1); }, 300);
      if (thHint.shown) return;
      var bx = $('#lgx'); if (!bx || !bx.querySelector('.thb')) return;
      thHint.shown = 1;
      try { localStorage.setItem('hfthint', String(n + 1)); } catch (x) {}
      bx.classList.add('hint');
      var b = document.createElement('div'); b.id = 'thh'; b.setAttribute('role', 'status');
      b.innerHTML = '<span class="ti">☀️🌙</span><span class="tt">' + E(tx('thint')) + '</span><button type="button" class="tx" aria-label="' + E(T('Fermer')) + '">✕</button>';
      bx.appendChild(b);
      b.onclick = function (e) { e.stopPropagation(); if (e.target.closest('.tx')) { thHintOff(bx, 1); return; } var t = bx.querySelector('.thb'); if (t) t.click(); };
      thHint.t = setTimeout(function () { thHintOff(bx, 0); }, 9000 * k);
    };
    setTimeout(function () { wait(0); }, 2600 * k);
  }

  /* ---------- 2. Haut de page ---------- */
  function langBox() {
    var hero = $('.hero'); if (!hero) return;
    var box = $('#lgx');
    if (!box) {
      box = document.createElement('div'); box.id = 'lgx';
      hero.appendChild(box);
      document.addEventListener('click', function (e) { if (!e.target.closest('#lgx')) box.classList.remove('open'); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.classList.remove('open'); });
    }
    var cur = LG();
    box.innerHTML = '<button type="button" class="lgb" aria-haspopup="true" aria-label="' + E(tx('lang')) + '">' + ic('globe') + '<b>' + (cur === 'ar' ? 'ع' : cur.toUpperCase()) + '</b>' + ic('down', 'dn') + '</button>' +
      '<div class="lgm" role="menu">' + ['fr', 'nl', 'en', 'es', 'ar'].map(function (l) {
        return '<button type="button" role="menuitem" lang="' + l + '" class="' + (l === cur ? 'on' : '') + '" data-lg="' + l + '"><span>' + (l === 'ar' ? 'ع' : l.toUpperCase()) + '</span>' + LNAME[l] + '</button>';
      }).join('') + '</div>' +
      '<button type="button" class="thb" aria-label="' + E(T('Mode clair / sombre')) + '" title="' + E(T('Mode clair / sombre')) + '">' +
      '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>' +
      '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg></button>';
    box.querySelector('.thb').onclick = function (e) {
      e.stopPropagation(); box.classList.remove('open'); thHintOff(box, 1);
      var d = document.documentElement, go = function () {
        var l = !d.classList.contains('light'); d.classList.toggle('light', l);
        try { localStorage.setItem('hftheme', l ? 'light' : 'dark'); } catch (x) {}
        $$('meta[name="theme-color"]').forEach(function (m) { m.content = l ? '#f6efe0' : '#040914'; });
      };
      /* passage en douceur d'un thème à l'autre (fondu) quand le navigateur le permet */
      if (document.startViewTransition && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { d.classList.add('thmx'); var vt = document.startViewTransition(go); vt.finished.then(function () { d.classList.remove('thmx'); }, function () { d.classList.remove('thmx'); }); } else go();
    };
    box.querySelector('.lgb').onclick = function (e) { e.stopPropagation(); box.classList.toggle('open'); };
    thHint(box);
    $$('[data-lg]', box).forEach(function (b) { b.onclick = function () { box.classList.remove('open'); if (typeof setLang === 'function') setLang(b.dataset.lg); }; });
  }

  function statusFix() {
    var o; try { o = openNow(); } catch (e) { return; }
    var op = $('#op');
    if (op && !o.open) { op.innerHTML = ''; }
    else if (op) {
      var t = NOEMO(o.open ? T(cfg('openText')) : closedTxt(o));
      op.innerHTML = '<i class="dot" aria-hidden="true"></i><span>' + E(t) + '</span>';
    }
    var cb = $('#cbar');
    if (cb && !o.open) {
      var nx = o.next ? T('Ouvre') + ' ' + (o.when ? o.when + ' ' : '') + T('à') + ' ' + o.next : T('Réouverture bientôt');
      cb.innerHTML = '<i class="dot" aria-hidden="true"></i><b>' + E(T('Nous sommes fermés')) + '</b><span>' + E(nx) + '</span>';
      document.documentElement.style.setProperty('--cbh', cb.offsetHeight + 'px');
    }
  }

  function rating() {
    var hero = $('.hero'), h1 = $('.hero h1'); if (!hero || !h1) return;
    var el = $('#grate');
    var note = String(cfg('gNote') || '').replace(',', '.').trim(), nb = String(cfg('gNb') || '').trim();
    if (!note || isNaN(+note)) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('a'); el.id = 'grate'; el.target = '_blank'; el.rel = 'noopener'; h1.insertAdjacentElement('afterend', el); }
    el.href = cfg('gUrl') || cfg('maps') || '#';
    var n = Math.max(0, Math.min(5, +note)), full = Math.round(n * 2) / 2, stars = '';
    for (var i = 1; i <= 5; i++) stars += '<i class="' + (full >= i ? 'f' : full >= i - .5 ? 'h' : '') + '">' + ic('star') + '</i>';
    var nf = n.toLocaleString(LG() === 'en' ? 'en-GB' : LG() === 'ar' ? 'ar-u-nu-latn' : LG(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    el.innerHTML = '<span class="st">' + stars + '</span><b>' + nf + '</b>' + (nb ? '<span>· ' + E(nb) + ' ' + E(tx('reviews')) + '</span>' : '<span>· ' + E(tx('reviews')) + '</span>');
  }

  function actions() {
    var ct = $('#ct-bar'); if (!ct) return;
    /* bouton WhatsApp, juste après « Appeler » */
    var wn = String(cfg('WA') || '').replace(/\D/g, '');
    if (wn && !$('a.wab', ct)) {
      var w = document.createElement('a'); w.className = 'btn g wab'; w.target = '_blank'; w.rel = 'noopener';
      w.href = 'https://wa.me/' + wn + '?text=' + encodeURIComponent(tx('wamsg')); w.textContent = 'WhatsApp';
      var tel = $('a[href^="tel:"]', ct); if (tel) tel.insertAdjacentElement('afterend', w); else ct.insertBefore(w, ct.firstChild);
    }
    var map = [[/^tel:/, 'phone'], [/wa\.me/, 'wa'], [/maps|goo\.gl\/maps|q=/, 'pin'], [/review|g\.page/, 'star']];
    $$('a.btn, button.btn', ct).forEach(function (b) {
      if (b.dataset.lx) return; b.dataset.lx = 1;
      var h = b.getAttribute('href') || '', n = b.dataset.x === 're' ? 'again' : '';
      for (var i = 0; !n && i < map.length; i++) if (map[i][0].test(h)) n = map[i][1];
      var full0 = NOEMO(b.textContent), short = { phone: 'sCall', wa: 'sWa', pin: 'sMap', star: 'sRev' }[n];
      if (short && b.dataset.x !== 're') { b.setAttribute('aria-label', full0); b.title = full0; }
      b.innerHTML = ic(n || 'star') + '<span>' + E(short && b.dataset.x !== 're' ? tx(short) : full0) + '</span>';
      b.classList.add('lxa');
    });
  }

  function heroCta() {
    var hb = $('.hero p .btn'); if (!hb) return;
    var full = (typeof L !== 'undefined' && L.length);
    hb.innerHTML = ic('bag') + '<span>' + E(full ? NOEMO(T('Voir mon panier')) : tx('order')) + '</span>';
    hb.classList.add('cta');
  }

  /* ---------- Mise en page : carte plus haut, WhatsApp dans la barre, plan dans le bas de page ---------- */
  function designFix() {
    /* le bandeau « livraison prochainement » passe sous la carte : les catégories arrivent plus tôt */
    var dv = $('#delv'), ft = $('.ft');
    if (dv && ft && dv.nextElementSibling !== ft) ft.parentElement.insertBefore(dv, ft);
    /* WhatsApp dans la barre du haut (toujours visible, ne cache plus la carte) */
    var wn = String(cfg('WA') || '').replace(/\D/g, ''), row = $('.navrow');
    var nw = $('.navwa');
    if (!wn) { if (nw) nw.remove(); }
    else if (row) {
      if (!nw) { nw = document.createElement('a'); nw.className = 'navwa'; nw.target = '_blank'; nw.rel = 'noopener'; nw.innerHTML = ic('wa'); row.appendChild(nw); }
      nw.href = 'https://wa.me/' + wn + '?text=' + encodeURIComponent(tx('wamsg'));
      nw.setAttribute('aria-label', tx('waf')); nw.title = tx('waf');
    }
    /* bas de page : plan Google Maps + itinéraire */
    if (ft && !$('.ftmap', ft)) {
      var q = encodeURIComponent("Haythem, Chau. d'Anvers 25A, 1000 Bruxelles");
      var box = document.createElement('div'); box.className = 'ftmap';
      box.innerHTML = '<h3>' + ic('pin') + '<span></span></h3><iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + q + '&output=embed" title="Google Maps"></iframe>' +
        '<a class="btn g ftgo" target="_blank" rel="noopener" href="' + E(cfg('maps') || ('https://maps.google.com/?q=' + q)) + '">' + ic('pin') + '<span></span></a>';
      var lg = $('.flogo', ft); if (lg && lg.nextSibling) ft.insertBefore(box, lg.nextSibling); else ft.appendChild(box);
    }
    var fm = $('.ftmap', ft);
    if (fm) { $('h3 span', fm).textContent = tx('findus'); $('.ftgo span', fm).textContent = tx('sMap'); }
  }

  function heroFix() {
    if (!$('.hero')) return;
    document.body.classList.add('lux');
    langBox(); statusFix(); rating(); actions(); heroCta(); waFloat();
    var dv = $('#delv .dvi'); if (dv && !dv.dataset.lx) { dv.dataset.lx = 1; dv.innerHTML = ic('truck'); }
    /* ordre : héros → incontournables → bannière → livraison → carte */
    var gal = $('.gal'), hero = $('.hero');
    if (gal && hero && hero.nextElementSibling !== gal) hero.insertAdjacentElement('afterend', gal);
    var q = $('#q'); if (q) q.placeholder = tx('search');
    /* photo d'ambiance derrière le logo (si aucune photo n'est choisie dans les réglages) */
    if (!cfg('heroBg') && !hero.style.getPropertyValue('--herop')) {
      var g = $('.gs .gc[data-go="c8"]') || $('.gs .gc');
      var u = g && (g.dataset.bg || (g.style.backgroundImage || '').replace(/^url\(["']?/, '').replace(/["']?\)$/, ''));
      if (u) hero.style.setProperty('--herop', "url('" + u.replace(/'/g, '%27') + "')");
    }
  }

  /* ---------- 3. Incontournables : les vrais plats les plus vendus ---------- */
  var BEST = ['Dürüm Chawarma', 'Tacos Poulet', 'Kapsalon Poulet', 'Assiette Mixte', 'Grillade maison', 'Tajine kefta', 'Dürüm Poulet', 'Menu Poulet', 'Sandwich Chawarma'];
  /* REAL : plats vraiment les plus commandés (comptés par plus.js) ; seuls eux reçoivent le ruban « Le plus commandé » */
  var REAL = {};
  function bestItems() {
    REAL = {};
    if (typeof I === 'undefined') return [];
    var all = Object.keys(I).map(function (k) { return I[k]; }).filter(function (it) { return it && !it.out && !it.isOpt; });
    var out = [], seen = {};
    var push = function (it) { if (it && !seen[it.id] && out.length < 6 && IMG(it)) { seen[it.id] = 1; out.push(it); } };
    /* 1) ceux que plus.js marque « Le plus commandé » (vraies commandes) */
    $$('.it .rib.top, .it .hfb.top').forEach(function (b) { var m = b.closest('.it'); var pv = m && m.querySelector('[data-pv]'); if (pv && I[pv.dataset.pv]) { REAL[I[pv.dataset.pv].id] = 1; push(I[pv.dataset.pv]); } });
    /* 2) puis la sélection de la maison */
    BEST.forEach(function (n) {
      var k = nk(n);
      push(all.filter(function (it) { return nk(full(it)) === k; })[0] || all.filter(function (it) { return nk(full(it)).indexOf(k) === 0; })[0]);
    });
    return out;
  }
  function bestRow() {
    var gal = $('.gal'); if (!gal) return;
    var h2 = $('h2', gal); if (h2) h2.textContent = NOEMO(h2.textContent);
    var row = $('.bsx', gal);
    if (!row) { row = document.createElement('div'); row.className = 'bsx'; gal.appendChild(row); }
    var its = bestItems();
    gal.classList.toggle('hasbs', its.length > 2);
    if (its.length <= 2) { row.innerHTML = ''; return; }
    row.innerHTML = its.map(function (it, i) {
      var u = IMG(it);
      return '<article class="bc" style="--i:' + i + '" data-pv="' + E(it.id) + '" role="button" tabindex="0">' +
        '<i class="bci"' + (typeof bg === 'function' ? bg(u, i < 2) : ' style="background-image:url(\'' + E(u) + '\')"') + '></i>' +
        (i < 3 && REAL[it.id] ? '<em class="rib">' + ic('star') + E(tx('top')) + '</em>' : '') +
        '<div class="bcx"><b>' + E(TN(full(it))) + '</b>' + (function () { var d = ''; try { d = NOEMO(descOf(it)); } catch (e) {} return d ? '<em class="bcd">' + E(d) + '</em>' : ''; })() + '<span><small>' + eur(it.p) + '</small>' +
        '<span class="bca" aria-label="' + E(tx('add')) + '">' + ic('plus') + '</span></span></div></article>';
    }).join('');
    try { $$('.bci[data-bg]', row).forEach(function (el) { if (typeof bgOn === 'function') bgOn(el); }); } catch (e) {}
  }

  /* ---------- 1 & 4. Carte : icônes, badges en ruban, pas de bouton « i » ---------- */
  function menuFix() {
    if (typeof cats === 'undefined') return;
    var byId = {}; cats.forEach(function (c) { byId['c' + c.i] = c; });
    $$('#chips .chip[data-k]').forEach(function (ch) {
      var c = byId[ch.dataset.k]; if (!c) return;
      ch.innerHTML = cart(c.n) + '<span>' + E(CL(c)) + '</span>';
    });
    $$('#carte > section').forEach(function (s) {
      var c = byId[s.id], h = $('h2', s); if (!c || !h || h.dataset.lx) return;
      h.dataset.lx = 1; h.innerHTML = '<span class="ci">' + cartIn(c.n) + '</span><span>' + E(CL(c)) + '</span>';
      $$('.nt', s).forEach(function (n) { var t = NOEMO(n.textContent); if (t !== n.textContent.trim()) { n.innerHTML = ic(/frite|friet|fries|patat|بطاط/i.test(t) ? 'check' : 'menu') + '<span>' + E(t) + '</span>'; n.classList.add('lxn'); } });
    });
    $$('#carte .pvb').forEach(function (b) { b.remove(); });
    ribFix();
    var tip = $('#pvtip'); if (tip && !tip.dataset.lx) { tip.dataset.lx = 1; tip.innerHTML = ic('hand') + '<span>' + E(tip.textContent) + '</span>'; }
    bestRow();
    descFix();
    accFix();
    plusFix();
    bsAuto();
  }

  /* ---------- 6. Carte en accordéon : chaque catégorie fermée, on la touche pour l'ouvrir ---------- */
  var OPEN = '';                      /* catégorie ouverte (gardée quand on change de langue) */
  var lzo = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { var el = e.target; el.style.backgroundImage = "url('" + el.dataset.lbg.replace(/'/g, '%27') + "')"; lzo.unobserve(el); } });
  }, { rootMargin: '300px 0px' }) : null;
  /* photo choisie pour chaque catégorie (la plus belle, sans canette de marque) */
  var CATPH = [[/durum/, 'd-chawarma'], [/sandw/, 's-chawarma'], [/panini/, 'p-kefta'], [/taco/, 'tacos-kefta'], [/kapsalon/, 'kapsalon-poulet'], [/^menu/, 'menus-mixte'],
    [/bicky/, 'bicky-hamburger'], [/assiet/, 'assiettes-mixte'], [/boisson/, 'b-the-a-la-menthe-1'], [/suppl/, 'supplements-cote-dagneau']];
  function catPhoto(sec) {
    var c0 = (typeof cats !== 'undefined') && cats.filter(function (c) { return 'c' + c.i === sec.id; })[0];
    if (c0) {
      var k = nk(c0.n);
      for (var j = 0; j < CATPH.length; j++) if (CATPH[j][0].test(k)) {
        var want = '/' + CATPH[j][1], hit = $$('.it [data-pv]', sec).map(function (m) { return I[m.dataset.pv] && IMG(I[m.dataset.pv]); }).filter(function (x) { return x && x.indexOf(want) > -1; })[0];
        if (hit) return hit;
      }
    }
    var g = $('.gs .gc[data-go="' + sec.id + '"]');
    var u = g && (g.dataset.bg || (g.style.backgroundImage || '').replace(/^url\(["']?/, '').replace(/["']?\)$/, ''));
    if (u) return u;
    var ms = $$('.it:not(.out) [data-pv]', sec);
    for (var i = 0; i < ms.length; i++) { var it = I[ms[i].dataset.pv]; var x = it && IMG(it); if (x) return x; }
    return '';
  }
  function navH() { var n = $('.nav'), cb = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cbh')) || 0; var c = $('#cbar'); if (!c || c.hidden || !c.offsetHeight) cb = 0; return (n ? n.offsetHeight : 0) + cb; }
  function setOpen(sec, on) {
    sec.classList.toggle('on', on);
    var h = $('.acch', sec); if (h) h.setAttribute('aria-expanded', on ? 'true' : 'false');
    var b = $('.accb', sec); if (b) b.inert = !on;
    if (on) {
      /* grand bandeau de la catégorie ouverte : la photo en pleine taille (la vignette utilisait la petite version) */
      var ap = $('.acp', sec), bgu = ap && ap.style.backgroundImage;
      if (bgu && bgu.indexOf('/sm/') > -1) { var full = bgu.replace('/sm/', '/'), pre = new Image(); pre.onload = function () { if (sec.classList.contains('on')) ap.style.backgroundImage = full; }; pre.src = full.replace(/^url\(["']?|["']?\)$/g, ''); }
    }
    if (on) { OPEN = sec.id; try { $$('.ph[data-bg], .ph.lz', sec).forEach(function (el) { if (typeof bgOn === 'function') bgOn(el); }); } catch (e) {} }
    else { if (OPEN === sec.id) OPEN = ''; sec.classList.remove('vtd'); }
    $$('.chip[data-k]').forEach(function (c) { c.classList.toggle('on', c.dataset.k === OPEN); });
    /* classe posée sur la barre du haut seulement (sur <body>, elle faisait recalculer toute la page) */
    var nv = $('.nav'); if (nv) nv.classList.toggle('catopen', !!OPEN);
    if (on) setTimeout(centerChip, 60);
    /* la puce de la catégorie choisie s'illumine dans la barre */
    if (on) setTimeout(function () { var c = $('.chip[data-k="' + sec.id + '"]'); if (!c) return; c.classList.remove('fxon'); void c.offsetWidth; c.classList.add('fxon'); setTimeout(function () { c.classList.remove('fxon'); }, 700*(window.HFT||1)); }, 160);
  }
  /* la catégorie ouverte est toujours bien visible au milieu de la barre */
  function centerChip(id) {
    id = typeof id === 'string' ? id : OPEN;
    var cs = $('#chips'), t = id && $('.chip[data-k="' + id + '"]', cs); if (!cs || !t) return;
    var d = t.getBoundingClientRect().left - cs.getBoundingClientRect().left - (cs.clientWidth - t.offsetWidth) / 2;
    cs._lx = 1; try { cs.scrollTo({ left: cs.scrollLeft + d, behavior: 'smooth' }); } catch (e) { cs.scrollLeft += d; } cs._lx = 0;
  }
  /* ---------- Retour facile vers toutes les catégories ---------- */
  var pushed = false;
  function backFix() {
    var ch = $('#chips'); if (!ch) return;
    /* le bouton est placé À CÔTÉ de la barre qui défile (pas dedans) : il ne cache plus aucune catégorie */
    var row = ch.parentElement;
    if (!row.classList.contains('chiprow')) { row = document.createElement('div'); row.className = 'chiprow'; ch.parentElement.insertBefore(row, ch); row.appendChild(ch); }
    var old = $('.cback', ch); if (old) old.remove();
    /* l'ancien suivi au défilement (fx.js) recentrait la barre sur la tuile visible, pas sur la catégorie ouverte : on ne garde que notre centrage */
    if (!ch._lxs) { ch._lxs = 1; var o0 = ch.scrollTo; ch.scrollTo = function () { if (ch._lx) return o0.apply(ch, arguments); }; }
    var b = $('.cbk', row);
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'cbk'; b.onclick = function (e) { e.stopPropagation(); toGrid(); }; row.insertBefore(b, ch); }
    b.innerHTML = ic('back') + '<span>' + E(tx('cats')) + '</span>'; b.setAttribute('aria-label', tx('allc')); b.title = tx('allc');
    $$('#carte > section.acc').forEach(function (sec) {
      var a = $('.accback', sec);
      if (!a) { a = document.createElement('button'); a.type = 'button'; a.className = 'accback'; a.onclick = function () { toGrid(); }; sec.insertBefore(a, sec.firstChild); }
      a.innerHTML = ic('back') + '<span>' + E(tx('allc')) + '</span>';
    });
  }
  /* ---------- Transition fluide entre les catégories ----------
     La vignette touchée « s'agrandit » jusqu'à la catégorie ouverte, les autres glissent à leur nouvelle place
     (View Transitions, Chrome / Samsung Internet / Safari récents). Ailleurs : l'ancienne animation. */
  var MORPH = false;
  function jump(y) { var h = document.documentElement, o = h.style.scrollBehavior; h.style.scrollBehavior = 'auto'; window.scrollTo(0, Math.max(0, y)); h.style.scrollBehavior = o; }
  /* seule la catégorie touchée « s'agrandit » ; le reste de la page passe en fondu.
     Les barres du haut et le panier restent au-dessus pendant l'animation. */
  var BARS = [['#cbar', 'hf-cbar'], ['.nav', 'hf-nav'], ['#bar', 'hf-bar']];
  function morph(fn, sec) {
    var car = $('#carte'), h = sec && $('.acch', sec);
    if (MORPH || !car || !h || !document.startViewTransition || document.body.classList.contains('qon') ||
        (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return false;
    var named = [];
    var nm = function (el, n) { if (el && el.offsetParent !== null || (el && getComputedStyle(el).position === 'fixed')) { el.style.viewTransitionName = n; named.push(el); } };
    nm(h, 'hf-cat');
    BARS.forEach(function (b) { nm($(b[0]), b[1]); });
    MORPH = true; car.classList.add('vt');
    /* pendant et après la transition, les plats sont affichés directement (pas de page vide qui assombrit l'écran) */
    sec.classList.add('vtd');
    var end = function () {
      MORPH = false;
      car.classList.remove('vt');
      requestAnimationFrame(barSpy); named.forEach(function (el) { el.style.viewTransitionName = ''; });
    };
    try {
      var vt = document.startViewTransition(fn);
      vt.finished.then(end, end);
    } catch (e) { end(); return false; }
    return true;
  }
  /* referme la catégorie ouverte et remonte à la grille des catégories */
  function toGrid(fromHistory) {
    var sec = OPEN && document.getElementById(OPEN), car = $('#carte');
    var t = $('#acctip') || car;
    var done = sec && car && morph(function () {
      setOpen(sec, false);
      if (t) jump(t.getBoundingClientRect().top + window.pageYOffset - navH() - 6);
    }, sec);
    if (!done) {
      if (sec && car) { car.classList.add('noanim'); setOpen(sec, false); void car.offsetHeight; requestAnimationFrame(function () { car.classList.remove('noanim'); }); }
      if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - navH() - 6, behavior: 'smooth' });
    }
    if (pushed && !fromHistory) { pushed = false; try { history.back(); } catch (e) {} }
    if (fromHistory) pushed = false;
  }
  /* bouton « retour » du téléphone : referme la catégorie au lieu de quitter le site */
  function pushCat() { if (pushed) return; try { history.pushState({ hfcat: 1 }, ''); pushed = true; } catch (e) {} }
  addEventListener('popstate', function () {
    if (!pushed) return;
    if ($$('.ov.on, #pv.on, #sh.on, #dr.on').length) { pushed = false; if (OPEN) pushCat(); return; }
    if (OPEN) toGrid(true); else pushed = false;
  });
  /* ouvre une catégorie (et referme les autres) ; scroll : 'top' = amener le titre en haut, 'keep' = garder le titre à sa place */
  function openSec(sec, scroll) {
    var car = $('#carte'); if (!sec || !car) return;
    pushCat();
    var hd = $('.acch', sec), y0 = hd ? hd.getBoundingClientRect().top : 0;
    if (morph(function () {
      $$('#carte > section.acc.on').forEach(function (o) { if (o !== sec) setOpen(o, false); });
      setOpen(sec, true);
      if (scroll === 'top' || !hd) jump(sec.getBoundingClientRect().top + window.pageYOffset - navH() - 8);
      else {
        var t = hd.getBoundingClientRect().top, keep = window.pageYOffset + (t - y0);
        /* si le titre arrive trop bas, on le remonte pour voir les plats */
        if (y0 > window.innerHeight * 0.45 || y0 < navH()) keep = window.pageYOffset + t - navH() - 8;
        jump(keep);
      }
    }, sec)) return;
    car.classList.add('noanim');
    $$('#carte > section.acc.on').forEach(function (o) { if (o !== sec) setOpen(o, false); });
    void car.offsetHeight;
    if (scroll === 'keep' && hd) { var d = hd.getBoundingClientRect().top - y0; if (Math.abs(d) > 1) window.scrollBy(0, d); }
    requestAnimationFrame(function () { car.classList.remove('noanim'); setOpen(sec, true); });
    if (scroll === 'top') {
      var y = sec.getBoundingClientRect().top + window.pageYOffset - navH() - 8;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else if (hd) {
      /* si le titre est trop bas, on le remonte un peu pour voir les plats */
      setTimeout(function () { var t = hd.getBoundingClientRect().top; if (t > window.innerHeight * 0.45) window.scrollTo({ top: window.pageYOffset + t - navH() - 8, behavior: 'smooth' }); }, 80);
    }
  }
  function closeSec(sec, fromBottom) {
    if (pushed) { pushed = false; try { history.back(); } catch (e) {} }
    var hd = $('.acch', sec);
    if (morph(function () {
      setOpen(sec, false);
      if (fromBottom && hd) jump(sec.getBoundingClientRect().top + window.pageYOffset - navH() - 8);
    }, sec)) return;
    if (fromBottom && hd) {
      var car = $('#carte'); car.classList.add('noanim'); setOpen(sec, false); void car.offsetHeight;
      window.scrollTo({ top: sec.getBoundingClientRect().top + window.pageYOffset - navH() - 8 });
      requestAnimationFrame(function () { car.classList.remove('noanim'); });
    } else setOpen(sec, false);
  }
  function accFix() {
    var car = $('#carte'); if (!car || typeof cats === 'undefined') return;
    car.classList.add('accm');
    var byId = {}; cats.forEach(function (c) { byId['c' + c.i] = c; });
    $$('#carte > section').forEach(function (sec) {
      if (sec.classList.contains('acc')) return;
      var c = byId[sec.id], h2 = $('h2', sec); if (!c || !h2) return;
      sec.classList.add('acc');
      /* contenu repliable */
      var body = document.createElement('div'); body.className = 'accb'; body.id = sec.id + '-b';
      var inner = document.createElement('div'); inner.className = 'acci';
      while (h2.nextSibling) inner.appendChild(h2.nextSibling);
      var cl = document.createElement('button'); cl.type = 'button'; cl.className = 'accx';
      cl.innerHTML = ic('up') + '<span>' + E(tx('close')) + ' · ' + E(CL(c)) + '</span>';
      cl.onclick = function () { closeSec(sec, true); };
      inner.appendChild(cl);
      body.appendChild(inner); sec.appendChild(body);
      /* en-tête : photo, icône, nom, nombre de plats, prix de départ */
      var ids = $$('.it [data-pv]', inner).map(function (m) { return m.dataset.pv; });
      var n = ids.length, prices = ids.map(function (id) { return I[id] && !I[id].out ? +I[id].p : NaN; }).filter(function (x) { return x > 0; });
      var min = prices.length ? Math.min.apply(null, prices) : 0;
      var u = catPhoto(sec);
      h2.className = 'acch'; h2.setAttribute('role', 'button'); h2.tabIndex = 0;
      h2.setAttribute('aria-expanded', 'false'); h2.setAttribute('aria-controls', body.id);
      if (u && typeof SMU === 'function') u = SMU(u);   /* vignette : petite version de la photo */
      h2.innerHTML = '<i class="acp"' + (u ? ' data-lbg="' + E(u) + '"' : '') + '></i>' +
        '<span class="ci">' + cartIn(c.n) + '</span>' +
        '<span class="acn"><b>' + E(CL(c)) + '</b><small>' + n + ' ' + E(tx(n > 1 ? 'plats' : 'plat')) + (min ? ' · ' + E(tx('from')) + ' ' + eur(min) : '') + '</small></span>' +
        '<span class="acv">' + ic('down') + '</span>';
      var ph = $('.acp', h2);
      if (u) { if (lzo) lzo.observe(ph); else ph.style.backgroundImage = "url('" + u + "')"; }
      body.inert = true;
    });
    var tip = $('#pvtip');
    if (!$('#acctip')) { var t = document.createElement('p'); t.id = 'acctip'; t.className = 'acctip'; car.insertBefore(t, car.firstChild); }
    $('#acctip').innerHTML = ic('hand') + '<span>' + E(tx('tapc')) + '</span>';
    if (tip) tip.remove();   /* le conseil « touchez un plat » apparaît maintenant dans chaque catégorie ouverte */
    if (OPEN && document.getElementById(OPEN)) setOpen(document.getElementById(OPEN), true);
    else $$('.chip[data-k]').forEach(function (c) { c.classList.remove('on'); });
    qSync();
    backFix();
  }
  function qSync() { var q = $('#q'); document.body.classList.toggle('qon', !!(q && q.value.trim())); }
  /* toucher un titre : ouvrir / fermer */
  document.addEventListener('click', function (e) {
    var h = e.target.closest && e.target.closest('#carte .acch'); if (!h) return;
    var sec = h.parentElement;
    if (document.body.classList.contains('qon')) return;
    if (sec.classList.contains('on')) closeSec(sec, true); else openSec(sec, 'top');
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('acch')) { e.preventDefault(); e.target.click(); }
  });
  /* barre des catégories, bannière, incontournables : ouvrent la bonne catégorie */
  document.addEventListener('click', function (e) {
    if (!e.target.closest || e.target.closest('[data-x],[data-pv],[data-bn]')) return;
    var t = e.target.closest('.chip[data-k], [data-go]'); if (!t) return;
    var id = t.dataset.k || t.dataset.go, sec = document.getElementById(id);
    if (!sec || !sec.classList.contains('acc')) return;
    e.stopPropagation(); e.preventDefault();
    if (document.body.classList.contains('qon')) { var q = $('#q'); q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); }
    openSec(sec, 'top');

  }, true);
  /* la barre des catégories suit le défilement : la catégorie qui passe en haut de l'écran est entourée d'or
     et centrée dans la barre ; la catégorie ouverte reste en or plein */
  var barCur = '', barTick = false;
  function barSpy() {
    barTick = false;
    if (MORPH || !$('#carte.accm')) return;   /* pendant une transition : rien (elle est rejouée à la fin) */
    $$('.chip[data-k]').forEach(function (c) { var a = c.dataset.k === OPEN; if (c.classList.contains('on') !== a) c.classList.toggle('on', a); });
    if (document.body.classList.contains('qon')) return;
    var n = $('.nav'), line = (n ? n.getBoundingClientRect().bottom : 120) + 40, cur = '';
    var secs = $$('#carte > section.acc');
    for (var i = 0; i < secs.length; i++) { var r = secs[i].getBoundingClientRect(); if (r.top <= line && r.bottom > line) { cur = secs[i].id; break; } }
    if (!cur && secs.length && secs[0].getBoundingClientRect().top > line) cur = '';   /* au-dessus de la carte */
    else if (!cur) return;                                                               /* entre deux rangées : on ne bouge pas */
    if (cur === barCur) return;
    barCur = cur;
    $$('.chip[data-k]').forEach(function (c) { c.classList.toggle('vu', !!cur && c.dataset.k === cur); });
    if (cur) centerChip(cur); else { var cs = $('#chips'); if (cs) { cs._lx = 1; try { cs.scrollTo({ left: 0, behavior: 'smooth' }); } catch (e) { cs.scrollLeft = 0; } cs._lx = 0; } }
  }
  addEventListener('scroll', function () { if (!barTick) { barTick = true; requestAnimationFrame(barSpy); } }, { passive: true });
  /* recherche : tous les résultats visibles, catégories ouvertes */
  document.addEventListener('input', function (e) { if (e.target && e.target.id === 'q') qSync(); });
  function ribFix() {
    var hf = $$('#carte .hfb'); if (!hf.length) return;
    $$('#carte .rib').forEach(function (r) { r.remove(); });
    /* « Le plus commandé » : 3 plats maximum, un par catégorie, sinon il ne veut plus rien dire */
    var seenSec = {}, tops = 0;
    hf.forEach(function (b) {
      if (!b.classList.contains('top')) return;
      var sc = b.closest('section'), id = sc ? sc.id : '';
      if (tops >= 3 || seenSec[id]) { b.classList.remove('top'); b.classList.add('drop'); return; }
      seenSec[id] = 1; tops++;
    });
    hf.forEach(function (b) {
      if (b.classList.contains('drop')) { b.remove(); return; }
      var it = b.closest('.it'); if (!it) return;
      var top = b.classList.contains('top');
      var r = document.createElement('em'); r.className = 'rib ' + (top ? 'top' : 'new');
      r.innerHTML = ic(top ? 'star' : 'plus') + '<span>' + E(tx(top ? 'top' : 'nw')) + '</span>';
      b.remove(); var old = $('.rib', it); if (old) old.remove(); it.appendChild(r);
    });
  }

  /* ---------- Fiche produit en tiroir depuis le bas ---------- */
  function pvFix() {
    var el = $('#pv'); if (!el) return;
    el.classList.add('lxs');
    var c = $('.pvc', el); if (!c) return;
    if (!$('.pvh', c)) { var h = document.createElement('i'); h.className = 'pvh'; h.setAttribute('aria-hidden', 'true'); c.insertBefore(h, c.firstChild); }
    var sm = $('.pvi small', c);
    if (sm && typeof cats !== 'undefined') {
      var t = NOEMO(sm.textContent), cc = cats.filter(function (k) { return NOEMO(T(k.l)) === t || k.l === t; })[0];
      sm.innerHTML = (cc ? cart(cc.n) : ic('menu')) + '<span>' + E(t) + '</span>';
    }
    $$('.pvb .nt', c).forEach(function (n) { var t = NOEMO(n.textContent); n.innerHTML = ic('check') + '<span>' + E(t) + '</span>'; n.classList.add('lxn'); });
    var a = $('.pvb .alg', c);
    if (a && a.firstChild && a.firstChild.nodeType === 3 && NOEMO(a.firstChild.textContent) !== a.firstChild.textContent.trim()) {
      a.firstChild.textContent = ''; a.insertAdjacentHTML('afterbegin', ic('alert', 'al'));
    }
    if (!c.dataset.sw) {
      c.dataset.sw = 1;
      var y0 = null, dy = 0;
      c.addEventListener('touchstart', function (e) { y0 = c.scrollTop <= 0 ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
      c.addEventListener('touchmove', function (e) {
        if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0);
        if (dy > 0) { c.style.transition = 'none'; c.style.transform = 'translateY(' + dy + 'px)'; }
      }, { passive: true });
      c.addEventListener('touchend', function () {
        if (y0 === null) return; c.style.transition = ''; c.style.transform = '';
        if (dy > 110 && typeof closePV === 'function') closePV(); y0 = null;
      }, { passive: true });
    }
  }

  /* ---------- Derniers emojis (panier, composition, paiement, bas de page, messages) ---------- */
  var EMAP = { '\u{1F552}': 'clock', '\u{1F550}': 'clock', '⏰': 'clock', '⏱': 'clock', '⚡': 'zap', '\u{1F4B6}': 'cash', '\u{1F4B5}': 'cash', '\u{1F512}': 'lock',
    '\u{1F5D1}': 'trash', '\u{1F370}': 'ice', '\u{1F368}': 'ice', '\u{1F366}': 'ice', '\u{1F964}': 'cup', '\u{1F35F}': 'fries', '\u{1F32F}': 'wrap', '\u{1F956}': 'baguette', '\u{1F6AB}': 'ban',
    '⚠': 'alert', '\u{1F4F2}': 'phone', '\u{1F4DE}': 'phone', '✅': 'check', '✔': 'check', '\u{1F501}': 'again', '\u{1F6CD}': 'bag', '\u{1F6D2}': 'bag', '\u{1F4CD}': 'pin',
    '⭐': 'star', '\u{1F31F}': 'star', '\u{1F4B3}': 'card', '\u{1F4DD}': 'note', '\u{1F9FE}': 'note', '\u{1F96B}': 'pot', '\u{1F957}': 'leaf', '➕': 'plusc', '\u{1F525}': 'star',
    '\u{1F37D}': 'menu', '\u{1F468}': 'menu', '\u{1F6F5}': 'truck', '\u{1F4E6}': 'bag', '\u{1F514}': 'phone', '\u{1F44B}': 'hand', '\u270D': 'note', '\u{1F4CB}': 'note', '\u{1F381}': 'star', '\u{1F446}': 'hand', '\u{1F449}': 'hand', '\u{1F447}': 'hand', '\u261D': 'hand', '\u{1F389}': 'star', '\u{1F381}': 'star', '\u{1F60A}': 'star', '\u{1F64F}': 'star' };
  var LEAD = /^(\s*)([\p{Extended_Pictographic}☀-➿](?:[️‍]|[\p{Extended_Pictographic}])*)\s*/u;
  function deEmoji() {
    /* boutons « ✕ » (fermer) → icône vectorielle */
    $$('.ov:not(#adm) button, .ov:not(#adm) .chip').forEach(function (b) {
      if (b.childElementCount === 0 && /^\s*[\u2715\u2716\u00D7]\s*$/.test(b.textContent)) { b.innerHTML = ic('x', 'xi'); if (!b.getAttribute('aria-label')) b.setAttribute('aria-label', 'Fermer'); }
    });
    /* piments « 🌶️ » (niveau de piquant des sauces) → petits piments dessinés */
    $$('.ov:not(#adm), #ts').forEach(function (root) {
      var w0 = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t0, list0 = [];
      while ((t0 = w0.nextNode())) if (t0.textContent.indexOf('\u{1F336}') > -1 && !t0.parentElement.closest('#adm,textarea')) list0.push(t0);
      list0.forEach(function (node) {
        var parts = node.textContent.split(/((?:\u{1F336}\uFE0F?)+)/u), frag = document.createDocumentFragment();
        parts.forEach(function (pt) {
          if (!pt) return;
          var n = (pt.match(/\u{1F336}/gu) || []).length;
          if (n) { var sp = document.createElement('span'); sp.className = 'chl'; sp.setAttribute('aria-label', n + '/3'); sp.innerHTML = new Array(n + 1).join(ic('chili')); frag.appendChild(sp); }
          else frag.appendChild(document.createTextNode(pt));
        });
        node.parentNode.replaceChild(frag, node);
      });
    });
    $$('.ov:not(#adm), .ft, #trk, #ts').forEach(function (root) {
      if (root.closest('#adm')) return;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, todo = [];
      while ((n = w.nextNode())) {
        var pe = n.parentElement; if (!pe || pe.closest('#adm,script,style,textarea,option')) continue;
        var m = LEAD.exec(n.textContent); if (!m) continue;
        var k = Array.from(m[2])[0], nm = EMAP[k] || (/[\u{1F7E2}\u{1F534}\u{1F7E0}]/u.test(k) ? 'dot' : '');
        if (nm) todo.push([n, m, nm]);
      }
      todo.forEach(function (t) {
        var node = t[0], rest = node.textContent.slice(t[1][0].length);
        var span = document.createElement('span');
        span.innerHTML = t[2] === 'dot' ? '<i class="dot" aria-hidden="true"></i>' : ic(t[2], 'em');
        node.parentNode.insertBefore(span.firstChild, node);
        node.textContent = rest ? ' ' + rest : '';
        if (!rest) node.parentElement && node.parentElement.classList.add('emi');
      });
    });
  }
  try {
    var dq = 0;
    new MutationObserver(function () { if (dq) return; dq = requestAnimationFrame(function () { dq = 0; try { deEmoji(); } catch (e) {} }); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  } catch (e) {}

  /* ---------- Cartes : bouton doré « + » rond et ligne de description ---------- */
  function plusFix() {
    $$('#carte .ctl .add, #carte .ctl button[data-x^="inc|"]:only-child').forEach(function (b) {
      if (b.dataset.lp === b.textContent) return;
      var t = b.textContent.trim(), m = /^(\d+)\s*·\s*(.*)$/.exec(t), q = m ? m[1] : '', lab = (m ? m[2] : t) || tx('add');
      b.setAttribute('aria-label', lab); b.title = lab;
      b.innerHTML = ic('plus') + (q ? '<em class="qb">' + q + '</em>' : '');
      b.classList.add('plusb'); b.dataset.lp = b.textContent;
    });
  }
  function descFix() {
    if (typeof descOf !== 'function') return;
    $$('#carte .it').forEach(function (it) {
      if ($('.ds', it)) return;
      var m = $('[data-pv]', it), x = m && I[m.dataset.pv]; if (!x) return;
      var d = ''; try { d = descOf(x); } catch (e) {}
      d = NOEMO(d); if (!d) return;
      var b = $('b', m); if (!b) return;
      var sp = document.createElement('span'); sp.className = 'ds'; sp.textContent = d;
      b.insertAdjacentElement('afterend', sp);
    });
  }

  /* ---------- Incontournables : défilement automatique (remplace la bannière) ---------- */
  var bsT = 0;
  function bsAuto() {
    var row = $('.bsx'); if (!row || row.dataset.auto) return; row.dataset.auto = 1;
    var hold = 0;
    var stop = function () { hold = Date.now() + 4000; };
    ['touchstart', 'pointerdown', 'wheel'].forEach(function (ev) { row.addEventListener(ev, stop, { passive: true }); });
    clearInterval(bsT);
    bsT = setInterval(function () {
      var r = $('.bsx'); if (!r || Date.now() < hold || document.hidden) return;
      var rtl = getComputedStyle(r).direction === 'rtl'; /* relu à chaque fois : la langue (arabe) peut changer sans recharger la page */
      var bx = r.getBoundingClientRect(); if (bx.bottom < 0 || bx.top > innerHeight) return;
      var card = $('.bc', r); if (!card) return;
      var step = card.offsetWidth + 12, max = r.scrollWidth - r.clientWidth, cur = Math.abs(r.scrollLeft);
      var next = cur + step > max + 4 ? 0 : cur + step;
      r.scrollTo({ left: rtl ? -next : next, behavior: 'smooth' });
    }, 3800);
  }

  /* ---------- 5. Barre panier ---------- */
  function barFix() {
    plusFix();
    var bc = $('#bc'); if (!bc || typeof cnt !== 'function') return;
    var n = cnt();
    bc.innerHTML = ic('bag') + '<span>' + E(tx('cart')) + ' <b>(' + n + ')</b></span>';
  }

  /* ---------- Branchements ---------- */
  if (typeof applySiteSettings === 'function') {
    var _as = applySiteSettings;
    applySiteSettings = function () { var r = _as.apply(this, arguments); try { heroFix(); designFix(); } catch (e) { console.warn(e); } return r; };
  }
  if (typeof build === 'function') {
    var _b = build;
    build = function () { var r = _b.apply(this, arguments); try { menuFix(); heroFix(); designFix(); } catch (e) { console.warn(e); } return r; };
  }
  /* l'ancienne bannière (cachée) répétait les catégories et « Nos incontournables » : on la retire complètement de la page */
  if (typeof renderBan === 'function') {
    renderBan = function () { var b = $('#ban'); if (b) b.remove(); };
    try { var b0 = $('#ban'); if (b0) b0.remove(); } catch (e) {}
  }
  if (typeof heroBtn === 'function') {
    var _hb = heroBtn;
    heroBtn = function () { var r = _hb.apply(this, arguments); try { heroCta(); } catch (e) {} return r; };
  }
  if (typeof openPV === 'function') {
    var _pv = openPV;
    openPV = function () { var r = _pv.apply(this, arguments); try { pvFix(); } catch (e) {} return r; };
  }
  if (typeof upd === 'function') {
    var _u = upd;
    upd = function () { var r = _u.apply(this, arguments); try { barFix(); } catch (e) {} return r; };
  }

  /* ---------- Bouton WhatsApp flottant (toujours accessible, jamais gênant) ----------
     - apparaît seulement quand les boutons du haut ne sont plus visibles
     - se place au-dessus de la barre « Voir ma commande »
     - se cache quand une fenêtre est ouverte (plat, panier…) ou quand on écrit au clavier */
  function waFloat() {
    var wn = String(cfg('WA') || '').replace(/\D/g, '');
    var f = $('#waf');
    if (!wn) { if (f) f.remove(); return; }
    if (!f) {
      f = document.createElement('a'); f.id = 'waf'; f.target = '_blank'; f.rel = 'noopener';
      f.innerHTML = ic('wa') + '<span class="wft"></span>';
      document.body.appendChild(f);
      var ct = $('#ct-bar');
      if (ct && 'IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { es.forEach(function (e) { document.body.classList.toggle('ctvis', e.isIntersecting); }); }).observe(ct);
      }
      var plQ = false;
      var placeQ = function () { if (!plQ) { plQ = true; requestAnimationFrame(function () { plQ = false; place(); }); } };   /* une seule fois par image */
      var place = function () {
        var bar = $('#bar'), on = bar && bar.classList.contains('on');
        if (f.style.getPropertyValue('--wfb') !== '0px') f.style.setProperty('--wfb', '0px');
        var ov = $$('.ov.on, #dr.on, #sh.on, #pv.on').length > 0;
        var ae = document.activeElement, typing = ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName);
        var hide = ov || typing || document.body.classList.contains('ctvis') || document.body.classList.contains('k') || document.body.classList.contains('f');
        if (f.classList.contains('hid') !== hide) f.classList.toggle('hid', hide);
        /* panier visible : le bouton WhatsApp se range à côté de la barre « Voir ma commande », sur la même ligne */
        var wb = !!on && !hide; if (document.body.classList.contains('wabar') !== wb) document.body.classList.toggle('wabar', wb);
      };
      new MutationObserver(placeQ).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
      document.addEventListener('focusin', place); document.addEventListener('focusout', function () { setTimeout(place, 50); });
      var st0 = 0;
      addEventListener('scroll', function () {
        placeQ();
        if (!f.classList.contains('scr')) f.classList.add('scr'); clearTimeout(st0); st0 = setTimeout(function () { f.classList.remove('scr'); }, 650);   /* discret pendant le défilement */
      }, { passive: true });
      setTimeout(place, 300);
    }
    f.href = 'https://wa.me/' + wn + '?text=' + encodeURIComponent(tx('wamsg'));
    f.setAttribute('aria-label', tx('waf')); f.title = tx('waf');
    $('.wft', f).textContent = 'WhatsApp';
  }

  /* ---------- Panier : articles en premier (avec photo), puis retrait, puis paiement ; panier vide soigné ---------- */
  function cartFix() {
    var tk = $('#tk'); if (!tk) return;
    var th = $('.th', tk); if (!th) return;
    var empty = typeof L !== 'undefined' && !L.length;
    tk.classList.toggle('tke', empty);
    if (empty) {
      var e = document.createElement('div'); e.className = 'tkem';
      e.innerHTML = '<span class="tkei">' + ic('bag') + '</span><b>' + E(tx('empty')) + '</b><p>' + E(tx('emptyS')) + '</p>' +
        '<button type="button" class="btn">' + ic('menu') + '<span>' + E(tx('seeMenu')) + '</span></button>';
      $('button', e).onclick = function () {
        if (typeof closeD === 'function') closeD();
        setTimeout(function () { var c = $('#acctip') || $('#carte'); if (c) window.scrollTo({ top: c.getBoundingClientRect().top + pageYOffset - 140, behavior: 'smooth' }); }, 250);
      };
      th.insertAdjacentElement('afterend', e);
      return;
    }
    /* articles + suggestions + total juste sous le titre */
    var lines = $$('.ln', tk), after = th;
    var h = document.createElement('h4'); h.className = 'tkh'; h.innerHTML = ic('bag') + '<span>' + E(tx('items')) + '</span>';
    after.insertAdjacentElement('afterend', h); after = h;
    lines.forEach(function (ln) {
      var rm = $('[data-x^="crm|"]', ln), i = rm ? +rm.dataset.x.split('|')[1] : -1, it = i > -1 && L[i] && I[L[i].id], u = it && IMG(it);
      if (u && !$('.lnp', ln)) { var ph = document.createElement('i'); ph.className = 'lnp'; ph.style.backgroundImage = "url('" + u.replace(/'/g, '%27') + "')"; ln.insertBefore(ph, ln.firstChild); }
      after.insertAdjacentElement('afterend', ln); after = ln;
    });
    ['.ups2', '.loy', '.tot'].forEach(function (sel) { var el = $(sel, tk); if (el) { after.insertAdjacentElement('afterend', el); after = el; } });
    var seg = $('.seg', tk);
    if (seg && !$('.tkh2', tk)) { var h2 = document.createElement('h4'); h2.className = 'tkh tkh2'; h2.innerHTML = ic('clock') + '<span>' + E(tx('pick')) + '</span>'; seg.insertAdjacentElement('beforebegin', h2); }
    var pb = $('[data-x^="pay|"]', tk), ph4 = pb && pb.parentElement.previousElementSibling;
    if (ph4 && ph4.tagName === 'H4' && !ph4.classList.contains('tkh')) { var t4 = ph4.textContent; ph4.className = 'tkh tkh2'; ph4.innerHTML = ic('card') + '<span>' + E(t4) + '</span>'; }
    var gn = $('#gn', tk), nm = $('#nm', tk); if (gn && nm) (($('#wt', tk)) || nm).insertAdjacentElement('afterend', gn);
  }
  if (typeof draw === 'function') {
    var _dr = draw;
    draw = function () { var r = _dr.apply(this, arguments); try { cartFix(); } catch (e) { console.warn(e); } return r; };
  }

  /* toute la carte d'un plat s'ouvre (pas seulement la photo ou le nom) */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.closest || t.closest('.ctl,[data-x],[data-pv],a,button,input,textarea,select')) return;
    var it = t.closest('#carte .it'); if (!it || it.classList.contains('out')) return;
    var m = it.querySelector('[data-pv]'); if (m && typeof openPV === 'function') openPV(m.dataset.pv);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('bc')) { e.preventDefault(); e.target.click(); }
  });

  try { if ($('#carte') && $('#carte').children.length) { menuFix(); heroFix(); barFix(); designFix(); } } catch (e) { console.warn(e); }
  /* les badges de plus.js (vraies commandes) arrivent parfois après : ruban + carrousel mis à jour */
  try {
    var rt = 0, ca = $('#carte');
    if (ca && 'MutationObserver' in window) new MutationObserver(function (ms) {
      if (!ms.some(function (m) { return Array.prototype.some.call(m.addedNodes, function (n) { return n.nodeType === 1 && n.classList.contains('hfb'); }); })) return;
      clearTimeout(rt); rt = setTimeout(function () { try { ribFix(); bestRow(); } catch (e) {} }, 60);
    }).observe(ca, { childList: true, subtree: true });
  } catch (e) {}
})();

/* =====================================================================
   Animations de sélection : catégories, crudités, sauces, suppléments, boissons, modes, paiement…
   Les choix sont redessinés à chaque toucher : on retrouve le bouton touché après le redessin
   et on lui donne son petit effet (rebond doré + étincelles quand il est choisi, petit rebond quand il est retiré).
   ===================================================================== */
(function () {
  try {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var SEL = '.og button[data-x], .opts button[data-x], .seg button[data-x], #shk .chips .chip[data-x], .ctl .add, [data-x^="add|"]';
    var sparks = function (el) {
      var r = el.getBoundingClientRect(); if (!r.width) return;
      var n = 8, i, s;
      for (i = 0; i < n; i++) {
        s = document.createElement('i'); s.className = 'fxsp';
        var a = (Math.PI * 2 * i / n) + Math.random() * .5, d = 26 + Math.random() * 22;
        s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px');
        s.style.setProperty('--dy', (Math.sin(a) * d).toFixed(1) + 'px');
        s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px';
        s.style.animationDelay = (Math.random() * 60).toFixed(0) + 'ms';
        document.body.appendChild(s);
        (function (x) { setTimeout(function () { x.remove(); }, 800*(window.HFT||1)); })(s);
      }
    };
    var play = function (el, wasOn) {
      if (!el || !el.isConnected) return;
      var on = el.classList.contains('on'), cls = on && !wasOn ? 'fxon' : 'fxtap';
      el.classList.remove('fxon', 'fxtap'); void el.offsetWidth; el.classList.add(cls);
      clearTimeout(el._fxT); el._fxT = setTimeout(function () { el.classList.remove('fxon', 'fxtap'); }, 700*(window.HFT||1));
      if (cls === 'fxon' && el.closest('.og, .opts, .seg')) sparks(el);
    };
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest(SEL); if (!b) return;
      var dx = b.getAttribute('data-x'), dk = b.getAttribute('data-k'), wasOn = b.classList.contains('on');
      /* deux images plus tard : le redessin est fait, on retrouve le bouton (même data-x) */
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        var el = b.isConnected ? b : null;
        try {
          if (!el && dx) el = document.querySelector('[data-x="' + (window.CSS && CSS.escape ? CSS.escape(dx) : dx) + '"]');
          if (!el && dk) el = document.querySelector('.chip[data-k="' + dk + '"]');
        } catch (x) {}
        play(el, wasOn);
      }); });
    }, true);
  } catch (e) {}
})();

/* =====================================================================
   Fenêtres (Composer, panier, fiche produit…) : ouverture et fermeture fluides.
   - body.ovon   : une fenêtre est ouverte → la page derrière met ses animations en pause
   - body.ovfull : la fenêtre a fini de s'ouvrir → la page derrière est cachée (le téléphone a moins à dessiner)
     (avant, la page était cachée d'un coup dès le toucher : on voyait un « trou » noir pendant l'ouverture)
   ===================================================================== */
(function () {
  try {
    var t = 0;
    var sync = function () {
      var on = !!document.querySelector('.ov.on'), b = document.body;
      if (b.classList.contains('ovon') !== on) b.classList.toggle('ovon', on);
      clearTimeout(t);
      if (!on) { b.classList.remove('ovfull'); return; }
      if (!b.classList.contains('ovfull')) t = setTimeout(function () { if (document.querySelector('.ov.on')) b.classList.add('ovfull'); }, 460*(window.HFT||1));
    };
    var watch = function () {
      var mo = new MutationObserver(sync);
      document.querySelectorAll('.ov').forEach(function (o) { if (!o._ovw) { o._ovw = 1; mo.observe(o, { attributes: true, attributeFilter: ['class'] }); } });
    };
    watch(); sync();
    /* fenêtres ajoutées plus tard par le site */
    new MutationObserver(function (ms) { if (ms.some(function (m) { return m.addedNodes.length; })) watch(); }).observe(document.body, { childList: true });
  } catch (e) {}
})();

/* =====================================================================
   Vider le panier : les articles s'envolent un par un dans la corbeille (bouton « Vider »),
   la corbeille « avale » avec un petit sursaut, le total redescend à 0,00 €,
   puis le panier vide apparaît : le sac tombe en rebondissant, avec des étincelles dorées.
   ===================================================================== */
(function () {
  var RMq = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  window.HF_clearFx = function (done) {
    var tk = document.getElementById('tk'), fin = false;
    var end = function () {
      if (fin) return; fin = true;
      done();
      if (!tk) return;
      tk.classList.add('justclr');
      setTimeout(function () { tk.classList.remove('justclr'); }, 1600*(window.HFT||1));
      /* étincelles autour du sac */
      setTimeout(function () {
        var bag = tk.querySelector('.tkem .tkei'); if (!bag) return;
        var r = bag.getBoundingClientRect();
        for (var i = 0; i < 10; i++) {
          var s = document.createElement('i'); s.className = 'fxsp';
          var a = Math.PI * 2 * i / 10 + Math.random() * .4, d = 46 + Math.random() * 26;
          s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px'); s.style.setProperty('--dy', (Math.sin(a) * d).toFixed(1) + 'px');
          s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px';
          document.body.appendChild(s);
          (function (x) { setTimeout(function () { x.remove(); }, 900*(window.HFT||1)); })(s);
        }
      }, 430*(window.HFT||1));
    };
    try {
      if (!tk || (RMq && RMq.matches)) return end();
      var rows = [].slice.call(tk.querySelectorAll('.ln')), bin = tk.querySelector('[data-x="clr"]');
      if (!rows.length || !bin) return end();
      var b = bin.getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2;
      var st = Math.round(75*(window.HFT||1)), dur = Math.round(560*(window.HFT||1)), n = rows.length;
      rows.forEach(function (row, i) {
        var r = row.getBoundingClientRect();
        var dx = bx - (r.left + r.width / 2), dy = by - (r.top + r.height / 2);
        row.style.transformOrigin = '50% 50%';
        row.style.willChange = 'transform,opacity';
        row.style.transition = 'transform ' + dur + 'ms cubic-bezier(.55,-0.25,.75,.35) ' + (i * st) + 'ms,opacity ' + (dur - 120) + 'ms ease-in ' + (i * st + 160) + 'ms';
        void row.offsetWidth;
        row.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0) scale(.12) rotate(' + (i % 2 ? 14 : -14) + 'deg)';
        row.style.opacity = '0';
      });
      /* la corbeille avale chaque article */
      for (var k = 0; k < n; k++) setTimeout(function () { bin.classList.remove('gulp'); void bin.offsetWidth; bin.classList.add('gulp'); }, k * st + dur - 140);
      /* le total redescend jusqu'à 0,00 € */
      var tv = tk.querySelector('.tot span:last-child'), t0 = performance.now(), from = (typeof tot === 'function') ? tot() : 0, total = (n - 1) * st + dur;
      if (tv && from > 0 && typeof eur === 'function') (function step(t) {
        var p = Math.min(1, (t - t0) / total), v = from * (1 - (1 - Math.pow(1 - p, 3)));
        tv.textContent = eur(Math.max(0, v)); if (p < 1 && !fin) requestAnimationFrame(step);
      })(t0);
      setTimeout(end, total + 80);
    } catch (e) { end(); }
  };
})();

/* =====================================================================
   Mode « léger » automatique : si l'écran saccade vraiment (vieil iPad, téléphone ancien…),
   on passe en mode léger (html.lite, voir luxe.css) et on s'en souvient pour les visites suivantes.
   Mesure faite une seule fois, quelques secondes après l'ouverture, quand la page est au repos.
   ===================================================================== */
(function () {
  try {
    var d = document.documentElement;
    if (d.classList.contains('lite') || localStorage.getItem('hflite') === '0' || !window.requestAnimationFrame) return;
    var probe = function () {
      if (document.hidden) return;
      var n = 0, t0 = 0, last = 0, long = 0;
      var f = function (t) {
        if (!t0) { t0 = last = t; requestAnimationFrame(f); return; }
        if (t - last > 50) long++;
        last = t; n++;
        if (t - t0 < 2000) { requestAnimationFrame(f); return; }
        var avg = (t - t0) / n;
        if (!document.hidden && (avg > 26 || long > 12)) { d.classList.add('lite'); try { localStorage.setItem('hflite', '1'); } catch (e) {} }
      };
      requestAnimationFrame(f);
    };
    var go = function () { setTimeout(probe, 3500); };
    if (document.readyState === 'complete') go(); else addEventListener('load', go);
  } catch (e) {}
})();
