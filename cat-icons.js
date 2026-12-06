/* Haythem Food : icônes de catégories illustrées (médaillons dorés).
   Dessins vectoriels en couleurs chaudes, mêmes dégradés pour toute la série.
   HF_CAT(nom de catégorie) renvoie le SVG ; les dégradés sont ajoutés une seule fois dans la page. */
(function () {
  'use strict';
  var S = 'stroke="#4a2a0c" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"';
  var DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="hfG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#f3c85e"/><stop offset="1" stop-color="#b47a1c"/></linearGradient>' +
    '<linearGradient id="hfGs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8e1"/><stop offset=".5" stop-color="#e9c46a"/><stop offset="1" stop-color="#a8761f"/></linearGradient>' +
    '<linearGradient id="hfC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0cc"/><stop offset=".55" stop-color="#f2c27a"/><stop offset="1" stop-color="#cf8a3c"/></linearGradient>' +
    '<linearGradient id="hfT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd590"/><stop offset=".6" stop-color="#e39a43"/><stop offset="1" stop-color="#b0601f"/></linearGradient>' +
    '<linearGradient id="hfM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9814a"/><stop offset="1" stop-color="#6f3716"/></linearGradient>' +
    '<linearGradient id="hfV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8ec86"/><stop offset="1" stop-color="#4f8f2a"/></linearGradient>' +
    '<linearGradient id="hfR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a70"/><stop offset="1" stop-color="#c2361d"/></linearGradient>' +
    '<linearGradient id="hfY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a6"/><stop offset="1" stop-color="#f0b429"/></linearGradient>' +
    '<linearGradient id="hfK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe1e6"/><stop offset="1" stop-color="#f08aa0"/></linearGradient>' +
    '<radialGradient id="hfS" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7a3" stop-opacity=".55"/><stop offset="1" stop-color="#ffe7a3" stop-opacity="0"/></radialGradient>' +
    '</defs></svg>';

  /* petites pièces réutilisées */
  var fry = function (x, y, h, r) { return '<rect x="' + x + '" y="' + y + '" width="3.2" height="' + h + '" rx="1" transform="rotate(' + (r || 0) + ' ' + (x + 1.6) + ' ' + (y + h) + ')" fill="url(#hfY)" ' + S + '/>'; };
  var shine = '<ellipse cx="24" cy="22" rx="20" ry="18" fill="url(#hfS)"/>';

  var A = {
    /* Dürüm : galette roulée, papier doré en bas, garniture qui dépasse */
    wrap: '<g transform="translate(24 24) rotate(-28) scale(1.2) translate(-24 -23)">' +
      '<path d="M15 14h18v20a9 9 0 0 1-18 0z" fill="url(#hfC)" ' + S + '/>' +
      '<path d="M15.5 16c4 3 12 3 17 0" fill="none" stroke="#b5732f" stroke-width="1.1" stroke-linecap="round"/>' +
      '<ellipse cx="24" cy="14" rx="9" ry="4" fill="url(#hfM)" ' + S + '/>' +
      '<path d="M16 13c2-3 4-1 5-3 1.5 2 3 0 4.5 1.5 1.5-2 3.5-1 5.5.5" fill="none" stroke="#5e9a2e" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="21" cy="13.6" r="1.6" fill="url(#hfR)"/><circle cx="27.5" cy="14.2" r="1.4" fill="url(#hfR)"/>' +
      fry(22.5, 4.5, 8, -8) + fry(26, 5.5, 7, 10) +
      '<path d="M14.6 27l2.4 2 2.3-2.2 2.3 2.2 2.4-2.2 2.4 2.2 2.3-2.2 2.3 2.2 2.4-2V34a9 9 0 0 1-18.8 0z" fill="url(#hfGs)" ' + S + '/>' +
      '<path d="M18 34.5c2 2.5 9 2.5 12 0" fill="none" stroke="#fff6d8" stroke-width="1.1" stroke-linecap="round" opacity=".8"/>' +
      '</g>',
    /* Sandwich : baguette garnie */
    baguette: '<g transform="translate(24 24) rotate(-18) scale(1.08) translate(-24 -23)">' +
      '<path d="M4 27h40a4 4 0 0 1-4 5H8a4 4 0 0 1-4-5z" fill="url(#hfT)" ' + S + '/>' +
      '<path d="M5 26c3-2 5 1 8-1s5 1 8-1 5 1 8-1 5 1 8-1 4 1 6 0v2H5z" fill="url(#hfV)" ' + S + '/>' +
      '<rect x="7" y="22.6" width="34" height="3.2" rx="1.4" fill="url(#hfM)" ' + S + '/>' +
      '<circle cx="15" cy="22.8" r="2" fill="url(#hfR)" ' + S + '/><circle cx="27" cy="22.8" r="2" fill="url(#hfR)" ' + S + '/>' +
      '<path d="M4.5 22.5C4.5 15 12 13 24 13s19.5 2 19.5 9.5z" fill="url(#hfT)" ' + S + '/>' +
      '<path d="M11 18.2l3-2.6M19 17.4l3-2.6M27 17.4l3-2.6M35 18.2l3-2.6" stroke="#fff0cc" stroke-width="1.6" stroke-linecap="round"/>' +
      '</g>',
    /* Panini : pain pressé doré, marques de grill, fromage qui coule */
    panini: '<g transform="translate(24 24) rotate(-10) scale(1.08) translate(-24 -24)">' +
      '<path d="M5 20c0-3 3-5 7-5h24c4 0 7 2 7 5v8c0 3-3 5-7 5H12c-4 0-7-2-7-5z" fill="url(#hfT)" ' + S + '/>' +
      '<path d="M10 17l-3 5M16 16l-6 10M22 16l-8 13M28 16l-8 13M34 16l-8 13M40 17l-8 13M43 24l-5 7" stroke="#7a3f14" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>' +
      '<path d="M5.5 27c3 0 4 3 6 3s2-2 4-2 3 4 5 4 2-3 4-3 3 2 5 2 2-3 4-3 3 3 5 3 3-2 4.5-4" fill="none" stroke="url(#hfY)" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M9 18.5c4-1.5 10-1.8 14-1.6" stroke="#ffe9bf" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>' +
      '</g>',
    /* Tacos : coque en demi-lune garnie */
    taco: '<path d="M8 21c3-3 6-1 8-4 2 2 5-1 7 1 2-3 5-1 7-2 2 2 5 0 7 3 2 0 3 1 3 3H6c0-1 1-2 2-1z" fill="url(#hfV)" ' + S + '/>' +
      '<circle cx="16" cy="20" r="2.3" fill="url(#hfR)" ' + S + '/><circle cx="25" cy="19" r="2.3" fill="url(#hfR)" ' + S + '/><circle cx="33" cy="20.5" r="2.1" fill="url(#hfR)" ' + S + '/>' +
      '<path d="M10 23c3-2 6-1 9-2s7 0 10-1 7 1 9 3" fill="url(#hfM)" ' + S + '/>' +
      '<path d="M4 36a20 15 0 0 1 40 0z" fill="url(#hfT)" ' + S + '/>' +
      '<path d="M10 33a14 9 0 0 1 28 0" fill="none" stroke="#fff0cc" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>' +
      '<circle cx="15" cy="30" r=".9" fill="#9a5320"/><circle cx="24" cy="27" r=".9" fill="#9a5320"/><circle cx="33" cy="30" r=".9" fill="#9a5320"/><circle cx="20" cy="33" r=".9" fill="#9a5320"/><circle cx="29" cy="33" r=".9" fill="#9a5320"/>',
    /* Kapsalon : barquette de frites, viande, fromage fondu, salade */
    box: '<path d="M6 22h36l-4 16a3 3 0 0 1-3 2H13a3 3 0 0 1-3-2z" fill="url(#hfGs)" ' + S + '/>' +
      '<path d="M9 27h30M11 32h26" stroke="#8a5a12" stroke-width="1" opacity=".5"/>' +
      fry(10, 12, 11, -12) + fry(16, 10, 13, -4) + fry(33, 11, 12, 8) + fry(37, 13, 10, 14) +
      '<path d="M8 22c0-5 4-7 8-7 2-3 8-4 11-1 4-2 9 0 10 3 3 0 5 2 5 5z" fill="url(#hfM)" ' + S + '/>' +
      '<path d="M9 22c2 0 2 3 4 3s1-3 3-3 2 4 4 4 1-3 3-3 2 3 4 3 1-3 3-3 2 3 4 3 2-3 4-3" fill="url(#hfY)" ' + S + '/>' +
      '<path d="M15 16.5l3-1.5M22 14.5l2.5 1M29 15l3-1M34 17.5l2-1" stroke="#7cc043" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="20" cy="17" r="1.4" fill="url(#hfR)"/><circle cx="31" cy="16.5" r="1.4" fill="url(#hfR)"/>',
    /* Menu : formule plat + frites + boisson */
    menu: '<path d="M27 12h14l-2 28a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2z" fill="url(#hfR)" ' + S + '/>' +
      '<path d="M27.6 20h12.8l-.5 6H28.1z" fill="#fff1d6" ' + S + '/>' +
      '<rect x="26" y="9.5" width="16" height="3.4" rx="1.4" fill="url(#hfGs)" ' + S + '/>' +
      '<path d="M35 9.5 37 3h4" fill="none" stroke="#4a2a0c" stroke-width="2.6" stroke-linecap="round"/><path d="M35 9.5 37 3h4" fill="none" stroke="#fff3c4" stroke-width="1.2" stroke-linecap="round"/>' +
      fry(8, 13, 12, -10) + fry(12, 11, 14, -3) + fry(16, 12, 13, 5) + fry(19.5, 14, 11, 12) +
      '<path d="M6 23h18l-2.4 17a2 2 0 0 1-2 1.6H10.4a2 2 0 0 1-2-1.6z" fill="url(#hfGs)" ' + S + '/>' +
      '<path d="M10 31l2.5-2.5 2.5 2.5 2.5-2.5 2.5 2.5" fill="none" stroke="#c2361d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    /* Bicky / burger */
    burger: '<path d="M6 22a18 13 0 0 1 36 0z" fill="url(#hfT)" ' + S + '/>' +
      '<g fill="#fff3d0" stroke="#a96a2a" stroke-width=".6"><ellipse cx="16" cy="14" rx="1.3" ry=".8" transform="rotate(-25 16 14)"/><ellipse cx="23" cy="11.5" rx="1.3" ry=".8"/><ellipse cx="30" cy="13.5" rx="1.3" ry=".8" transform="rotate(25 30 13.5)"/><ellipse cx="20" cy="17" rx="1.3" ry=".8" transform="rotate(-10 20 17)"/><ellipse cx="27" cy="16.5" rx="1.3" ry=".8" transform="rotate(15 27 16.5)"/><ellipse cx="34.5" cy="18" rx="1.2" ry=".8" transform="rotate(30 34.5 18)"/></g>' +
      '<path d="M5 24c2-2 4 2 6 0s4 2 6 0 4 2 6 0 4 2 6 0 4 2 6 0 4 2 6 0v1.5H5z" fill="url(#hfV)" ' + S + '/>' +
      '<path d="M7 25.5h34l-5 5-4-3z" fill="url(#hfY)" ' + S + '/>' +
      '<rect x="6" y="27" width="36" height="5.6" rx="2.8" fill="url(#hfM)" ' + S + '/>' +
      '<path d="M6 34h36a0 0 0 0 1 0 0 5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="url(#hfT)" ' + S + '/>',
    /* Assiettes : assiette vue du dessus, viande, salade, frites, couverts */
    plate: '<g transform="translate(24 24.5) scale(.86) translate(-24 -24.5)"><path d="M4 9v9a2.5 2.5 0 0 0 2.5 2.5V40M4 9v8M6.5 9v8M9 9v9a2.5 2.5 0 0 1-2.5 2.5" fill="none" stroke="url(#hfGs)" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M43 40V9c-3 2-4 6-4 13h4" fill="url(#hfGs)" ' + S + '/>' +
      '<circle cx="24" cy="25" r="15" fill="#fff6e3" ' + S + '/><circle cx="24" cy="25" r="11" fill="none" stroke="#e2c58f" stroke-width="1"/>' +
      fry(15, 22, 9, -55) + fry(16, 26.5, 8, -70) +
      '<path d="M22 17c3-2 8-1 9 2 2 2 1 5-2 5-3 2-7 1-8-2-1-2-1-4 1-5z" fill="url(#hfM)" ' + S + '/>' +
      '<path d="M24 20.5l4 1" stroke="#e8a866" stroke-width="1" stroke-linecap="round"/>' +
      '<circle cx="28" cy="30" r="3.4" fill="url(#hfV)" ' + S + '/><circle cx="22.5" cy="31.5" r="2.6" fill="url(#hfV)" ' + S + '/><circle cx="25" cy="32" r="1.6" fill="url(#hfR)"/></g>',
    /* Grillades : deux brochettes */
    grill: '<g transform="rotate(-35 24 24)">' +
      '<path d="M2 19h44M2 30h44" stroke="url(#hfGs)" stroke-width="1.8" stroke-linecap="round"/><path d="M2 19h44M2 30h44" stroke="#4a2a0c" stroke-width=".5" opacity=".5"/>' +
      '<rect x="8" y="15" width="7" height="8" rx="2" fill="url(#hfM)" ' + S + '/><rect x="16.5" y="15.5" width="5" height="7" rx="2" fill="url(#hfR)" ' + S + '/><rect x="23" y="15" width="7" height="8" rx="2" fill="url(#hfM)" ' + S + '/><rect x="31.5" y="15.5" width="5" height="7" rx="2" fill="url(#hfV)" ' + S + '/><rect x="38" y="15" width="6" height="8" rx="2" fill="url(#hfM)" ' + S + '/>' +
      '<rect x="6" y="26" width="7" height="8" rx="2" fill="url(#hfM)" ' + S + '/><rect x="14.5" y="26.5" width="5" height="7" rx="2" fill="url(#hfV)" ' + S + '/><rect x="21" y="26" width="7" height="8" rx="2" fill="url(#hfM)" ' + S + '/><rect x="29.5" y="26.5" width="5" height="7" rx="2" fill="url(#hfY)" ' + S + '/><rect x="36" y="26" width="7" height="8" rx="2" fill="url(#hfM)" ' + S + '/>' +
      '<path d="M10 17.5l3 3M25 17.5l3 3M40 17.5l2.5 3M8 28.5l3 3M23 28.5l3 3M38 28.5l3 3" stroke="#3d1c08" stroke-width="1" stroke-linecap="round" opacity=".7"/>' +
      '</g>',
    /* Salades : bol garni */
    leaf: '<path d="M10 22c-2-5 2-9 6-8 1-4 6-5 9-2 3-3 9-2 10 2 4 0 6 4 4 8z" fill="url(#hfV)" ' + S + '/>' +
      '<path d="M16 14c1 3 2 5 2 8M25 12c0 3 0 6-1 10M35 14c-1 3-2 5-3 8" stroke="#3f7a1e" stroke-width="1" stroke-linecap="round" fill="none"/>' +
      '<circle cx="14" cy="20" r="2.8" fill="url(#hfR)" ' + S + '/><circle cx="31" cy="19" r="2.8" fill="url(#hfR)" ' + S + '/>' +
      '<circle cx="21" cy="19.5" r="1.1" fill="url(#hfY)"/><circle cx="23.5" cy="17.5" r="1.1" fill="url(#hfY)"/><circle cx="36" cy="21" r="1.1" fill="url(#hfY)"/>' +
      '<path d="M5 22h38a19 17 0 0 1-38 0z" fill="url(#hfGs)" ' + S + '/>' +
      '<path d="M10 28c4 5 12 7 20 4" fill="none" stroke="#fff6d8" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M18 39h12" stroke="#4a2a0c" stroke-width="1.3" stroke-linecap="round"/>',
    /* Spécialités : tajine avec vapeur */
    tajine: '<path d="M11 17c-1-2 1-3 0-5M37 17c-1-2 1-3 0-5" fill="none" stroke="#fff0cc" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>' +
      '<circle cx="24" cy="7.5" r="2.6" fill="url(#hfGs)" ' + S + '/>' +
      '<path d="M22.3 9.8h3.4c.3 7 3 12.6 8 16 2.6 1.8 5.6 2.9 7.4 3.4H6.9c1.8-.5 4.8-1.6 7.4-3.4 5-3.4 7.7-9 8-16z" fill="url(#hfT)" ' + S + '/>' +
      '<path d="M14 24.5h20M10.5 27.3h27" stroke="url(#hfGs)" stroke-width="1.6"/>' +
      '<path d="M18.5 20.6l1.2-1.4 1.2 1.4 1.2-1.4 1.2 1.4 1.2-1.4 1.2 1.4 1.2-1.4 1.2 1.4 1.2-1.4 1.2 1.4" fill="none" stroke="#fff0cc" stroke-width=".9" stroke-linejoin="round"/>' +
      '<path d="M22.6 12.5c-.4 3.6-1.8 6.4-4 8.6" stroke="#ffe3b0" stroke-width="1.1" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M5 29.5h38a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="url(#hfGs)" ' + S + '/>' +
      '<path d="M8 32.5h32l-3 5a3 3 0 0 1-2.6 1.5H13.6A3 3 0 0 1 11 37.5z" fill="url(#hfT)" ' + S + '/>' +
      '<path d="M15 35.5h18" stroke="#fff0cc" stroke-width="1" stroke-linecap="round" opacity=".8"/>',
    /* Frites */
    fries: fry(12, 6, 18, -14) + fry(16.5, 4, 20, -6) + fry(21, 3, 21, 0) + fry(25.5, 4, 20, 5) + fry(30, 5, 19, 11) + fry(34, 8, 16, 17) +
      '<path d="M9 19h30l-3.5 21a3 3 0 0 1-3 2.5h-17a3 3 0 0 1-3-2.5z" fill="url(#hfR)" ' + S + '/>' +
      '<path d="M9 19c4 4 9 5 15 5s11-1 15-5" fill="#fff1d6" ' + S + '/>' +
      '<path d="M18 32l3-3 3 3 3-3 3 3" fill="none" stroke="url(#hfY)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M14 25.5l2.2 13" stroke="#ffd0b8" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>',
    /* Sauces : pots transparents */
    pot: '<path d="M7 22h17l-1.6 15a2.5 2.5 0 0 1-2.5 2.2h-8.8a2.5 2.5 0 0 1-2.5-2.2z" fill="#fff8ec" fill-opacity=".35" ' + S + '/>' +
      '<path d="M7.7 27h15.6l-1.1 9.8a2 2 0 0 1-2 1.8h-9.4a2 2 0 0 1-2-1.8z" fill="url(#hfY)"/>' +
      '<rect x="5.5" y="19.5" width="20" height="3.2" rx="1.4" fill="#fff8ec" fill-opacity=".6" ' + S + '/>' +
      '<path d="M24 16h17l-1.6 15a2.5 2.5 0 0 1-2.5 2.2h-8.8a2.5 2.5 0 0 1-2.5-2.2z" fill="#fff8ec" fill-opacity=".35" ' + S + '/>' +
      '<path d="M24.7 21h15.6l-1.1 9.8a2 2 0 0 1-2 1.8h-9.4a2 2 0 0 1-2-1.8z" fill="url(#hfR)"/>' +
      '<path d="M26.5 20c2-3 5 1 7-2 2 2 4 0 5 1" fill="none" stroke="#ff7a52" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M10 29l1 7M27 23l1 7" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M31 9c0 2-2 3-2 5a2 2 0 0 0 4 0c0-2-2-3-2-5z" fill="url(#hfR)" ' + S + '/>',
    /* Suppléments : fromage + plus */
    plusc: '<path d="M5 30 30 14l11 8v14H5z" fill="url(#hfY)" ' + S + '/>' +
      '<path d="M5 30h36" stroke="#4a2a0c" stroke-width="1.3"/>' +
      '<circle cx="14" cy="35" r="2" fill="#e3a21f"/><circle cx="24" cy="33" r="1.5" fill="#e3a21f"/><circle cx="33" cy="35.5" r="2.2" fill="#e3a21f"/><circle cx="29" cy="22" r="1.6" fill="#e3a21f"/><circle cx="21" cy="26" r="1.2" fill="#e3a21f"/>' +
      '<circle cx="35" cy="12" r="8" fill="url(#hfGs)" ' + S + '/><path d="M35 8v8M31 12h8" stroke="#4a2a0c" stroke-width="2.2" stroke-linecap="round"/>',
    /* Boissons : gobelet avec paille, glaçons */
    cup: '<path d="M13 14h22l-3 26a2.5 2.5 0 0 1-2.5 2.2h-11A2.5 2.5 0 0 1 16 40z" fill="url(#hfR)" ' + S + '/>' +
      '<path d="M14.2 24h19.6l-.8 7H15z" fill="#fff1d6" ' + S + '/>' +
      '<path d="M19 27.5c2 1.6 8 1.6 10 0" fill="none" stroke="#c2361d" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M17 18l1.5 18" stroke="#ffd0b8" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M11 10.5a1.5 1.5 0 0 1 1.5-1.5h23a1.5 1.5 0 0 1 1.5 1.5V14H11z" fill="url(#hfGs)" ' + S + '/>' +
      '<path d="M26 9 29 2h5" fill="none" stroke="#4a2a0c" stroke-width="3" stroke-linecap="round"/><path d="M26 9 29 2h5" fill="none" stroke="#fff3c4" stroke-width="1.4" stroke-linecap="round"/>' +
      '<circle cx="38" cy="22" r="1.3" fill="#fff6d8" opacity=".85"/><circle cx="40" cy="27" r=".9" fill="#fff6d8" opacity=".7"/><circle cx="9" cy="24" r="1.1" fill="#fff6d8" opacity=".7"/>',
    /* Desserts : cornet glacé */
    ice: '<path d="M14 23h20l-10 21z" fill="url(#hfT)" ' + S + '/>' +
      '<path d="M17 26.5l10 9M21 25l9 5M15.5 29.5l6 7M31 26.5l-10 9M27 25l-9 5M32.5 29.5l-6 7" stroke="#9a5320" stroke-width=".9" opacity=".75"/>' +
      '<path d="M12.5 23.5c-2-1-2-5 1-6-1-4 3-7 6-5 1-2 3-3 5-3s4 1 5 3c3-2 7 1 6 5 3 1 3 5 1 6z" fill="url(#hfK)" ' + S + '/>' +
      '<path d="M13 19c3 1 6 1 7-1M27 18c2 2 5 2 7 0" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M24 9c1-3 3-4 5-4" fill="none" stroke="#3f7a1e" stroke-width="1.3" stroke-linecap="round"/>' +
      '<circle cx="24" cy="9.5" r="3" fill="url(#hfR)" ' + S + '/><circle cx="23" cy="8.5" r=".8" fill="#fff" opacity=".85"/>' +
      '<path d="M15 21l1.5-1M20 22.5l1 1M28 22l1.4-1M33 21.5l-1-1.2M24 19.5l.5 1.4" stroke="#6f3716" stroke-width="1.4" stroke-linecap="round"/>'
  };

  var nk = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var key = function (n) {
    var k = nk(n);
    var M = [[/durum|wrap|pita/, 'wrap'], [/sandw/, 'baguette'], [/panini/, 'panini'], [/taco/, 'taco'], [/kapsalon/, 'box'], [/^menu/, 'menu'], [/bicky|burger/, 'burger'],
      [/assiet/, 'plate'], [/grill|brochet/, 'grill'], [/salad|bowl/, 'leaf'], [/special|tajine/, 'tajine'], [/frite/, 'fries'], [/sauce/, 'pot'], [/suppl|extra/, 'plusc'],
      [/boisson|drink/, 'cup'], [/dessert/, 'ice']];
    for (var i = 0; i < M.length; i++) if (M[i][0].test(k)) return M[i][1];
    return 'plate';
  };
  var defs = function () {
    if (document.getElementById('hfG') || !document.body) return;
    var d = document.createElement('div'); d.innerHTML = DEFS; document.body.insertBefore(d.firstChild, document.body.firstChild);
  };
  /* HF_CAT(nom) : icône par nom de catégorie ; HF_CAT.art(clé) : par clé directe */
  window.HF_CAT = function (n) { return window.HF_CAT.art(key(n)); };
  window.HF_CAT.art = function (k) {
    defs();
    return '<svg class="cart" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + shine + (A[k] || A.plate) + '</svg>';
  };
  window.HF_CAT.keys = Object.keys(A);
})();
