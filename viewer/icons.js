// Two icon sets with the same semantic keys (skin.icon.set). Hand-drawn on a 24 grid, one stroke width.
export const ICON_SETS = {
  'hieroglyph-line': {   // winged sun disc / cartouche / feather / djed pillar / papyrus scroll / five-armed star
    brand: '<path d="M12 9.2a2.8 2.8 0 1 0 0 5.6a2.8 2.8 0 1 0 0-5.6Z"/><path d="M9 12C6 10 3.5 10 1.5 8.5c1 2.4 3.4 3.8 7.6 4.6"/><path d="M15 12c3-2 5.5-2 7.5-3.5c-1 2.4-3.4 3.8-7.6 4.6"/><path d="M3.5 11.2l1-1.6M5.6 12l.9-1.6M18.5 10.4l1 1.4M17.5 12l.9-1.6"/><path d="M10.2 15.6c-.4 1.4-.4 2.6 0 3.8M13.8 15.6c.4 1.4.4 2.6 0 3.8"/>',
    binder: '<rect x="6.5" y="2.5" width="11" height="17" rx="5.5"/><path d="M5 21.5h14"/><path d="M9.5 8h5M12 11v5M9.5 13.5h5"/>',
    finish: '<path d="M12 21.5V5"/><path d="M12 3c5 2.5 5.4 11 0 16.5"/><path d="M12 7.5l2.6-1.3M12 10.5l3.4-1.4M12 13.5l3.1-1.2M12 16.5l2.2-1"/>',
    params: '<path d="M9.5 21.5V10M14.5 21.5V10M7.5 21.5h9"/><path d="M7 3.5h10M7 6h10M7 8.5h10"/><path d="M8 3.5V10M16 3.5V10"/>',
    skill: '<path d="M7 3.5h11v14.5a2.5 2.5 0 0 1-2.5 2.5H6.5"/><path d="M7 3.5a2.5 2.5 0 0 0 0 5h1.5"/><path d="M6.5 20.5a2.5 2.5 0 0 1 0-5H15"/><path d="M10.5 7.5h5M10.5 10.5h5M10.5 13.5h3"/>',
    star: '<path d="M12 3.2v8.6M12 11.8l8.4-2.7M12 11.8l5.2 7.2M12 11.8l-5.2 7.2M12 11.8L3.6 9.1"/>',
    git: '<circle cx="7" cy="5.5" r="2"/><circle cx="7" cy="18.5" r="2"/><circle cx="17" cy="8" r="2"/><path d="M7 7.5v9M17 10c0 4-10 3-10 6.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/><path d="M4 5.5v3M4 10.5v3M4 15.5v3"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1"/><path d="M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    add: '<path d="M12 5v14M5 12h14"/>',
    scan: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M2.5 12h19"/>',
    frame: '<rect x="5" y="3" width="14" height="18" rx="1"/><rect x="7.5" y="6.5" width="9" height="8"/><path d="M7.5 17.5h9"/>',
    mask: '<path d="M12 3c-5 0-8 3.5-8 8.5S8 21 12 21s8-4.5 8-9.5S17 3 12 3Z"/><path d="M12 3v18"/><path d="M5 9h7M4.5 13h7.5"/>',
    summon: '<path d="M4 21h16"/><path d="M6.5 21v-5.5h11V21"/><path d="M12 12.5V3M8.8 6.2L12 3l3.2 3.2"/><path d="M8 10.5l-2-1M16 10.5l2-1"/>',
    replay: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 3.5v4h4"/>',
    back: '<path d="M14.5 5L7.5 12l7 7"/><path d="M7.5 12H20"/>',
    eye: '<path d="M3 7.5Q12 3 21 6.5"/><path d="M4 11.5Q12 6.5 20 11.5Q12 15.5 4 11.5Z"/><circle cx="12" cy="11.2" r="2"/><path d="M10.5 14.5 9.5 20M13.5 14.5c1.5 3 4 4.2 6 3.3c.8-.6.2-1.8-1-1.4"/>',
  },
  'geometric-line': {
    brand: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M12 8.5l1.1 2.4 2.4 1.1-2.4 1.1L12 15.5l-1.1-2.4L8.5 12l2.4-1.1Z"/>',
    binder: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    finish: '<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8Z"/><path d="M18.5 16v4M16.5 18h4"/>',
    params: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    skill: '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M7 10l3 2.5L7 15M12.5 15H17"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8Z"/>',
    git: '<circle cx="7" cy="5.5" r="2"/><circle cx="7" cy="18.5" r="2"/><circle cx="17" cy="8" r="2"/><path d="M7 7.5v9M17 10c0 4-10 3-10 6.5"/>',
    menu: '<path d="M4 8h16M4 16h16"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1"/><path d="M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    add: '<path d="M12 5v14M5 12h14"/>',
    scan: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M2.5 12h19"/>',
    frame: '<rect x="5" y="3" width="14" height="18" rx="2"/><rect x="7.5" y="6.5" width="9" height="8" rx="1"/>',
    mask: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16"/>',
    summon: '<rect x="6" y="11" width="12" height="10" rx="2"/><path d="M12 15V3M8.5 6.5L12 3l3.5 3.5"/>',
    replay: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 3.5v4h4"/>',
    back: '<path d="M14.5 5L7.5 12l7 7"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  },
};

export const LEVEL_GLYPHS = {
  star5: '<path d="M12 3.2v8.6M12 11.8l8.4-2.7M12 11.8l5.2 7.2M12 11.8l-5.2 7.2M12 11.8L3.6 9.1"/>',
  diamond: '<path d="M12 3l7 9-7 9-7-9Z"/>',
};

// Ornament (180×30) and loader mark (220×40).
export const ORNAMENTS = {
  'winged-disc': '<circle cx="90" cy="15" r="5"/><path d="M84 15C70 8 52 9 30 4c10 7 30 12 52 13M96 15c14-7 32-6 54-11c-10 7-30 12-52 13"/><path d="M40 8l4-4M50 10l4-4M60 12l4-4M140 8l-4-4M130 10l-4-4M120 12l-4-4"/><path d="M0 26h70M110 26h70"/>',
  rule: '<path d="M40 15h100"/>',
};
export const LOADER_MARKS = {
  'winged-disc': '<circle cx="110" cy="20" r="7"/><path d="M102 20C84 11 60 12 30 5c13 9 40 15 70 17M118 20c18-9 42-8 72-15c-13 9-40 15-70 17"/>',
  'card-outline': '<rect x="98" y="2" width="24" height="36" rx="3"/>',
};

export const svg = (p, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
