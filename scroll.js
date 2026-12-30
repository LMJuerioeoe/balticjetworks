// The scroll moment: the printed parts of the Falcon 50 close up into the aircraft.
// Beats, as progress through the pinned hero:
//   0.10-0.40  fuselage sections and tail
//   0.36-0.60  wings, flaps, winglets
//   0.58-0.84  fans, nacelles, fin, battery hatch
//   0.86-1.00  hold on the finished airframe

// name, sprite x, y, w, h in the atlas, x, y in the layout, shift x, y, beat start, end,
// mode (0 slide, 1 slide and disappear inside, 2 fold up onto the centreline)
const PARTS = [
  ["fanC", 389, 781, 47, 28, 777, 1223, 0, -120, 0.58, 0.7, 1],
  ["tail", 0, 0, 538, 305, 531, 1266, 0, -180, 0.1, 0.36, 0],
  ["elevL", 851, 309, 209, 145, 535, 1460, 0, -218, 0.16, 0.4, 0],
  ["elevR", 0, 517, 208, 145, 857, 1460, 0, -218, 0.16, 0.4, 0],
  ["fanL", 288, 781, 46, 28, 633, 1107, 45, -130, 0.6, 0.76, 1],
  ["fanR", 338, 781, 47, 28, 921, 1107, -45, -130, 0.6, 0.76, 1],
  ["nacL", 344, 517, 71, 138, 623, 1182, 45, -236, 0.62, 0.78, 0],
  ["nacR", 419, 517, 71, 138, 906, 1182, -45, -236, 0.62, 0.78, 0],
  ["noseL", 151, 781, 64, 46, 624, 1014, 45, -100, 0.62, 0.78, 0],
  ["noseR", 219, 781, 65, 46, 912, 1014, -45, -100, 0.62, 0.78, 0],
  ["wingL1", 542, 0, 156, 268, 517, 673, 55, -16, 0.36, 0.5, 0],
  ["wingR1", 702, 0, 156, 268, 927, 673, -55, -16, 0.36, 0.5, 0],
  ["wingL2", 1021, 0, 178, 204, 302, 802, 95, -32, 0.38, 0.54, 0],
  ["wingR2", 0, 309, 177, 204, 1121, 802, -95, -32, 0.38, 0.54, 0],
  ["wingL3", 271, 309, 174, 167, 90, 905, 135, -48, 0.4, 0.58, 0],
  ["wingR3", 449, 309, 174, 167, 1336, 905, -135, -48, 0.4, 0.58, 0],
  ["tipL", 627, 309, 58, 167, 0, 999, 178, -62, 0.42, 0.6, 0],
  ["tipR", 689, 309, 58, 167, 1542, 999, -178, -62, 0.42, 0.6, 0],
  ["flapL1", 1006, 666, 146, 60, 528, 934, 55, -48, 0.42, 0.56, 0],
  ["flapR1", 0, 781, 147, 60, 926, 934, -55, -48, 0.42, 0.56, 0],
  ["flapL2", 423, 666, 167, 81, 310, 971, 95, -76, 0.44, 0.58, 0],
  ["flapR2", 252, 666, 167, 82, 1123, 971, -95, -76, 0.44, 0.58, 0],
  ["flapL3", 594, 666, 165, 78, 99, 1041, 135, -101, 0.46, 0.6, 0],
  ["flapR3", 763, 666, 165, 78, 1336, 1041, -135, -101, 0.46, 0.6, 0],
  ["F6", 932, 666, 70, 66, 765, 1459, 0, -223, 0.1, 0.36, 0],
  ["F4A", 102, 666, 146, 101, 727, 929, 0, -41, 0.1, 0.36, 0],
  ["F4B", 212, 517, 128, 143, 736, 1069, 0, -82, 0.1, 0.36, 0],
  ["F3B", 646, 517, 150, 126, 725, 764, 0, 0, 0.1, 0.36, 0],
  ["F3A", 494, 517, 148, 127, 726, 598, 0, 42, 0.1, 0.36, 0],
  ["F2B", 1068, 517, 130, 112, 735, 447, 0, 83, 0.1, 0.36, 0],
  ["F2A", 934, 517, 130, 113, 735, 295, 0, 124, 0.1, 0.36, 0],
  ["F1B", 800, 517, 130, 114, 735, 147, 0, 165, 0.1, 0.36, 0],
  ["F1A", 0, 666, 98, 111, 751, 0, 0, 209, 0.1, 0.36, 0],
  ["hatch", 751, 309, 96, 158, 298, 1302, 454, -844, 0.66, 0.84, 0],
  ["fin1", 181, 309, 86, 202, 1093, 1303, 0, -290, 0.64, 0.84, 2],
  ["fin2", 862, 0, 155, 266, 1205, 1320, 0, -290, 0.64, 0.84, 2]
];
const STEPS = [0, 0.1, 0.38, 0.6, 0.86]; // where each text block takes over
const CENTRE = 800;

const clamp = (v) => Math.min(1, Math.max(0, v));
const range = (v, a, b) => clamp((v - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);

const stage = document.querySelector('.stage');
const canvas = stage.querySelector('canvas');
const ctx = canvas.getContext('2d');
const steps = [...stage.querySelectorAll('.step')];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const atlas = new Image();
let shown = -1, eased = -1, step = -1;

// Part labels: text (| breaks the line), position in the layout, angle in degrees, and whether
// it sits on the part ('on') or beside it ('l' ends at x, 'r' starts at x, 'c' centred).
const F5 = 'tail'; // F5 and both stabilisers are one sprite
const LABELS = [
  ['F1A', 'F1A', 800, 74, 0, 'on'], ['F1B', 'F1B', 800, 206, 0, 'on'], ['F2A', 'F2A', 800, 317, 0, 'on'],
  ['F2B', 'F2B', 800, 533, 0, 'on'], ['F3A', 'F3A', 800, 661, 0, 'on'], ['F3B', 'F3B', 800, 827, 0, 'on'],
  ['F4A', 'F4A', 800, 980, 0, 'on'], ['F4B', 'F4B', 800, 1118, 0, 'on'], [F5, 'F5', 800, 1346, 0, 'on'],
  ['F6', 'F6', 800, 1492, 0, 'on'], ['fanC', 'Fan', 834, 1238, 0, 'r'], ['hatch', 'Hatch', 346, 1381, 0, 'on'],
  ['fin1', 'Fin lower', 1136, 1284, 0, 'c'], ['fin2', 'Fin upper', 1300, 1374, 0, 'r'], ['fin2', 'Rudder', 1276, 1582, 16, 'c'],
];
// One entry per side; the right-hand ones are mirrored
for (const [part, text, x, y, turn, place] of [
  ['wing?1', 'W?1', 604, 830, 0, 'on'], ['wing?2', 'W?2', 396, 902, 0, 'on'], ['wing?3', 'W?3', 182, 984, 0, 'on'],
  ['flap?1', 'Flap 1', 602, 965, -4, 'on'], ['flap?2', 'Flap 2', 396, 1011, -17, 'on'], ['flap?3', 'Aileron', 190, 1120, -15, 'c'],
  ['tip?', 'Winglet', 0, 962, 0, 'r'], ['nose?', 'Nacelle|front', 614, 1040, 0, 'l'], ['fan?', 'Fan', 624, 1122, 0, 'l'],
  ['nac?', 'Nacelle|rear', 614, 1244, 0, 'l'], ['tail', 'Stab', 652, 1436, -26, 'on'], ['elev?', 'Elevator', 662, 1578, -26, 'c'],
]) {
  LABELS.push([part.replace('?', 'L'), text.replace('?', 'L'), x, y, turn, place]);
  LABELS.push([part.replace('?', 'R'), text.replace('?', 'R'), 1600 - x, y, -turn, { l: 'r', r: 'l' }[place] || place]);
}
const byName = Object.fromEntries(PARTS.map((row) => [row[0], row]));
const ALIGN = { on: 'center', c: 'center', l: 'right', r: 'left' };

// On phones the view travels: it moves in on each group of parts until the names are readable.
// scroll progress, assembly progress, centre x, y, width and height to keep in view, and
// 1 where the step has buttons, so the drawing starts below them
const phone = matchMedia('(max-width: 640px), (max-height: 500px)');
const TOUR = [
  [0, 0, 800, 803, 1640, 1640, 1], [0.04, 0, 800, 803, 1640, 1640, 1],
  [0.13, 0.1, 862, 1300, 1210, 760, 0], [0.23, 0.1, 862, 1300, 1210, 760, 0],
  [0.37, 0.36, 800, 740, 1000, 1150, 0],
  [0.45, 0.38, 335, 960, 720, 560, 0], [0.52, 0.38, 335, 960, 720, 560, 0],
  [0.6, 0.38, 1265, 960, 720, 560, 0], [0.66, 0.38, 1265, 960, 720, 560, 0],
  [0.76, 0.6, 800, 1060, 800, 620, 0], [0.81, 0.62, 800, 1060, 800, 620, 0],
  [0.92, 0.86, 800, 800, 1300, 1250, 1], [1, 1, 800, 800, 1300, 1250, 1],
];

function view(p, w, h) {
  if (!phone.matches) {
    const zoom = ease(range(p, 0.66, 0.88));
    return { q: p, cx: CENTRE, cy: 803 - 51 * zoom, k: (Math.min(w, h) / 1610) * (1 + 0.26 * zoom), top: 0, near: +(w >= 520) };
  }
  let i = 1;
  while (i < TOUR.length - 1 && p > TOUR[i][0]) i++;
  const from = TOUR[i - 1], to = TOUR[i];
  const t = range(p, from[0], to[0]), e = ease(t);
  const mix = (n, at = e) => from[n] + (to[n] - from[n]) * at;
  const top = lift * mix(6);
  return { q: mix(1, t), cx: mix(2), cy: mix(3), k: Math.min(w / mix(4), (h - top) / mix(5)), top, near: range(1640 - mix(4), 200, 400) };
}

let width = 0, height = 0, lift = 0;

function resize() {
  const box = canvas.parentElement;
  width = box.clientWidth;
  height = box.clientHeight;
  if (!phone.matches) width = height = Math.floor(Math.min(width, height));
  lift = Math.max(0, -parseFloat(getComputedStyle(box).marginTop) || 0); // how far the canvas reaches up behind the text
  const density = Math.min(2, devicePixelRatio || 1);
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  shown = -1;
}

function draw(scroll) {
  const density = canvas.width / width;
  const { q: p, cx, cy, k: scale, top, near } = view(scroll, width, height);
  const k = scale * density;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(k, 0, 0, k, canvas.width / 2 - cx * k, ((height + top) / 2) * density - cy * k);
  for (const [, sx, sy, w, h, x, y, dx, dy, a, b, mode] of PARTS) {
    const t = ease(range(p, a, b));
    let left = x + dx * t, wide = w;
    if (mode === 1) { if (t === 1) continue; ctx.globalAlpha = 1 - range(t, 0.8, 1); }
    if (mode === 2) { wide = w * (1 - 0.95 * t); left = x + (CENTRE - wide / 2 - x) * t; }
    ctx.drawImage(atlas, sx, sy, w, h, left, y + dy * t, wide, h);
    ctx.globalAlpha = 1;
  }
  // Section codes fit inside their parts early; the longer names wait until the view is closer
  const codes = phone.matches ? range(scale, 0.2, 0.22) : near;
  const px = (width < 660 ? 11 : 12) / scale;
  ctx.font = `500 ${px}px Archivo, sans-serif`;
  ctx.textBaseline = 'middle';
  for (const [part, text, x, y, turn, place] of LABELS) {
    const [, , , , , , , dx, dy, a, b, mode] = byName[part];
    const t = ease(range(p, a, b));
    const on = place === 'on' && mode === 0;
    ctx.globalAlpha = on ? 1 - range(p, 0.6, 0.7) : 1 - range(t, 0, 0.12);
    if (/^(nac|fanC)/.test(part)) ctx.globalAlpha *= 1 - range(p, 0.16, 0.22); // the tail closes over these
    ctx.globalAlpha *= /^[FW][LR]?\d/.test(text) ? codes : near;
    if (ctx.globalAlpha === 0) continue;
    ctx.fillStyle = place === 'on' ? '#fff' : '#50555d';
    ctx.textAlign = ALIGN[place];
    ctx.save();
    ctx.translate(x + (mode === 2 ? 0 : dx * t), y + dy * t);
    ctx.rotate((turn * Math.PI) / 180);
    const lines = text.split('|');
    lines.forEach((line, i) => ctx.fillText(line, 0, (i - (lines.length - 1) / 2) * px * 1.15));
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  return p;
}

function frame() {
  requestAnimationFrame(frame);
  const r = stage.getBoundingClientRect();
  if (r.bottom < 0) return;
  const target = clamp(-r.top / Math.max(1, r.height - innerHeight));
  eased = eased < 0 || calm.matches ? target : eased + (target - eased) * 0.14;
  if (Math.abs(target - eased) < 0.0005) eased = target;
  if (eased === shown) return;
  shown = eased;
  const p = draw(eased);
  let s = 0;
  while (s < STEPS.length - 1 && p >= STEPS[s + 1] - 1e-6) s++;
  if (s !== step) { step = s; steps.forEach((el, i) => el.classList.toggle('on', i === s)); }
}

atlas.onload = () => document.fonts.load('500 12px Archivo').finally(() => {
  document.documentElement.classList.add('js');
  resize();
  new ResizeObserver(resize).observe(canvas.parentElement);
  requestAnimationFrame(frame);
});
atlas.src = 'img/falcon-50-atlas.webp';
