// Ilustrações vetoriais originais dos movimentos (traço editorial, vista lateral).
// Cada pose é um conjunto de articulações em um viewBox 240x140; o colchonete fica em y=118.
// Membros do lado "de trás" são desenhados em tom mais claro para dar profundidade.

const P = {
  supineBase: { head: [56, 107], neck: [72, 111], hip: [132, 112] },
};

export const poses = {
  "em-pe": {
    head: [120, 15], neck: [120, 28], hip: [120, 62],
    kneeB: [117, 90], footB: [116, 116], kneeF: [123, 90], footF: [124, 116],
    elbowB: [114, 46], handB: [111, 64], elbowF: [127, 46], handF: [130, 64],
  },
  respiracao: {
    ...P.supineBase,
    kneeB: [160, 82], footB: [184, 115], kneeF: [164, 84], footF: [188, 115],
    elbowB: [90, 118], handB: [102, 104], elbowF: [94, 116], handF: [106, 102],
    marks: [{ type: "breath", x: 104, y: 92 }],
  },
  bascula: {
    ...P.supineBase,
    kneeB: [160, 82], footB: [184, 115], kneeF: [164, 84], footF: [188, 115],
    elbowB: [98, 116], handB: [124, 116], elbowF: [100, 115], handF: [126, 115],
    marks: [{ type: "arc", x: 132, y: 100, r: 13, from: 200, to: 320 }],
  },
  ponte: {
    head: [57, 108], neck: [73, 112], hip: [134, 84], spine: [104, 96],
    kneeB: [163, 74], footB: [184, 115], kneeF: [167, 76], footF: [188, 115],
    elbowB: [96, 117], handB: [120, 117], elbowF: [98, 116], handF: [122, 116],
    marks: [{ type: "arrow", x1: 134, y1: 106, x2: 134, y2: 92 }],
  },
  "joelho-mesa": {
    ...P.supineBase,
    kneeB: [162, 84], footB: [186, 115], kneeF: [134, 76], footF: [166, 78],
    elbowB: [98, 116], handB: [124, 116], elbowF: [100, 115], handF: [126, 115],
    marks: [{ type: "arrow", x1: 168, y1: 88, x2: 172, y2: 108 }],
  },
  "rotacao-joelhos": {
    ...P.supineBase,
    kneeB: [162, 92], footB: [186, 115], kneeF: [166, 94], footF: [190, 115],
    elbowB: [80, 117], handB: [58, 117], elbowF: [86, 116], handF: [64, 116],
    marks: [{ type: "arc", x: 164, y: 98, r: 16, from: 210, to: 330 }],
  },
  "elevacao-tronco": {
    head: [66, 90], neck: [80, 101], hip: [132, 112], spine: [104, 110],
    kneeB: [160, 82], footB: [184, 115], kneeF: [164, 84], footF: [188, 115],
    elbowB: [80, 78], handB: [60, 84], elbowF: [84, 80], handF: [62, 86],
  },
  "cem-preparatorio": {
    head: [66, 92], neck: [80, 102], hip: [132, 112], spine: [104, 110],
    kneeB: [130, 78], footB: [162, 80], kneeF: [134, 76], footF: [166, 78],
    elbowB: [104, 104], handB: [126, 104], elbowF: [106, 103], handF: [128, 103],
    marks: [{ type: "pulse", x: 106, y: 92 }],
  },
  "gato-vaca": {
    head: [56, 80], neck: [72, 82], hip: [150, 82], spine: [110, 62],
    kneeB: [146, 116], footB: [186, 116], kneeF: [152, 116], footF: [192, 116],
    elbowB: [70, 100], handB: [70, 116], elbowF: [74, 100], handF: [74, 116],
    marks: [{ type: "arrow", x1: 110, y1: 56, x2: 110, y2: 44 }],
  },
  "quatro-apoios": {
    head: [56, 76], neck: [72, 82], hip: [150, 82], spine: [110, 84],
    kneeB: [150, 116], footB: [190, 116], kneeF: [186, 82], footF: [220, 80],
    elbowB: [72, 100], handB: [72, 116], elbowF: [50, 78], handF: [28, 74],
  },
  "extensao-prona": {
    head: [72, 88], neck: [88, 98], hip: [142, 112], spine: [114, 110],
    kneeB: [180, 114], footB: [216, 113], kneeF: [182, 115], footF: [218, 114],
    elbowB: [94, 116], handB: [72, 116], elbowF: [96, 117], handF: [74, 117],
    marks: [{ type: "arrow", x1: 50, y1: 104, x2: 50, y2: 80 }],
  },
  ostra: {
    head: [54, 100], neck: [70, 106], hip: [140, 106],
    kneeB: [168, 114], footB: [196, 114], kneeF: [164, 86], footF: [196, 108],
    elbowB: [44, 116], handB: [36, 104], elbowF: [100, 104], handF: [104, 116],
    marks: [{ type: "arc", x: 170, y: 104, r: 16, from: 250, to: 330 }],
  },
  "perna-lateral": {
    head: [54, 100], neck: [70, 106], hip: [140, 106],
    kneeB: [178, 112], footB: [214, 114], kneeF: [176, 98], footF: [212, 88],
    elbowB: [44, 116], handB: [36, 104], elbowF: [100, 104], handF: [104, 116],
    marks: [{ type: "arrow", x1: 222, y1: 108, x2: 222, y2: 86 }],
  },
  "alongamento-sentado": {
    head: [142, 70], neck: [130, 76], hip: [100, 112], spine: [106, 84],
    kneeB: [146, 113], footB: [190, 113], kneeF: [148, 114], footF: [192, 114],
    elbowB: [150, 86], handB: [172, 92], elbowF: [152, 88], handF: [174, 94],
    marks: [{ type: "arrow", x1: 180, y1: 80, x2: 198, y2: 86 }],
  },
  "rolamento-pe": {
    head: [146, 84], neck: [140, 72], hip: [118, 62], spine: [140, 52],
    kneeB: [117, 90], footB: [116, 116], kneeF: [121, 90], footF: [122, 116],
    elbowB: [146, 90], handB: [148, 106], elbowF: [150, 90], handF: [152, 106],
    marks: [{ type: "arc", x: 128, y: 62, r: 24, from: 290, to: 20 }],
  },
  "alongamento-posterior": {
    ...P.supineBase,
    kneeB: [162, 84], footB: [186, 115], kneeF: [134, 76], footF: [136, 40],
    elbowB: [104, 96], handB: [122, 82], elbowF: [106, 94], handF: [124, 80],
    props: [{ d: "M122 82 L137 37 L124 80" }],
  },
};

const COLORS = { front: "var(--fig, #2F4A3A)", back: "var(--fig-back, #9CAF94)", mat: "var(--fig-mat, #E6DCCB)", mark: "var(--fig-mark, #A98C67)" };

const line = (a, b, w, c) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const limb = (a, b, c, w, col) => `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${c[0]} ${c[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;

function arcPath(x, y, r, from, to) {
  const rad = (d) => (d * Math.PI) / 180;
  let sweep = to - from; if (sweep < 0) sweep += 360;
  const x1 = x + r * Math.cos(rad(from)), y1 = y + r * Math.sin(rad(from));
  const x2 = x + r * Math.cos(rad(to)), y2 = y + r * Math.sin(rad(to));
  return { d: `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${sweep > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`, end: [x2, y2], ang: to + 90 };
}

function head(x, y, angle) {
  const rad = (angle * Math.PI) / 180, s = 5;
  const p1 = [x - s * Math.cos(rad - 0.5), y - s * Math.sin(rad - 0.5)];
  const p2 = [x - s * Math.cos(rad + 0.5), y - s * Math.sin(rad + 0.5)];
  return `<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L${x} ${y} L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" stroke="${COLORS.mark}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function marks(list = []) {
  return list.map((m) => {
    if (m.type === "arrow") {
      const ang = (Math.atan2(m.y2 - m.y1, m.x2 - m.x1) * 180) / Math.PI;
      return `<line x1="${m.x1}" y1="${m.y1}" x2="${m.x2}" y2="${m.y2}" stroke="${COLORS.mark}" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 4"/>${head(m.x2, m.y2, ang)}`;
    }
    if (m.type === "arc") {
      const a = arcPath(m.x, m.y, m.r, m.from, m.to);
      return `<path d="${a.d}" stroke="${COLORS.mark}" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="1 4"/>${head(a.end[0], a.end[1], a.ang)}`;
    }
    if (m.type === "breath") {
      return [0, 1, 2].map((i) => `<path d="M${m.x - 10 - i * 6} ${m.y - i * 7} q${10 + i * 6} -${6 + i * 2} ${20 + i * 12} 0" stroke="${COLORS.mark}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="${1 - i * 0.25}"/>`).join("");
    }
    if (m.type === "pulse") {
      return [0, 1, 2].map((i) => `<line x1="${m.x + i * 6}" y1="${m.y - 4}" x2="${m.x + i * 6}" y2="${m.y + 4}" stroke="${COLORS.mark}" stroke-width="1.8" stroke-linecap="round" opacity="${1 - i * 0.25}"/>`).join("");
    }
    return "";
  }).join("");
}

/** Gera o SVG de uma pose. */
export function figure(id, { label = "", width = 240, mat = true } = {}) {
  const p = poses[id];
  if (!p) throw new Error(`Pose desconhecida: ${id}`);
  const torso = p.spine
    ? `<path d="M${p.neck[0]} ${p.neck[1]} Q${p.spine[0]} ${p.spine[1]} ${p.hip[0]} ${p.hip[1]}" stroke="${COLORS.front}" stroke-width="11" stroke-linecap="round" fill="none"/>`
    : line(p.neck, p.hip, 11, COLORS.front);
  const props = (p.props || []).map((pr) => `<path d="${pr.d}" stroke="${COLORS.mark}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
  return `<svg class="figure" viewBox="0 0 240 140" width="${width}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || id}">
  ${mat ? `<rect x="14" y="118" width="212" height="6" rx="3" fill="${COLORS.mat}"/>` : ""}
  ${limb(p.hip, p.kneeB, p.footB, 7, COLORS.back)}
  ${limb(p.neck, p.elbowB, p.handB, 5.5, COLORS.back)}
  ${torso}
  ${limb(p.hip, p.kneeF, p.footF, 7.5, COLORS.front)}
  ${props}
  ${limb(p.neck, p.elbowF, p.handF, 6, COLORS.front)}
  <circle cx="${p.head[0]}" cy="${p.head[1]}" r="9.5" fill="${COLORS.front}"/>
  ${marks(p.marks)}
</svg>`;
}
