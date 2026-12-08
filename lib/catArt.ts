import type { Cat, CatArtOptions } from "./cats";

/**
 * Рисованные коты: запасной вариант, когда гифка недоступна, и миниатюры в галерее.
 * Строки собираются только из констант ниже и данных из lib/cats.ts,
 * пользовательский ввод сюда не попадает.
 */

const INK = "#1B1730";
const STRIPE = "rgba(27,23,48,.35)";

const star = (x: number, y: number, s: number, c = "#FFD84A") =>
  `<path d="M${x} ${y - s} l${s * 0.3} ${s * 0.7} l${s * 0.7} ${s * 0.3} l${-s * 0.7} ${s * 0.3} l${-s * 0.3} ${s * 0.7} l${-s * 0.3} ${-s * 0.7} l${-s * 0.7} ${-s * 0.3} l${s * 0.7} ${-s * 0.3}Z" fill="${c}" stroke-width="2.5"/>`;

const mirror = (s: string) => s + `<g transform="translate(300 0) scale(-1 1)">${s}</g>`;

function eye(o: CatArtOptions) {
  const e = o.eye ?? "#9BCB3C";
  const lid = o.lid ?? o.fur;
  const round = `<ellipse cx="116" cy="146" rx="14" ry="15" fill="${e}" stroke-width="3"/><ellipse cx="116" cy="146" rx="5" ry="11" fill="${INK}" stroke="none"/><circle cx="111" cy="140" r="3" fill="#fff" stroke="none"/>`;
  const tears = o.tears
    ? `<path d="M108 166 q-9 20 0 28 q9 -8 0 -28Z" fill="#8FD3FF" stroke-width="2.5"/>`
    : "";
  switch (o.eyes) {
    case "half":
      return round + `<path d="M98 128 h36 v17 h-36z" fill="${lid}" stroke="none"/><path d="M100 145 h32" fill="none" stroke-width="3.5" stroke-linecap="round"/>`;
    case "angry":
      return round + `<path d="M98 126 L136 126 L136 150 L98 136Z" fill="${lid}" stroke="none"/><path d="M98 136 L136 150" fill="none" stroke-width="5" stroke-linecap="round"/>`;
    case "teary":
      return `<ellipse cx="116" cy="146" rx="18" ry="19" fill="${e}" stroke-width="3"/><ellipse cx="116" cy="147" rx="12" ry="13" fill="${INK}" stroke="none"/><circle cx="110" cy="139" r="5" fill="#fff" stroke="none"/><circle cx="122" cy="153" r="2.5" fill="#fff" stroke="none"/>` + tears;
    case "happy":
      return `<path d="M102 151 Q116 130 130 151" fill="none" stroke-width="5" stroke-linecap="round"/>`;
    case "closed":
      return `<path d="M102 143 Q116 156 130 143" fill="none" stroke-width="5" stroke-linecap="round"/>`;
    case "polite":
      return `<path d="M102 147 Q116 139 130 147" fill="none" stroke-width="5" stroke-linecap="round"/><path d="M106 153 h20" fill="none" stroke-width="2.5" stroke-linecap="round"/>`;
    case "wide":
      return `<circle cx="116" cy="146" r="17" fill="#fff" stroke-width="3"/><circle cx="119" cy="147" r="5" fill="${INK}" stroke="none"/>`;
    default:
      return round;
  }
}

function mouth(o: CatArtOptions, live: boolean) {
  const line = 'fill="none" stroke-width="3.5" stroke-linecap="round"';
  switch (o.mouth) {
    case "frown":
      return `<path d="M150 175 v5 M134 195 q16 -14 32 0" ${line}/>`;
    case "smile":
      return `<path d="M150 175 v5" ${line}/><path d="M130 181 q20 26 40 0Z" fill="#7A2136" stroke-width="3"/>`;
    case "open":
      return `<g class="${live ? "a-pop" : ""}"><ellipse cx="150" cy="195" rx="17" ry="20" fill="#7A2136" stroke-width="3"/><ellipse cx="150" cy="205" rx="9" ry="7" fill="#F4879A" stroke="none"/></g>`;
    case "polite":
      return `<path d="M150 175 v5 M130 185 q20 8 40 0 M127 181 l3 7 M173 181 l-3 7" ${line}/>`;
    case "gasp":
      return `<path d="M150 175 v4" ${line}/><ellipse cx="150" cy="189" rx="6" ry="7" fill="#7A2136" stroke-width="3"/>`;
    default:
      return `<path d="M150 175 v7 q-9 10 -18 2 M150 182 q9 10 18 2" ${line}/>`;
  }
}

function head(o: CatArtOptions, live = false) {
  const f = o.fur;
  const f2 = o.fur2 ?? "#fff";
  const inner = o.inner ?? "#F4A7B4";
  const ears = {
    normal: `<path d="M80 122 L86 48 L138 94Z" fill="${f}"/><path d="M93 104 L95 70 L120 92Z" fill="${inner}" stroke="none"/>`,
    tuft: `<path d="M82 120 L70 28 L134 92Z" fill="#2B2320"/><path d="M70 28 L58 8 M70 28 L71 4 M70 28 L83 9" fill="none" stroke-linecap="round"/>`,
    big: `<path d="M78 128 L40 44 L134 94Z" fill="${f}"/><path d="M85 112 L60 64 L118 94Z" fill="${inner}" stroke="none"/>`,
    none: "",
  }[o.ears ?? "normal"];

  let s = mirror(ears);
  s += `<ellipse cx="150" cy="150" rx="84" ry="70" fill="${f}"/>`;
  if (o.blaze) {
    s += `<path d="M150 92 C138 128 118 160 114 188 C128 216 172 216 186 188 C182 160 162 128 150 92Z" fill="${f2}" stroke="none"/>`;
  } else if (!o.bare) {
    s += `<ellipse cx="150" cy="183" rx="36" ry="24" fill="${f2}" stroke="none"/>`;
  }
  if (o.stripes) {
    s += `<path d="M150 84 v22 M131 88 l5 18 M169 88 l-5 18" fill="none" stroke="${STRIPE}" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (o.wrinkles) {
    s += `<path d="M128 104 q22 -9 44 0 M135 115 q15 -6 30 0" fill="none" stroke-width="2.5" stroke-linecap="round"/>`;
  }
  if (!o.bare) {
    s += mirror(
      `<path d="M104 182 L50 172 M104 190 L50 199" fill="none" stroke="${o.whisk ?? INK}" stroke-width="2.5" stroke-linecap="round"/>`,
    );
  }
  s += mirror(eye(o));
  s += `<path d="M142 166 h16 l-8 9z" fill="#E8798D" stroke-width="2.5"/>` + mouth(o, live);
  return s;
}

/** SVG-строка кота. `live` включает анимации (для большой карточки). */
export function catSvg(cat: Cat, live = false) {
  const o = cat.art;
  let back = "";
  let front = "";
  let headTransform = "";
  let body = `<path d="M62 306 C62 236 108 214 150 214 C192 214 238 236 238 306Z" fill="${o.fur}"/>`;

  switch (o.extra) {
    case "mess":
      back =
        `<g transform="translate(-58 34) rotate(-9 150 150) scale(.62)">${head({ bg: "", fur: "#E9A04B", fur2: "#FBE3C2", eyes: "round", eye: "#F2C230", stripes: true })}</g>` +
        `<g transform="translate(172 34) rotate(9 150 150) scale(.62)">${head({ bg: "", fur: "#F7F4EE", fur2: "#fff", eyes: "round", eye: "#6FB7E8" })}</g>`;
      break;
    case "banana":
      back = `<path d="M150 30 C232 30 262 112 256 192 C252 252 230 306 230 306 H70 C70 306 48 252 44 192 C38 112 68 30 150 30Z" fill="#FFD84A"/><path d="M139 33 q5 -25 22 -23 q5 11 -3 23Z" fill="#8A5A2B"/>`;
      body = "";
      break;
    case "long":
      headTransform = ' transform="translate(66 -20) scale(.56)"';
      body = `<ellipse cx="98" cy="128" rx="20" ry="11" transform="rotate(-28 98 128)" fill="${o.fur}"/><ellipse cx="202" cy="128" rx="20" ry="11" transform="rotate(28 202 128)" fill="${o.fur}"/><rect x="112" y="88" width="76" height="240" rx="38" fill="${o.fur}"/>`;
      front = `<path d="M250 22 V292 M241 22 h18 M241 292 h18 M244 112 h12 M244 202 h12" fill="none" stroke-width="3" stroke-linecap="round"/>`;
      break;
    case "hat":
      front = `<ellipse cx="150" cy="92" rx="54" ry="11" fill="#4B35E0"/><path d="M110 90 L150 6 L190 90Z" fill="#4B35E0"/>${star(150, 58, 9)}${star(44, 70, 14)}${star(256, 104, 11, "#fff")}${star(246, 40, 8)}`;
      break;
    case "glass":
      front = `<rect x="-6" y="262" width="312" height="50" fill="#8A5A2B"/><path d="M222 200 h36 q2 34 -18 38 q-20 -4 -18 -38Z" fill="#fff" fill-opacity=".6"/><path d="M224 217 h32 q-2 18 -16 20 q-14 -2 -16 -20Z" fill="#9B1B3B" stroke="none"/><path d="M240 238 v24 M228 263 h24" fill="none" stroke-linecap="round"/>`;
      break;
    case "salad":
      front = `<rect x="-6" y="264" width="312" height="50" fill="#fff"/><circle cx="130" cy="256" r="12" fill="#5BBF5A"/><circle cx="170" cy="256" r="12" fill="#5BBF5A"/><circle cx="150" cy="250" r="14" fill="#7AD36E"/><circle cx="160" cy="258" r="6" fill="#E8463C"/><ellipse cx="150" cy="268" rx="52" ry="10" fill="#fff"/>`;
      break;
    case "notes":
      front = `<g fill="${INK}" stroke="none" font-size="44"><text x="26" y="84">♪</text><text x="236" y="70">♫</text><text x="252" y="150" font-size="30">♪</text></g>`;
      break;
    case "question":
      front = `<g fill="${INK}" stroke="none" style="font-family:var(--display)"><text x="224" y="78" font-size="64">?</text><text x="30" y="96" font-size="38">?</text></g>`;
      break;
  }

  const anim = live && o.anim ? ` class="a-${o.anim}"` : "";
  return (
    `<svg viewBox="0 0 300 300" role="img" aria-label="${cat.name}" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="${o.bg}"/>` +
    `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><g${anim}>${back}${body}<g${headTransform}>${head(o, live)}</g>${front}</g></g></svg>`
  );
}
