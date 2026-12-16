const s = (d, extra = '') => `<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" ${extra}>${d}</svg>`;
export const icon = {
  arrow: s('<path d="M7 17 17 7M8 7h9v9"/>'),
  right: s('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  left: s('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  phone: s('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
  plus: s('<path d="M12 5v14M5 12h14"/>'),
  check: s('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  pause: s('<path d="M9 6v12M15 6v12"/>'),
  play: s('<path d="M8 5.5v13l11-6.5z"/>'),
  close: s('<path d="M6 6l12 12M18 6 6 18"/>'),
  menu: s('<path d="M4 8h16M4 16h16"/>'),
  pin: s('<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  flake: s('<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/>')
};
