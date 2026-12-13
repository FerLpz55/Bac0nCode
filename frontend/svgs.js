const INK = "var(--svg-ink, #1F242D)";

function wrapIcon(inner, label = "", sizeClass = "") {
  const cls = ["la-icon", sizeClass].filter(Boolean).join(" ");
  if (label) {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg>`;
  }
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

const UI_ICONS = {
  brandMark: `
    <svg class="brand-mark-svg" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 26.5C6 24 9.5 22.5 18 24.5C26.5 22.5 30 24 30 26.5V11C30 9 26 8 18 10.5C10 8 6 9 6 11V26.5Z" fill="#FBF7EE" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M18 10.5V25" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M18 17C18 12 21.5 7.5 26.5 7C26.5 11.8 23 16 18 17Z" fill="#2E7D60" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <path d="M18 18.5C18 14.5 14.5 11 10.5 10.8C10.8 14.8 14 17.8 18 18.5Z" fill="#D48C2A" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    </svg>`,

  heroScene: `
    <svg class="hero-scene-svg" viewBox="0 0 340 196" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M14 166C68 142 134 144 186 158C236 171 286 164 326 148" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity="0.28"/>
      <ellipse cx="170" cy="166" rx="134" ry="16" fill="var(--surface-tint, #EAE0CE)" opacity="0.7"/>

      <path class="svg-draw-line" d="M44 92C56 76 74 76 86 92C98 108 116 108 128 92" stroke="#2E7D60" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 6"/>
      <path class="svg-draw-line" d="M222 72C236 56 258 58 268 74C278 90 296 88 306 72" stroke="#C84D32" stroke-width="2.5" stroke-linecap="round"/>

      <g transform="translate(52, 96) rotate(-8)">
        <rect x="0" y="5" width="58" height="58" rx="13" fill="#9E3922"/>
        <rect x="0" y="0" width="58" height="58" rx="13" fill="#E96D51" stroke="#1F242D" stroke-width="2.4"/>
        <path d="M20 42L29 16L38 42M23 34H35" stroke="#FFFDF9" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>

      <g transform="translate(122, 62)">
        <path d="M8 86C8 78 28 73 52 80C76 73 96 78 96 86V36C96 29 76 25 52 32C28 25 8 29 8 36V86Z" fill="#FFFDF8" stroke="#1F242D" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M52 32V81" stroke="#1F242D" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M18 46H41M18 56H38M63 46H84M63 56H80" stroke="#8C7F6A" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M52 34C52 22 53 12 52 4" stroke="#1F242D" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M52 21C52 10 63 2 76 3C75 15 64 22 52 21Z" fill="#2E7D60" stroke="#1F242D" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M52 25C52 15 41 8 29 9C30 20 40 26 52 25Z" fill="#D48C2A" stroke="#1F242D" stroke-width="2.2" stroke-linejoin="round"/>
      </g>

      <g transform="translate(236, 94) rotate(7)">
        <rect x="0" y="5" width="54" height="54" rx="13" fill="#1B4D3B"/>
        <rect x="0" y="0" width="54" height="54" rx="13" fill="#3B9171" stroke="#1F242D" stroke-width="2.4"/>
        <path d="M14 37V23C14 19 21 19 21 24V37M21 24C21 19 28 19 28 24V37M28 24C28 19 36 19 36 24V37" stroke="#FFFDF9" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
      </g>

      <g transform="translate(182, 22) scale(0.54)">
        <path d="M36 24C46 19 56 26 66 22C74 19 82 22 85 25C82 37 88 49 84 62C80 74 86 83 82 91C73 94 64 89 54 92C45 94 38 91 35 88C39 76 32 64 36 51C40 39 33 31 36 24Z" fill="#D45B38" stroke="#1F242D" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M44 25C41 34 47 43 43 55C39 67 45 77 42 88" stroke="#F8C59B" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M73 24C70 35 76 46 72 58C68 70 74 79 71 88" stroke="#F8C59B" stroke-width="5" stroke-linecap="round"/>
        <circle cx="47" cy="52" r="4.5" fill="#1F242D"/>
        <circle cx="73" cy="52" r="4.5" fill="#1F242D"/>
        <path d="M53 62C56.5 67 63.5 67 67 62" stroke="#1F242D" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M84 62H96" stroke="#1F242D" stroke-width="4" stroke-linecap="round"/>
        <path d="M97 57V48C97 45.5 102 45.5 102 48.5V56H105C107.5 56 108 65 104.5 66H97C95 66 95 57 97 57Z" fill="#E97A55" stroke="#1F242D" stroke-width="3" stroke-linejoin="round"/>
      </g>

      <path d="M104 42L107 49L114 52L107 55L104 62L101 55L94 52L101 49Z" fill="#D48C2A" stroke="#1F242D" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="222" cy="40" r="5" fill="#E96D51" stroke="#1F242D" stroke-width="1.8"/>
      <circle cx="38" cy="64" r="4" fill="#2E7D60" stroke="#1F242D" stroke-width="1.8"/>
    </svg>`,

  dividerWave: `
    <svg class="ink-divider" viewBox="0 0 320 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="none">
      <path d="M2 5.5C58 2 112 8.5 164 5C216 1.5 268 7.5 318 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,

  ageSmallBadge: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#E6F2EC" stroke="#1F242D" stroke-width="2.2"/>
      <circle cx="24" cy="34" r="11" fill="#FFFDF8" stroke="#1F242D" stroke-width="2.2"/>
      <circle cx="41" cy="24" r="7.5" fill="#D48C2A" stroke="#1F242D" stroke-width="2.2"/>
      <path d="M20 34C22 31 26 31 28 34" stroke="#2E7D60" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M40 42C44 40 49 41 51 45" stroke="#C84D32" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,

  ageBigBadge: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#FCECE6" stroke="#1F242D" stroke-width="2.2"/>
      <rect x="13" y="21" width="17" height="22" rx="5" fill="#FFFDF8" stroke="#1F242D" stroke-width="2.2"/>
      <rect x="34" y="21" width="17" height="22" rx="5" fill="#E96D51" stroke="#1F242D" stroke-width="2.2"/>
      <path d="M32 15V49" stroke="#1F242D" stroke-width="2" stroke-dasharray="3 3" stroke-linecap="round"/>
      <text x="21.5" y="37" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="13" fill="#1F242D">b</text>
      <text x="42.5" y="37" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="13" fill="#FFFDF8">d</text>
    </svg>`,

  locomotiveLead: `
    <svg class="train-lead-svg" viewBox="0 0 56 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10 14H22V26H10Z" fill="#D48C2A" stroke="#1F242D" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="33" y="8" width="7" height="10" rx="2" fill="#26547C" stroke="#1F242D" stroke-width="2.2"/>
      <rect x="8" y="18" width="38" height="16" rx="5" fill="#C84D32" stroke="#1F242D" stroke-width="2.2"/>
      <rect x="12" y="11" width="12" height="9" rx="2" fill="#FFFDF8" stroke="#1F242D" stroke-width="2.2"/>
      <circle cx="17" cy="36" r="5.5" fill="#1F242D"/>
      <circle cx="17" cy="36" r="2" fill="#FFFDF8"/>
      <circle cx="36" cy="36" r="5.5" fill="#1F242D"/>
      <circle cx="36" cy="36" r="2" fill="#FFFDF8"/>
      <path d="M46 28H53" stroke="#1F242D" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,

  back: () => wrapIcon(`<path d="M15 5L8 12L15 19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 12H20" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`),
  arrowRight: () => wrapIcon(`<path d="M5 12H18M13 6L19 12L13 18" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`),
  close: () => wrapIcon(`<path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`),
  star: () => wrapIcon(`<path d="M12 3.2L14.7 8.7L20.8 9.6L16.4 13.9L17.4 19.9L12 17.1L6.6 19.9L7.6 13.9L3.2 9.6L9.3 8.7L12 3.2Z" fill="#E6A032" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`),
  seedEmpty: () => wrapIcon(`<circle cx="12" cy="12" r="6" stroke="currentColor" stroke-width="2" stroke-dasharray="2.5 2.5" opacity="0.45"/>`),
  settings: () => wrapIcon(`<path d="M4 7H20M4 17H20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9" cy="7" r="3" fill="var(--bg, #F6F0E4)" stroke="currentColor" stroke-width="2.2"/><circle cx="15" cy="17" r="3" fill="var(--bg, #F6F0E4)" stroke="currentColor" stroke-width="2.2"/>`),
  audioNormal: () => wrapIcon(`<path d="M4 9.5H8L13 5.5V18.5L8 14.5H4V9.5Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M16.5 8.8C18 10.4 18 13.6 16.5 15.2M19.5 6.3C22 9.4 22 14.6 19.5 17.7" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>`),
  audioSlow: () => wrapIcon(`<path d="M5 15.5C5 11.4 8.2 8.5 12.4 8.5C16.2 8.5 18.8 11.1 18.8 14.5H5Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M9.5 13C9.5 11.3 11 10.3 12.5 10.8C13.8 11.2 14.2 12.8 13 13.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M3.5 15.5H20.5M18.5 13L21 11M7.5 15.5L6.5 18M15.5 15.5L16.5 18" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>`),
  hint: () => wrapIcon(`<path d="M9 18H15M10 21H14" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M12 3.5C8.4 3.5 6 6.1 6 9.3C6 11.6 7.3 13.2 8.6 14.5C9.1 15 9.4 15.6 9.5 16.2H14.5C14.6 15.6 14.9 15 15.4 14.5C16.7 13.2 18 11.6 18 9.3C18 6.1 15.6 3.5 12 3.5Z" fill="#F6C86E" fill-opacity="0.35" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>`),
  garden: () => wrapIcon(`<path d="M12 20V9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M12 13C12 8.5 15.5 5 20 5C20 9.5 16.5 13 12 13Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M12 15C12 11 8.5 8 4 8C4 12 7.5 15 12 15Z" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M6 20H18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`),
  wardrobe: () => wrapIcon(`<path d="M12 6.5C12 5.1 13.1 4 14.4 4C15.6 4 16.5 4.9 16.5 6C16.5 7.4 14.8 8 12 9.4L4 14.8C3.1 15.4 3.5 16.8 4.6 16.8H19.4C20.5 16.8 20.9 15.4 20 14.8L12 9.4Z" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 16.8V19.5H16.5V16.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`),
  report: () => wrapIcon(`<rect x="4" y="3.5" width="16" height="17" rx="3" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="2.1"/><path d="M8.5 16V12M12 16V8.5M15.5 16V10.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`),
  check: () => wrapIcon(`<circle cx="12" cy="12" r="9" fill="#2E7D60" fill-opacity="0.2" stroke="currentColor" stroke-width="2.1"/><path d="M8 12.3L10.8 15L16.2 9.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`),
  retry: () => wrapIcon(`<path d="M19 11A7 7 0 1 0 17 16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M19 6.5V11.5H14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`),
  bolt: () => wrapIcon(`<path d="M13 3L5.5 13.5H12L11 21L18.5 10.5H12L13 3Z" fill="#E6A032" fill-opacity="0.35" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>`),
  print: () => wrapIcon(`<path d="M7 8V4H17V8" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><rect x="4" y="8" width="16" height="8" rx="2" stroke="currentColor" stroke-width="2.1"/><rect x="7" y="14" width="10" height="6" fill="var(--bg, #F6F0E4)" stroke="currentColor" stroke-width="2.1"/>`),
  copy: () => wrapIcon(`<rect x="8.5" y="8.5" width="11" height="11" rx="2.2" fill="var(--bg, #F6F0E4)" stroke="currentColor" stroke-width="2.1"/><path d="M5.5 15.5H5A1.8 1.8 0 0 1 3.2 13.7V5A1.8 1.8 0 0 1 5 3.2H13.7A1.8 1.8 0 0 1 15.5 5V5.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>`),
  moon: () => wrapIcon(`<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5A7.5 7.5 0 1 0 19.5 14.5Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>`),
  spacing: () => wrapIcon(`<path d="M4 6V18M20 6V18M8 12H16M10.5 9.5L7.8 12L10.5 14.5M13.5 9.5L16.2 12L13.5 14.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`),
  mute: () => wrapIcon(`<path d="M4 9.5H8L13 5.5V18.5L8 14.5H4V9.5Z" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M16.5 9.5L21 14M21 9.5L16.5 14" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>`),
  pet: () => wrapIcon(`<circle cx="7.5" cy="9" r="2" fill="currentColor"/><circle cx="12" cy="7" r="2" fill="currentColor"/><circle cx="16.5" cy="9" r="2" fill="currentColor"/><path d="M8 15.5C8 13.3 9.8 12 12 12C14.2 12 16 13.3 16 15.5C16 17.3 14.5 18.5 12 18.5C9.5 18.5 8 17.3 8 15.5Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2"/>`),
  age: () => wrapIcon(`<path d="M12 4V7M6 11H18V19A1 1 0 0 1 17 20H7A1 1 0 0 1 6 19V11Z" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M6 15C8 13.8 10 16.2 12 15C14 13.8 16 16.2 18 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`),
  trash: () => wrapIcon(`<path d="M5 7H19M9.5 7V4.5H14.5V7M7.5 7L8.3 19.5H15.7L16.5 7" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`),
  sparkle: () => wrapIcon(`<path d="M12 3L13.9 9.1L20 11L13.9 12.9L12 19L10.1 12.9L4 11L10.1 9.1L12 3Z" fill="#E6A032" fill-opacity="0.3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`)
};

// viewBox 120x120 shared across companions and accessories
const PET_BODIES = {
  luna: `
    <path d="M84 96C101 94 106 78 98 69C93 64 87 69 91 75C94 80 91 87 82 88" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M84 96C101 94 106 78 98 69C93 64 87 69 91 75C94 80 91 87 82 88" fill="none" stroke="#8C97B8" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M36 105C36 84 45 76 60 76C75 76 84 84 84 105Z" fill="#8C97B8" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M49 105C49 91 53 84 60 84C67 84 71 91 71 105Z" fill="#EDEAF4"/>
    <path d="M32 45L27 19L50 31Z" fill="#8C97B8" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M33 40L30 24L45 32Z" fill="#E6A69B"/>
    <path d="M88 45L93 19L70 31Z" fill="#8C97B8" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M87 40L90 24L75 32Z" fill="#E6A69B"/>
    <ellipse cx="60" cy="54" rx="31" ry="26" fill="#A4AFCF" stroke="${INK}" stroke-width="2.8"/>
    <ellipse cx="40" cy="60" rx="5" ry="3" fill="#E5988B" opacity="0.65"/>
    <ellipse cx="80" cy="60" rx="5" ry="3" fill="#E5988B" opacity="0.65"/>
    <circle cx="46" cy="52" r="4.2" fill="${INK}"/>
    <circle cx="44.7" cy="50.5" r="1.4" fill="#FFFFFF"/>
    <circle cx="74" cy="52" r="4.2" fill="${INK}"/>
    <circle cx="72.7" cy="50.5" r="1.4" fill="#FFFFFF"/>
    <path d="M57 59L63 59L60 62.5Z" fill="#D96B52" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M53 65C55.5 68 58.5 67 60 64C61.5 67 64.5 68 67 65" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M20 54L32 56M19 61L32 61M100 54L88 56M101 61L88 61" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
  `,

  sol: `
    <path d="M35 105C35 83 45 75 60 75C75 75 85 83 85 105Z" fill="#E5A84B" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M47 105C47 90 52 83 60 83C68 83 73 90 73 105Z" fill="#FFF5DF"/>
    <path d="M32 36C21 38 18 55 24 66C28 72 35 67 35 58Z" fill="#B56535" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M88 36C99 38 102 55 96 66C92 72 85 67 85 58Z" fill="#B56535" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <ellipse cx="60" cy="54" rx="30" ry="26" fill="#F0BC68" stroke="${INK}" stroke-width="2.8"/>
    <ellipse cx="45" cy="52" rx="9" ry="8" fill="#C9783E" opacity="0.55"/>
    <ellipse cx="60" cy="62" rx="13" ry="9.5" fill="#FFF5DF"/>
    <circle cx="46" cy="52" r="4.3" fill="${INK}"/>
    <circle cx="44.8" cy="50.6" r="1.4" fill="#FFFFFF"/>
    <circle cx="74" cy="52" r="4.3" fill="${INK}"/>
    <circle cx="72.8" cy="50.6" r="1.4" fill="#FFFFFF"/>
    <ellipse cx="60" cy="58.5" rx="4.5" ry="3.2" fill="${INK}"/>
    <path d="M53 65.5C56.5 69.5 63.5 69.5 67 65.5" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
  `,

  nube: `
    <path d="M43 33C39 13 42 5 48 6C54 7 55 17 53 33Z" fill="#FBF7EE" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M46 29C44 17 45 11 48 11.5C50.5 12 51 18 50 29Z" fill="#F0B5AC"/>
    <path d="M67 33C69 15 76 7 83 10C89 13 85 24 77 35Z" fill="#FBF7EE" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M70 30C72 19 76 13.5 80 15C83 16.5 80 23 75 31Z" fill="#F0B5AC"/>
    <path d="M36 105C36 84 46 76 60 76C74 76 84 84 84 105Z" fill="#FBF7EE" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <ellipse cx="60" cy="55" rx="30" ry="25" fill="#FFFDF9" stroke="${INK}" stroke-width="2.8"/>
    <ellipse cx="39" cy="60" rx="5.5" ry="3.4" fill="#F2A79E" opacity="0.7"/>
    <ellipse cx="81" cy="60" rx="5.5" ry="3.4" fill="#F2A79E" opacity="0.7"/>
    <circle cx="46" cy="52" r="4.1" fill="${INK}"/>
    <circle cx="44.8" cy="50.6" r="1.3" fill="#FFFFFF"/>
    <circle cx="74" cy="52" r="4.1" fill="${INK}"/>
    <circle cx="72.8" cy="50.6" r="1.3" fill="#FFFFFF"/>
    <ellipse cx="60" cy="59" rx="3.2" ry="2.2" fill="#E3887D"/>
    <path d="M55 65C57.5 67.5 62.5 67.5 65 65" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
  `,

  ambar: `
    <path d="M81 98C102 96 109 80 103 69C96 71 91 75 88 81C84 88 82 93 81 98Z" fill="#D9623B" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M103 69C106 75 105 82 99 87C95 83 94 78 95 73Z" fill="#FFF7EB"/>
    <path d="M36 105C36 84 46 76 60 76C74 76 84 84 84 105Z" fill="#D9623B" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M48 105L60 82L72 105Z" fill="#FFF7EB"/>
    <path d="M30 43L24 16L49 30Z" fill="#D9623B" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M31 37L28 22L43 30Z" fill="#2B2625"/>
    <path d="M90 43L96 16L71 30Z" fill="#D9623B" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M89 37L92 22L77 30Z" fill="#2B2625"/>
    <path d="M27 56C27 38 41 28 60 28C79 28 93 38 93 56C93 69 77 79 60 79C43 79 27 69 27 56Z" fill="#E36E45" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M29 59C38 56 49 61 60 78C71 61 82 56 91 59C88 71 75 79 60 79C45 79 32 71 29 59Z" fill="#FFF7EB"/>
    <circle cx="46" cy="52" r="4.1" fill="${INK}"/>
    <circle cx="44.8" cy="50.6" r="1.3" fill="#FFFFFF"/>
    <circle cx="74" cy="52" r="4.1" fill="${INK}"/>
    <circle cx="72.8" cy="50.6" r="1.3" fill="#FFFFFF"/>
    <circle cx="60" cy="62" r="3.4" fill="${INK}"/>
    <path d="M54 68.5C57.5 71 62.5 71 66 68.5" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  `,

  bacon: `
    <path d="M49 88V103M42 103H53" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M71 88V103M68 103H79" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M35 61C24 63 22 73 33 77" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M36 24C46 19 56 26 66 22C74 19 82 22 85 25C82 37 88 49 84 62C80 74 86 83 82 91C73 94 64 89 54 92C45 94 38 91 35 88C39 76 32 64 36 51C40 39 33 31 36 24Z" fill="#D45B38" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M44 25C41 34 47 43 43 55C39 67 45 77 42 88" stroke="#F8C59B" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M73 24C70 35 76 46 72 58C68 70 74 79 71 88" stroke="#F8C59B" stroke-width="5" stroke-linecap="round"/>
    <path d="M58 25C55 37 61 48 57 60C53 72 59 80 56 89" stroke="#B03E22" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>
    <ellipse cx="42" cy="58" rx="4.2" ry="2.6" fill="#F59B84" opacity="0.8"/>
    <ellipse cx="78" cy="58" rx="4.2" ry="2.6" fill="#F59B84" opacity="0.8"/>
    <circle cx="47" cy="52" r="4.2" fill="${INK}"/>
    <circle cx="45.8" cy="50.6" r="1.4" fill="#FFFFFF"/>
    <circle cx="73" cy="52" r="4.2" fill="${INK}"/>
    <circle cx="71.8" cy="50.6" r="1.4" fill="#FFFFFF"/>
    <path d="M53 62C56.5 67 63.5 67 67 62" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M84 62H96" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M97 57V48C97 45.5 102 45.5 102 48.5V56H105C107.5 56 108 65 104.5 66H97C95 66 95 57 97 57Z" fill="#E97A55" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  `
};

const ACCESSORY_LAYERS = {
  none: "",
  hat: `
    <g class="pet-acc-layer">
      <ellipse cx="60" cy="27" rx="28" ry="6" fill="#2A303D" stroke="${INK}" stroke-width="2.4"/>
      <path d="M43 26L46 7H74L77 26Z" fill="#2A303D" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 21H76V25H44Z" fill="#C84D32"/>
    </g>`,
  glasses: `
    <g class="pet-acc-layer">
      <rect x="33" y="45" width="23" height="15" rx="6" fill="#26547C" fill-opacity="0.82" stroke="${INK}" stroke-width="2.5"/>
      <rect x="64" y="45" width="23" height="15" rx="6" fill="#26547C" fill-opacity="0.82" stroke="${INK}" stroke-width="2.5"/>
      <path d="M56 51H64M30 50L33 51M87 51L90 50" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M38 49L42 55M69 49L73 55" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
    </g>`,
  bow: `
    <g class="pet-acc-layer" transform="translate(77, 26) rotate(14)">
      <path d="M0 0L-13 -8V8Z" fill="#D9534F" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M0 0L13 -8V8Z" fill="#D9534F" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="4" fill="#F4A261" stroke="${INK}" stroke-width="2.2"/>
    </g>`,
  crown: `
    <g class="pet-acc-layer">
      <path d="M41 26L38 10L50 18L60 7L70 18L82 10L79 26Z" fill="#F2B84B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="60" cy="19" r="2.4" fill="#C84D32"/>
      <circle cx="48" cy="21" r="1.8" fill="#2E7D60"/>
      <circle cx="72" cy="21" r="1.8" fill="#2E7D60"/>
    </g>`,
  scarf: `
    <g class="pet-acc-layer">
      <path d="M36 77C45 83 75 83 84 77C86 82 84 87 79 88C68 91 52 91 41 88C36 87 34 82 36 77Z" fill="#2E7D60" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M67 85L74 103L83 100L77 83Z" fill="#2E7D60" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M48 80V89M60 81V90M71 93L79 90" stroke="#F6C86E" stroke-width="2.6" stroke-linecap="round"/>
    </g>`
};

function renderCompanionSVG(petId, accessoryId = "none", label = "") {
  const body = PET_BODIES[petId] || PET_BODIES.bacon;
  const acc = ACCESSORY_LAYERS[accessoryId] || "";
  const a11y = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
  return `
    <svg class="companion-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" ${a11y}>
      <circle cx="60" cy="60" r="48" fill="var(--companion-halo, transparent)"/>
      <ellipse cx="60" cy="106" rx="32" ry="6" fill="currentColor" opacity="0.1"/>
      ${body}
      ${acc}
    </svg>`;
}

function renderAccessoryPreviewSVG(accessoryId) {
  if (accessoryId === "none") {
    return `<svg class="acc-preview-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="22" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
      <path d="M32 18L34.8 27.2L44 30L34.8 32.8L32 42L29.2 32.8L20 30L29.2 27.2Z" fill="#E6A032" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    </svg>`;
  }
  const transforms = {
    hat: "translate(-43, 10) scale(1.25)",
    glasses: "translate(-34, -25) scale(1.1)",
    bow: "translate(-72, -3) scale(1.35)",
    crown: "translate(-43, 11) scale(1.25)",
    scarf: "translate(-37, -70) scale(1.15)"
  };
  return `<svg class="acc-preview-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g transform="${transforms[accessoryId] || ""}">${ACCESSORY_LAYERS[accessoryId] || ""}</g>
  </svg>`;
}

const GAME_EMBLEMS = {
  sonido_inicial: `
    <svg class="game-emblem-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="27" cy="34" r="17" fill="#DDF0E8" stroke="${INK}" stroke-width="2.3"/>
      <path d="M19 26C21 23 25 22 28 23" stroke="#2E7D60" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="46" cy="20" r="9" fill="#FBE5B6" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="47" cy="44" r="6" fill="#FAD7CE" stroke="${INK}" stroke-width="2.1"/>
      <path d="M22 35C25 31 29 39 32 35" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`,

  rima: `
    <svg class="game-emblem-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="10" width="48" height="44" rx="14" fill="#FBE8D2" stroke="${INK}" stroke-width="2.3"/>
      <path d="M25 40V21L43 17V36" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M25 27L43 23" stroke="#C84D32" stroke-width="2.4"/>
      <ellipse cx="21" cy="41" rx="5.5" ry="4.2" fill="#C84D32" stroke="${INK}" stroke-width="2.2"/>
      <ellipse cx="39" cy="37" rx="5.5" ry="4.2" fill="#2E7D60" stroke="${INK}" stroke-width="2.2"/>
    </svg>`,

  letras_espejo: `
    <svg class="game-emblem-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="28" cy="28" r="18" fill="#E4EEF7" stroke="${INK}" stroke-width="2.4"/>
      <path d="M41 41L53 53" stroke="#C84D32" stroke-width="5" stroke-linecap="round"/>
      <path d="M41 41L53 53" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M28 15V41" stroke="#26547C" stroke-width="1.8" stroke-dasharray="2.5 2.5"/>
      <text x="20" y="33" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="13" fill="${INK}">b</text>
      <text x="36" y="33" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="13" fill="#C84D32">d</text>
    </svg>`,

  ordenar_silabas: `
    <svg class="game-emblem-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="10" width="52" height="46" rx="14" fill="#FBE8C8" stroke="${INK}" stroke-width="2.3"/>
      <rect x="11" y="26" width="19" height="15" rx="3.5" fill="#E6A032" stroke="${INK}" stroke-width="2.1"/>
      <rect x="34" y="22" width="19" height="19" rx="3.5" fill="#C84D32" stroke="${INK}" stroke-width="2.1"/>
      <rect x="44" y="15" width="5.5" height="7" rx="1.5" fill="#26547C" stroke="${INK}" stroke-width="1.9"/>
      <path d="M30 35H34" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="17" cy="44" r="4" fill="${INK}"/>
      <circle cx="25" cy="44" r="4" fill="${INK}"/>
      <circle cx="40" cy="44" r="4" fill="${INK}"/>
      <circle cx="48" cy="44" r="4" fill="${INK}"/>
      <path d="M10 49.5H54" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    </svg>`
};

const PICTOGRAM_SHAPES = {
  sol: `
    <circle cx="40" cy="40" r="16" fill="#F4B63F" stroke="${INK}" stroke-width="2.6"/>
    <path d="M40 12V18M40 62V68M12 40H18M62 40H68M20 20L24.5 24.5M55.5 55.5L60 60M60 20L55.5 24.5M24.5 55.5L20 60" stroke="#D97B29" stroke-width="3" stroke-linecap="round"/>
    <circle cx="35" cy="38" r="2" fill="${INK}"/><circle cx="45" cy="38" r="2" fill="${INK}"/>
    <path d="M36 44C38.5 46.5 41.5 46.5 44 44" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,

  gato: `
    <path d="M22 34L19 16L34 25ZM58 34L61 16L46 25Z" fill="#8C97B8" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="40" cy="44" rx="22" ry="18" fill="#A4AFCF" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="32" cy="42" r="2.8" fill="${INK}"/><circle cx="48" cy="42" r="2.8" fill="${INK}"/>
    <path d="M38 47H42L40 50Z" fill="#D96B52"/>
    <path d="M35 52C37.5 54 42.5 54 45 52M14 44L24 45M14 49L24 49M66 44L56 45M66 49L56 49" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`,

  manzana: `
    <path d="M40 24C40 17 44 13 49 12" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M41 21C45 15 53 15 56 19C52 24 45 24 41 21Z" fill="#2E7D60" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M40 26C32 22 20 27 20 41C20 55 30 65 37 64C39 63.7 41 63.7 43 64C50 65 60 55 60 41C60 27 48 22 40 26Z" fill="#D9534F" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M27 35C27 31 30 29 33 29" stroke="#FFF7EB" stroke-width="2.5" stroke-linecap="round"/>`,

  perro: `
    <path d="M21 31C14 33 12 45 17 53C20 57 25 53 25 46ZM59 31C66 33 68 45 63 53C60 57 55 53 55 46Z" fill="#B56535" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="40" cy="43" rx="20" ry="18" fill="#F0BC68" stroke="${INK}" stroke-width="2.5"/>
    <ellipse cx="40" cy="49" rx="9" ry="7" fill="#FFF5DF"/>
    <circle cx="32" cy="40" r="2.8" fill="${INK}"/><circle cx="48" cy="40" r="2.8" fill="${INK}"/>
    <ellipse cx="40" cy="47" rx="3.5" ry="2.5" fill="${INK}"/>
    <path d="M36 52C38.5 54.5 41.5 54.5 44 52" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,

  luna: `
    <path d="M49 16C34 17 23 29 24 44C25 58 37 67 51 64C39 60 34 48 36 36C38 26 43 20 49 16Z" fill="#F3C65F" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M56 26L58 31L63 33L58 35L56 40L54 35L49 33L54 31Z" fill="#E96D51" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="60" cy="49" r="3" fill="#2E7D60" stroke="${INK}" stroke-width="1.8"/>`,

  pato: `
    <path d="M20 47C20 39 27 36 35 38C36 33 34 29 34 25C34 19 39 15 45 15C51 15 55 19 55 25C55 30 52 33 50 36C58 38 62 43 60 51C58 58 49 62 38 62C26 62 20 55 20 47Z" fill="#F4C44E" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M55 23L65 25L55 29Z" fill="#E06D3B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="47" cy="23" r="2.4" fill="${INK}"/>
    <path d="M31 47C36 44 43 45 46 50" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,

  arbol: `
    <rect x="35" y="46" width="10" height="20" rx="2" fill="#9C633B" stroke="${INK}" stroke-width="2.4"/>
    <path d="M40 14C28 14 20 23 22 33C17 36 17 46 25 49H55C63 46 63 36 58 33C60 23 52 14 40 14Z" fill="#3B9171" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,

  queso: `
    <path d="M16 54L34 22L64 34V54H16Z" fill="#F6C851" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M16 54L64 34V58H16V54Z" fill="#E6A930" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="38" cy="45" r="4" fill="#D48C2A" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="52" cy="47" r="3" fill="#D48C2A" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="45" cy="34" r="2.6" fill="#D48C2A" stroke="${INK}" stroke-width="1.8"/>`,

  hueso: `
    <path d="M24 29C19 26 14 30 16 35C18 38 18 42 16 45C14 50 19 54 24 51C26 49 30 47 40 47C50 47 54 49 56 51C61 54 66 50 64 45C62 42 62 38 64 35C66 30 61 26 56 29C54 31 50 33 40 33C30 33 26 31 24 29Z" fill="#FFF9EE" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,

  carro: `
    <path d="M16 45L23 30H51L60 43H64V54H14V45H16Z" fill="#E06D53" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M26 34H37V43H22L26 34ZM41 34H49L55 43H41V34Z" fill="#DCEBF7" stroke="${INK}" stroke-width="2"/>
    <circle cx="26" cy="55" r="6.5" fill="#2A303D" stroke="${INK}" stroke-width="2.2"/><circle cx="26" cy="55" r="2.3" fill="#FFFDF8"/>
    <circle cx="53" cy="55" r="6.5" fill="#2A303D" stroke="${INK}" stroke-width="2.2"/><circle cx="53" cy="55" r="2.3" fill="#FFFDF8"/>`,

  pez: `
    <path d="M55 40L67 29V51L55 40Z" fill="#E98A4E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M14 40C21 26 43 25 56 40C43 55 21 54 14 40Z" fill="#4C8DAE" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="25" cy="37" r="2.5" fill="${INK}"/>
    <path d="M33 32C36 37 36 43 33 48" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/>`,

  abeja: `
    <ellipse cx="35" cy="27" rx="8" ry="11" transform="rotate(-18 35 27)" fill="#E4F2F9" stroke="${INK}" stroke-width="2.2"/>
    <ellipse cx="45" cy="27" rx="8" ry="11" transform="rotate(18 45 27)" fill="#E4F2F9" stroke="${INK}" stroke-width="2.2"/>
    <ellipse cx="40" cy="45" rx="19" ry="13" fill="#F4C44E" stroke="${INK}" stroke-width="2.5"/>
    <path d="M34 33V57M45 33V57" stroke="${INK}" stroke-width="4.2"/>
    <path d="M59 45L65 45" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="27" cy="42" r="2.3" fill="${INK}"/>`,

  oveja: `
    <path d="M26 54V64M35 55V64M46 55V64M54 54V64" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <path d="M24 30C24 23 33 20 39 24C45 19 55 22 56 29C63 32 64 42 58 47C57 54 48 57 41 54C34 58 24 54 23 47C17 43 18 33 24 30Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="26" cy="41" rx="8" ry="9" fill="#373B44" stroke="${INK}" stroke-width="2.3"/>
    <circle cx="24" cy="39" r="1.7" fill="#FFFDF8"/>`,

  casa: `
    <rect x="48" y="18" width="7" height="14" fill="#C84D32" stroke="${INK}" stroke-width="2.2"/>
    <path d="M20 37V62H60V37" fill="#FBF5E8" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M14 39L40 17L66 39" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17 38L40 19L63 38Z" fill="#D9623B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="35" y="45" width="10" height="17" rx="2" fill="#2E7D60" stroke="${INK}" stroke-width="2.2"/>`,

  tenis: `
    <path d="M16 54V32H29L36 42L56 45C61 46 64 49 64 54H16Z" fill="#3B7EA1" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="16" y="53" width="48" height="6" rx="2.5" fill="#FFFDF8" stroke="${INK}" stroke-width="2.3"/>
    <path d="M33 38L38 35M38 42L43 39M44 44L48 40" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/>`,

  tren: `
    <rect x="46" y="17" width="8" height="12" rx="2" fill="#26547C" stroke="${INK}" stroke-width="2.3"/>
    <rect x="16" y="23" width="18" height="27" rx="3" fill="#E6A032" stroke="${INK}" stroke-width="2.4"/>
    <rect x="34" y="29" width="27" height="21" rx="4" fill="#C84D32" stroke="${INK}" stroke-width="2.4"/>
    <rect x="20" y="27" width="10" height="9" rx="1.5" fill="#FFFDF8" stroke="${INK}" stroke-width="2"/>
    <circle cx="25" cy="55" r="6" fill="#2A303D" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="44" cy="55" r="6" fill="#2A303D" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="56" cy="55" r="4.5" fill="#2A303D" stroke="${INK}" stroke-width="2.2"/>`,

  cien: `
    <rect x="13" y="22" width="54" height="36" rx="10" fill="#FCE8C5" stroke="${INK}" stroke-width="2.5"/>
    <text x="40" y="47" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="22" fill="#C84D32">100</text>`,

  rana: `
    <circle cx="28" cy="27" r="7" fill="#4BA366" stroke="${INK}" stroke-width="2.4"/>
    <circle cx="52" cy="27" r="7" fill="#4BA366" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="40" cy="45" rx="22" ry="16" fill="#4BA366" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="28" cy="27" r="2.8" fill="${INK}"/><circle cx="52" cy="27" r="2.8" fill="${INK}"/>
    <path d="M28 47C34 54 46 54 52 47" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`,

  platano: `
    <path d="M22 55C34 62 53 54 60 35C63 27 61 19 57 16L53 18C55 26 50 40 39 46C31 51 24 50 19 48L22 55Z" fill="#F5C94B" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M55 17L58 13" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,

  estrella: `
    <path d="M40 13L47.5 29L65 31.3L52.2 43.5L55.4 61L40 52.5L24.6 61L27.8 43.5L15 31.3L32.5 29L40 13Z" fill="#F4BE42" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,

  botella: `
    <rect x="33" y="14" width="14" height="6" rx="2" fill="#C84D32" stroke="${INK}" stroke-width="2.3"/>
    <path d="M35 20V28L28 36V62C28 64 30 65 32 65H48C50 65 52 64 52 62V36L45 28V20H35Z" fill="#DCEFF8" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M29 47H51V63H29Z" fill="#7AB8D9" opacity="0.55"/>`,

  libro: `
    <path d="M15 56V23C15 20 24 18 40 23C56 18 65 20 65 23V56C65 53 56 51 40 56C24 51 15 53 15 56Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M40 23V56M22 31H34M22 39H33M46 31H58M46 39H56" stroke="#26547C" stroke-width="2.2" stroke-linecap="round"/>`,

  nube: `
    <path d="M24 55H57C64 55 68 49 66 43C65 38 60 35 56 36C54 26 44 21 35 25C29 27 26 32 26 37C19 37 14 42 15 49C16 53 20 55 24 55Z" fill="#EAF2F8" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,

  dado: `
    <rect x="18" y="18" width="44" height="44" rx="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
    <circle cx="29" cy="29" r="3.6" fill="#C84D32"/>
    <circle cx="51" cy="29" r="3.6" fill="${INK}"/>
    <circle cx="40" cy="40" r="3.6" fill="#C84D32"/>
    <circle cx="29" cy="51" r="3.6" fill="${INK}"/>
    <circle cx="51" cy="51" r="3.6" fill="#C84D32"/>`,

  barco: `
    <path d="M40 15V46M40 16L60 42H40Z" fill="#E96D51" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M37 21L21 42H37Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M15 47H65L57 59H23L15 47Z" fill="#26547C" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M13 63C22 60 29 65 38 62C47 59 55 65 67 62" stroke="#3B9171" stroke-width="2.3" stroke-linecap="round"/>`,

  globo: `
    <ellipse cx="40" cy="33" rx="17" ry="20" fill="#E96D51" stroke="${INK}" stroke-width="2.5"/>
    <path d="M37 53L43 53L40 57Z" fill="#E96D51" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M40 57C37 62 44 64 39 69" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M31 24C31 20 34 18 37 18" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/>`,

  tortuga: `
    <circle cx="61" cy="43" r="7" fill="#5CA36E" stroke="${INK}" stroke-width="2.4"/>
    <circle cx="63" cy="41.5" r="1.8" fill="${INK}"/>
    <path d="M24 52L20 60M47 52L51 60M16 46L11 45" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M17 48C17 32 27 24 38 24C49 24 56 32 56 48Z" fill="#2E7D60" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M25 48L31 35H44L49 48M31 35L25 28M44 35L49 28" stroke="#DCEFE5" stroke-width="2" stroke-linejoin="round"/>`,

  mariposa: `
    <path d="M38 35C26 19 14 21 16 34C17 41 26 42 36 41C24 44 20 55 28 60C35 64 39 54 40 46" fill="#E98A4E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M42 35C54 19 66 21 64 34C63 41 54 42 44 41C56 44 60 55 52 60C45 64 41 54 40 46" fill="#E98A4E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="25" cy="32" r="3" fill="#FFF7EB"/><circle cx="55" cy="32" r="3" fill="#FFF7EB"/>
    <rect x="38" y="29" width="4" height="24" rx="2" fill="${INK}"/>
    <path d="M39 29L33 20M41 29L47 20" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`,

  zapato: `
    <path d="M16 55V31H30L37 42L58 45C62 46 64 49 64 55H16Z" fill="#A45438" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M16 53H64V58H16Z" fill="#F2E4CE" stroke="${INK}" stroke-width="2.2"/>
    <path d="M33 38L38 35M38 42L43 39" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/>`,

  dinosaurio: `
    <path d="M18 57C25 57 28 53 31 46V24C31 19 35 16 41 16H49C53 16 56 19 56 23C56 27 53 29 47 29H42V38C52 38 59 44 59 57H51V63H44V57H36V63H29V57H18Z" fill="#4BA373" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="48" cy="21" r="2.2" fill="${INK}"/>
    <path d="M31 23L26 26L31 29M31 32L26 35L31 38" fill="#E6A032" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
};

function renderPictogramSVG(key, label = "") {
  const inner = PICTOGRAM_SHAPES[key] || PICTOGRAM_SHAPES.estrella;
  const a11y = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
  return `
    <svg class="pictogram-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" ${a11y}>
      <circle cx="40" cy="42" r="30" fill="var(--surface-tint, #EAE0CE)" opacity="0.65"/>
      ${inner}
    </svg>`;
}

function renderGameEmblemSVG(gameId) {
  return GAME_EMBLEMS[gameId] || GAME_EMBLEMS.sonido_inicial;
}

