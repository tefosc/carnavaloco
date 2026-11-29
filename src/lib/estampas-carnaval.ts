import type { Serie } from '../data/series-credencial';

type Lienzo = CanvasRenderingContext2D;
type Paleta = { fondo: string; luz: string; secundario: string };

function trazo(c: Lienzo, d: string, color: string, grosor = 2) {
  c.strokeStyle = color;
  c.lineWidth = grosor;
  c.stroke(new Path2D(d));
}

function plano(c: Lienzo, d: string, color: string) {
  c.fillStyle = color;
  c.fill(new Path2D(d));
}

function ovalo(c: Lienzo, x: number, y: number, rx: number, ry: number, color: string, giro = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, giro, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
}

export function chichaYPan(c: Lienzo) {
  const sombra = '#512f24',
    miel = '#ffcf7e',
    barro = '#b95e39',
    verde = '#194b40';
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';
  ovalo(c, 0, 83, 91, 9, '#a47c45');
  const asa = 'M18 -49 C79 -91 80 -8 41 9';
  trazo(c, asa, sombra, 17);
  trazo(c, asa, barro, 10);
  trazo(c, 'M28 -53 C66 -76 70 -31 53 -12', miel, 2);
  const jarra =
    'M-45 -84 Q-21 -76 15 -85 L12 -59 C10 -44 18 -37 33 -20 C57 9 49 43 25 55 Q-3 69 -41 54 C-66 42 -71 12 -53 -15 C-40 -34 -30 -48 -32 -60Z';
  plano(c, jarra, sombra);
  c.save();
  c.clip(new Path2D(jarra));
  ovalo(c, -18, -4, 55, 77, barro);
  ovalo(c, -30, -5, 34, 67, '#d58046');
  for (let i = 0; i < 8; i++) trazo(c, 'M' + (-32 + i * 10) + ' -34 q38 46 3 95', '#934d34', 1.3);
  trazo(c, 'M-75 -7 Q-9 23 58 -9', verde, 17);
  trazo(c, 'M-75 -17 Q-9 13 58 -19 M-75 3 Q-9 33 58 1', miel, 2.4);
  for (let i = 0; i < 8; i++) {
    const x = -56 + i * 13,
      y = 5 - 0.004 * (x + 6) ** 2;
    plano(c, `M${x} ${y} l5 -4 5 5 -5 4Z`, miel);
  }
  trazo(c, 'M-46 -80 Q-12 -67 18 -80 M-45 -72 Q-12 -60 16 -73', miel, 3);
  c.restore();
  ovalo(c, -15, -84, 34, 7, sombra, -0.04);
  trazo(c, 'M-48 -85 Q-24 -73 18 -84', miel, 3.5);
  function pan(x: number, y: number, escala: number, angulo: number) {
    c.save();
    c.translate(x, y);
    c.rotate(angulo);
    c.scale(escala, escala);
    const hogaza = 'M-44 4 C-44 -20 -18 -30 9 -25 C31 -22 47 -9 45 5 C43 25 -40 29 -44 4Z';
    plano(c, hogaza, sombra);
    plano(c, 'M-42 2 C-39 -17 -16 -27 8 -23 C33 -21 42 -7 43 2 C40 16 -31 25 -42 2Z', miel);
    for (let i = 0; i < 3; i++) {
      c.save();
      c.translate(-24 + i * 19, 0);
      plano(c, 'M-4 -10 Q5 -15 12 -14 Q0 -5 -3 4 Q-7 2 -4 -10Z', '#a85b33');
      c.restore();
    }
    trazo(c, 'M-35 7 Q-12 19 23 7', '#d5954e', 1.8);
    c.restore();
  }
  pan(42, 41, 0.98, -0.25);
  pan(-27, 65, 1.06, 0.11);
  c.restore();
}

function guitarra(c: Lienzo) {
  const tinta = '#442435',
    oro = '#f2ab50',
    crema = '#ffe4a2';
  c.save();
  c.translate(518, 155);
  c.scale(0.86, 0.86);
  c.rotate(0.25);
  const caja =
    'M-35 -12 C-69 -39 -106 -11 -96 21 C-87 47 -94 50 -110 71 C-153 130 -78 172 -24 146 C12 129 15 107 6 85 C-4 66 -1 59 14 46 C49 14 17 -30 -14 -17Z';
  plano(c, caja, tinta);
  c.save();
  c.translate(-3, -5);
  plano(c, caja, oro);
  trazo(c, caja, crema, 3);
  c.clip(new Path2D(caja));
  for (let i = -145; i < 40; i += 6) trazo(c, `M${i} -32 q-14 84 1 205`, '#bc7743', 1);
  c.restore();
  ovalo(c, -40, 41, 25, 25, tinta);
  ovalo(c, -40, 41, 22, 22, crema);
  ovalo(c, -40, 41, 18, 18, tinta);
  plano(c, 'M-50 10 L-44 -123 -23 -123 -29 10Z', tinta);
  plano(c, 'M-47 -120 l-1 -37 30 -3 -3 40Z', oro);
  for (let i = 0; i < 3; i++) {
    trazo(c, `M-52 ${-152 + i * 11} h38`, crema, 4);
    for (const x of [-51, -15]) ovalo(c, x, -152 + i * 11, 4, 3, tinta);
  }
  for (let i = 0; i < 12; i++) trazo(c, `M-47 ${-116 + i * 10} h23`, '#d2996f', 1.4);
  plano(c, 'M-65 97 h47 v9 h-47Z', tinta);
  for (let i = 0; i < 6; i++) trazo(c, `M${-43 + i * 2.5} -140 L${-49 + i * 3} 101`, crema, 1);
  c.restore();
}

function copla(c: Lienzo, barrio: boolean, ilustracion?: HTMLImageElement) {
  plano(c, 'M0 18 L595 0 605 299 12 331Z', '#542838');
  plano(c, 'M8 8 L584 0 599 289 16 320Z', '#ffe8b1');
  for (let i = 0; i < 6; i++) trazo(c, `M16 ${75 + i * 40} l558 -24`, '#d8ae80', 1);
  c.save();
  c.translate(35, 63);
  c.rotate(-0.039);
  c.fillStyle = '#983b37';
  c.font = '700 15px Georgia';
  c.fillText(barrio || ilustracion ? 'CANTO DEL BARRIO' : 'CANTO DE CARNAVAL', 0, 0);
  c.fillStyle = '#482535';
  c.font = 'italic bold 31px Georgia';
  [
    'Mi caja llama a tu puerta,',
    'tu guitarra al callejón.',
    'Si me cantas la primera,',
    'yo te canto el corazón.',
  ].forEach((linea, i) => c.fillText(linea, 0, 59 + i * 40, 335));
  c.restore();
  if (ilustracion) {
    c.save();
    c.globalCompositeOperation = 'multiply';
    c.drawImage(ilustracion, 361, 46, 214, 214);
    c.restore();
  } else if (barrio) {
    c.save();
    c.translate(463, 164);
    c.scale(1.25, 1.25);
    chichaYPan(c);
    c.restore();
  } else guitarra(c);
}

function caja(c: Lienzo) {
  c.save();
  c.translate(272, 177);
  c.rotate(-0.23);
  plano(c, 'M-145 -54 Q-2 -112 147 -54 V58 Q40 146 -145 75Z', '#b35538');
  for (let i = -142; i < 144; i += 37) {
    trazo(c, `M${i} -49 l17 131 19 -130`, '#ffe4a3', 4);
  }
  trazo(c, 'M-146 65 Q-1 150 147 54', '#4c292b', 12);
  ovalo(c, 0, -49, 148, 62, '#512f31');
  ovalo(c, 0, -54, 142, 55, '#f6ca88');
  ovalo(c, -2, -58, 130, 45, '#e7af6d');
  for (let i = 0; i < 5; i++) trazo(c, `M-87 ${-64 + i * 4} q38 -19 84 -9`, '#cc935a', 1.5);
  trazo(c, 'M62 -35 L236 -133', '#402d34', 12);
  trazo(c, 'M65 -38 L235 -136', '#ffe2a3', 6);
  ovalo(c, 60, -36, 20, 12, '#763f37', -0.5);
  c.restore();
}

function balcon(c: Lienzo) {
  const azul = '#23455a',
    oro = '#ffcd91',
    madera = '#a85138';
  plano(c, 'M76 290 V77 Q305 -44 528 77 V290Z', '#dd9158');
  for (let i = 0; i < 3; i++) {
    const x = 105 + i * 137;
    plano(c, `M${x} 225 V97 q54 -82 110 0 v128Z`, azul);
    trazo(c, `M${x + 6} 220 V100 q48 -69 98 0 v120 M${x + 55} 65 v160`, oro, 5);
  }
  plano(c, 'M59 212 H542 L523 231 H77Z', madera);
  for (let i = 0; i < 21; i++) {
    const x = 86 + i * 21;
    plano(c, `M${x} 225 h9 q-7 10 0 20 q6 9 -1 17 v12 h-8 v-13 q-8 -9 -1 -18 q5 -10 1 -18Z`, oro);
  }
  plano(c, 'M62 272 h478 l-15 13 H78Z', madera);
  for (let i = 0; i < 31; i++) {
    const x = 89 + i * 14,
      y = 210 - Math.abs(Math.sin(i * 1.2)) * 16;
    trazo(c, `M${x} 215 q-4 -9 3 -18`, '#41664c', 3);
    ovalo(c, x, y, 5, 5, i % 2 ? '#bd3648' : '#ffb864');
  }
}

function serpentina(c: Lienzo) {
  const curva =
    'M-53 276 C135 315 98 46 220 95 C345 152 163 273 158 182 C156 82 402 4 410 125 C415 252 285 273 311 180 C340 82 504 164 642 37';
  c.lineCap = 'butt';
  trazo(c, curva, '#8c3e58', 31);
  c.save();
  c.translate(0, -9);
  trazo(c, curva, '#ffbc65', 28);
  trazo(c, curva, '#fff1ad', 2);
  c.restore();
  trazo(c, 'M-32 117 C115 6 88 171 194 85 S378 15 370 80 S478 280 637 201', '#e76c83', 13);
  for (let i = 0; i < 26; i++) {
    const x = (i * 107) % 605,
      y = (i * 79) % 324;
    plano(c, `M${x} ${y} l7 -3 3 8 -7 3Z`, i % 2 ? '#bce2cb' : '#f89684');
  }
}

function panuelo(c: Lienzo) {
  const silueta =
    'M30 259 Q116 16 204 31 Q322 51 408 59 Q495 96 570 21 Q548 119 466 170 Q383 222 438 307 Q333 272 275 232 Q158 151 30 259Z';
  plano(c, silueta, '#ffcfc1');
  trazo(c, silueta, '#fff0d6', 3);
  plano(c, 'M30 259 Q133 26 204 31 Q155 52 155 134 Q119 173 30 259Z', '#d67f85');
  plano(c, 'M204 31 Q302 54 408 59 Q451 117 466 170 Q361 114 300 144Z', '#e99d98');
  plano(c, 'M275 232 Q354 104 466 170 Q386 224 438 307Z', '#b95d79');
  trazo(c, 'M47 239 Q141 153 234 198 T426 294 M45 247 Q141 161 231 205 T430 300', '#f4ebcd', 3);
  for (let i = 0; i < 20; i++) {
    const x = 49 + i * 25,
      y = 255 - 76 * Math.sin(i * 0.35);
    if (i < 16) trazo(c, `M${x} ${y - 8} l-5 11`, '#fff0d6', 2);
  }
}

function farol(c: Lienzo) {
  const oro = '#ffc66f';
  function linterna(x: number, y: number, s: number) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    trazo(c, 'M0 -195 V-104', oro, 2);
    plano(c, 'M-38 -98 l76 0 48 72 -22 86 -55 39 -57 -35 -29 -87Z', '#ffb35b');
    plano(c, 'M-38 -98 l16 75 31 122 -57 -35 -29 -87Z', '#cd6156');
    plano(c, 'M38 -98 l-11 76 -18 121 55 -39 22 -86Z', '#dc8251');
    trazo(c, 'M-77 -23 Q0 -9 86 -26 M-49 64 Q1 82 64 60', '#703f48', 3);
    plano(c, 'M-41 -105 h82 v11 h-82Z', '#dd8960');
    trazo(c, 'M9 99 v25', oro, 4);
    for (let i = -2; i <= 2; i++) trazo(c, `M9 118 l${i * 3} 19`, oro, 2);
    c.restore();
  }
  linterna(96, 75, 0.55);
  linterna(300, 165, 1.19);
  linterna(511, 99, 0.76);
}

function bordado(c: Lienzo) {
  const flor = [
    '....oo....',
    '.rr.oo.rr.',
    'rrrr..rrrr',
    '.rrrrrrrr.',
    '..rryyrr..',
    '..rryyrr..',
    '.rrrrrrrr.',
    'rrrr..rrrr',
    '.rr.oo.rr.',
    '....oo....',
    '....gg....',
    '.gg.gg....',
    '..gggg.gg.',
    '....gggg..',
  ];
  function coser(x: number, y: number, p: number) {
    const hilos: Record<string, string> = { r: '#ed7985', y: '#ffce78', g: '#9cd1a9', o: '#ffbc86' };
    flor.forEach((fila, j) =>
      Array.from(fila).forEach((punto, i) => {
        if (punto === '.') return;
        const a = x + i * p,
          b = y + j * p;
        trazo(
          c,
          `M${a} ${b} l${p - 2} ${p - 2} M${a + p - 2} ${b} l-${p - 2} ${p - 2}`,
          hilos[punto],
          p * 0.25,
        );
      }),
    );
  }
  for (let x = 5; x < 605; x += 13) trazo(c, `M${x} 0 v330`, '#384a49', 1);
  coser(30, 90, 12);
  coser(200, 14, 20);
  coser(455, 90, 12);
}

function picado(c: Lienzo) {
  trazo(c, 'M-10 15 Q300 144 615 18', '#ffe9b4', 3);
  for (let i = 0; i < 5; i++) {
    const x = -31 + i * 139,
      y = [11, 52, 74, 61, 21][i];
    c.save();
    c.translate(x, y);
    c.rotate([0.29, 0.15, 0, -0.14, -0.27][i]);
    plano(
      c,
      'M0 0 h118 v142 l-9 15 -10 -7 -9 13 -10 -8 -12 12 -12 -8 -12 8 -12 -12 -10 8 -9 -13 -10 7 -3 -10Z',
      ['#e97a65', '#f1b763', '#92c5b9', '#eb8ca8', '#e8c577'][i],
    );
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4;
      ovalo(c, 58 + 19 * Math.cos(a), 79 + 19 * Math.sin(a), 12, 5, '#3c2845', a);
    }
    ovalo(c, 58, 79, 6, 6, '#3c2845');
    for (let j = 0; j < 7; j++) plano(c, `M${12 + j * 15} 118 l4 5 -4 5 -4 -5Z`, '#3c2845');
    trazo(c, 'M6 12 h106 M6 136 h106', '#754855', 1);
    c.restore();
  }
}

function aguacero(c: Lienzo) {
  for (let i = 0; i < 39; i++) {
    const x = (i * 81) % 640,
      y = (i * 53) % 260;
    trazo(c, `M${x} ${y} l-6 16`, '#8cbfc8', 2);
  }
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.ellipse(308, 268, 62 + i * 40, 8 + i * 8, 0, 0, 2 * Math.PI);
    c.strokeStyle = i % 2 ? '#66b9c0' : '#c4edcf';
    c.lineWidth = 3;
    c.stroke();
  }
  plano(c, 'M316 20 C315 67 254 111 258 164 C261 223 370 236 387 173 C400 125 340 75 316 20Z', '#7ed3cf');
  plano(
    c,
    'M316 20 C308 89 274 115 275 163 C276 194 297 209 326 215 C250 213 242 166 266 122Z',
    '#3a88a6',
  );
  trazo(c, 'M336 104 Q378 158 355 177', '#e5f5cf', 9);
}

const planchas = {
  copla: { fondo: '#8f3b45', luz: '#fff1cc', secundario: '#ffdb94', dibujar: copla },
  caja: { fondo: '#763b33', luz: '#ffedcb', secundario: '#ffcf89', dibujar: caja },
  balcon: { fondo: '#243f50', luz: '#fff0d0', secundario: '#ffd39a', dibujar: balcon },
  serpentina: { fondo: '#323553', luz: '#ffebce', secundario: '#ffd599', dibujar: serpentina },
  panuelo: { fondo: '#713a5a', luz: '#ffe4d4', secundario: '#ffd0a7', dibujar: panuelo },
  farol: { fondo: '#27273d', luz: '#ffebc4', secundario: '#ffc778', dibujar: farol },
  bordado: { fondo: '#263b3a', luz: '#fff1cc', secundario: '#ffcb94', dibujar: bordado },
  picado: { fondo: '#3c2845', luz: '#ffedcf', secundario: '#ffda97', dibujar: picado },
  aguacero: { fondo: '#193f56', luz: '#edf5db', secundario: '#b3ecdb', dibujar: aguacero },
} satisfies Record<
  Exclude<Serie, 'malla' | 'raso' | 'cucurucho'>,
  Paleta & { dibujar: (c: Lienzo, sanSebastian: boolean, ilustracion?: HTMLImageElement) => void }
>;

export function estampa(
  c: Lienzo,
  serie: keyof typeof planchas,
  sanSebastian: boolean,
  ilustracion?: HTMLImageElement,
) {
  const plancha = planchas[serie];
  c.fillStyle = plancha.fondo;
  c.fillRect(0, 0, 660, 860);
  c.save();
  c.translate(28, 204);
  c.beginPath();
  c.rect(0, 0, 604, 330);
  c.clip();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  plancha.dibujar(c, sanSebastian, ilustracion);
  c.restore();
  return plancha;
}

export function cucurucho(c: Lienzo, mascara?: HTMLImageElement) {
  c.fillStyle = '#173d4a';
  c.fillRect(0, 0, 660, 860);
  c.save();
  c.translate(30, 187);
  plano(c, 'M8 347 L155 0 168 0 86 347Z', '#e99b4d');
  plano(c, 'M87 347 L386 10 404 0 241 347Z', '#41929a');
  plano(c, 'M328 347 L602 38 602 107 457 347Z', '#f2ba61');
  if (mascara) c.drawImage(mascara, 192, -12, 229, 384);
  c.restore();
  return { luz: '#fff0cb', secundario: '#ffce82' };
}
