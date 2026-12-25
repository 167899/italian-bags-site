// Рисованные сумки-заглушки. Чистые функции: цвет кожи и форма → SVG-строка.
let uid = 0;

function shade(hex, k) { // k > 0 светлее, k < 0 темнее
  const to = k > 0 ? 255 : 0;
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgb(${c.map((v) => Math.round(v + (to - v) * Math.abs(k))).join(',')})`;
}

const defs = (id, c) => `<defs>
  <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${shade(c, .26)}"/><stop offset=".38" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -.42)}"/></linearGradient>
  <linearGradient id="${id}f" x1="0" y1="0" x2=".5" y2="1">
    <stop offset="0" stop-color="${shade(c, .36)}"/><stop offset=".45" stop-color="${shade(c, .06)}"/><stop offset="1" stop-color="${shade(c, -.22)}"/></linearGradient>
  <linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".13" stop-color="#000" stop-opacity="0"/>
    <stop offset=".3" stop-color="#fff" stop-opacity=".16"/><stop offset=".46" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
  <linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c9"/><stop offset=".35" stop-color="#d9ab52"/><stop offset=".6" stop-color="#8d6121"/><stop offset="1" stop-color="#f0d18a"/></linearGradient>
  <radialGradient id="${id}g"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".6" stop-color="#000" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <filter id="${id}n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="4"/>
    <feDiffuseLighting surfaceScale="1.1" lighting-color="#fff"><feDistantLight azimuth="225" elevation="58"/></feDiffuseLighting><feComposite in2="SourceGraphic" operator="in"/></filter>
</defs>`;

// Кожаная деталь: заливка, объём, зернистость
const leather = (id, d, fill = 'b') => `<path d="${d}" fill="url(#${id}${fill})"/><path d="${d}" fill="url(#${id}s)"/>
  <path d="${d}" fill="#fff" filter="url(#${id}n)" style="mix-blend-mode:multiply" opacity=".42"/>`;
const stitch = (c, d) => `<path d="${d}" fill="none" stroke="${shade(c, .55)}" stroke-width="1.5" stroke-dasharray="5 3.5" stroke-linecap="round" opacity=".8"/>`;
const strap = (c, d, w) => `<path d="${d}" fill="none" stroke="${shade(c, -.5)}" stroke-width="${w}" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="${c}" stroke-width="${w - 3}" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="${shade(c, .5)}" stroke-width="${w / 5}" stroke-linecap="round" opacity=".6" transform="translate(-${w / 6} -${w / 6})"/>`;
const ring = (id, x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="url(#${id}m)" stroke-width="4"/>`;
const plate = (id, x, y, w, h, r = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${id}m)" stroke="#6b4715" stroke-width=".8"/>`;

const SHAPES = {
  topHandle: (id, c) => {
    const flap = 'M84 180Q86 168 100 168H300Q314 168 316 180L322 236Q318 252 296 256Q246 264 200 264Q154 264 104 256Q82 252 78 236Z';
    return strap(c, 'M138 174C134 40 266 40 262 174', 17)
      + leather(id, 'M84 182Q86 170 100 170H300Q314 170 316 182L338 338Q339 354 322 354H78Q61 354 62 338Z')
      + stitch(c, 'M72 338Q73 345 82 345H318Q327 345 328 338')
      + `<path d="${flap}" fill="#000" opacity=".28" transform="translate(0 7)"/>` + leather(id, flap, 'f')
      + stitch(c, 'M86 234Q90 246 106 249Q154 257 200 257Q246 257 294 249Q310 246 314 234')
      + ring(id, 138, 180) + ring(id, 262, 180)
      + plate(id, 184, 238, 32, 40, 7) + `<circle cx="200" cy="254" r="6" fill="#5d3d11"/><rect x="198" y="254" width="4" height="13" fill="#5d3d11"/>`;
  },
  tote: (id, c) => strap(shade2(c), 'M142 158C142 22 258 22 258 158', 11)
      + `<path d="M74 146Q200 124 326 146Q200 172 74 146Z" fill="${shade(c, -.66)}"/>`
      + leather(id, 'M74 146Q200 170 326 146L346 338Q347 354 330 354H70Q53 354 54 338Z')
      + strap(c, 'M134 176C128 34 272 34 266 176', 12)
      + leather(id, 'M122 166H146V214L134 224L122 214Z', 'f') + leather(id, 'M254 166H278V214L266 224L254 214Z', 'f')
      + `<circle cx="134" cy="206" r="4.5" fill="url(#${id}m)"/><circle cx="266" cy="206" r="4.5" fill="url(#${id}m)"/>`
      + stitch(c, 'M80 156Q200 179 320 156') + stitch(c, 'M63 338Q63 345 71 345H329Q337 345 337 338')
      + `<path d="M266 224L284 246" stroke="${shade(c, -.4)}" stroke-width="3"/>` + leather(id, 'M276 244L296 242L302 290L282 294Z', 'f'),
  saddle: (id, c) => {
    const flap = 'M92 196Q94 178 112 178H288Q306 178 308 196C312 262 268 306 200 306C132 306 88 262 92 196Z';
    return strap(c, 'M96 204C30 30 370 30 304 204', 10)
      + leather(id, 'M88 200Q90 184 108 184H292Q310 184 312 200C322 300 276 354 200 354C124 354 78 300 88 200Z')
      + stitch(c, 'M98 262C108 316 148 345 200 345C252 345 292 316 302 262')
      + `<path d="${flap}" fill="#000" opacity=".28" transform="translate(0 7)"/>` + leather(id, flap, 'f')
      + stitch(c, 'M100 200C98 258 138 298 200 298C262 298 302 258 300 200')
      + leather(id, 'M186 262H214V322Q200 334 186 322Z', 'f') + plate(id, 180, 286, 40, 24, 5)
      + `<rect x="188" y="293" width="24" height="10" rx="3" fill="${shade(c, -.3)}"/>` + ring(id, 96, 202) + ring(id, 304, 202);
  },
  baguette: (id, c) => {
    const flap = 'M56 206Q58 192 74 192H326Q342 192 344 206L348 264Q346 280 326 280H74Q54 280 52 264Z';
    return strap(c, 'M76 204C96 60 304 60 324 204', 20)
      + leather(id, 'M56 208Q58 196 74 196H326Q342 196 344 208L352 336Q352 354 334 354H66Q48 354 48 336Z')
      + stitch(c, 'M57 336Q57 345 66 345H334Q343 345 343 336')
      + `<path d="${flap}" fill="#000" opacity=".28" transform="translate(0 7)"/>` + leather(id, flap, 'f')
      + stitch(c, 'M60 262Q62 272 76 272H324Q338 272 340 262')
      + leather(id, 'M176 232H224V304Q200 318 176 304Z', 'f')
      + `<rect x="168" y="258" width="64" height="34" rx="9" fill="none" stroke="url(#${id}m)" stroke-width="7"/><path d="M200 262V288" stroke="url(#${id}m)" stroke-width="5" stroke-linecap="round"/>`
      + ring(id, 76, 206, 10) + ring(id, 324, 206, 10);
  },
  bucket: (id, c) => strap(c, 'M112 168C70 10 330 10 288 168', 10)
      + `<path d="M104 160Q200 130 296 160Q200 188 104 160Z" fill="${shade(c, -.66)}"/>`
      + leather(id, 'M104 160Q128 178 148 168Q174 188 200 172Q226 188 252 168Q272 178 296 160L314 334Q314 356 200 356Q86 356 86 334Z')
      + leather(id, 'M89 304Q200 328 311 304L314 334Q314 356 200 356Q86 356 86 334Z', 'f') + stitch(c, 'M90 312Q200 336 310 312')
      + `<g fill="none" stroke="${shade(c, -.45)}" stroke-width="2" opacity=".45"><path d="M148 172Q142 214 150 256M200 176V264M252 172Q258 214 250 256"/></g>`
      + strap(c, 'M101 200Q200 226 299 200', 7) + [128, 166, 234, 272].map((x) => ring(id, x, 207 + (1 - Math.abs(x - 200) / 100) * 6, 6)).join('')
      + strap(c, 'M198 214Q174 252 184 284', 6) + strap(c, 'M202 214Q230 250 220 290', 6) + plate(id, 179, 280, 11, 20) + plate(id, 214, 286, 11, 20) + ring(id, 111, 172) + ring(id, 289, 172),
  hobo: (id, c) => strap(c, 'M70 214C92 24 308 24 330 214', 24)
      + leather(id, 'M58 196C104 238 296 238 342 196C366 214 366 292 332 332Q312 354 270 354H130Q88 354 68 332C34 292 34 214 58 196Z')
      + `<path d="M58 196C104 238 296 238 342 196C300 222 100 222 58 196Z" fill="${shade(c, -.55)}"/>`
      + stitch(c, 'M58 208C106 249 294 249 342 208')
      + `<g fill="none" stroke="${shade(c, -.5)}" stroke-width="3" opacity=".32" stroke-linecap="round"><path d="M76 238Q92 288 134 318M96 240Q112 274 146 292M324 238Q308 288 266 318M304 240Q290 272 258 290"/></g>`
      + ring(id, 68, 206, 13) + ring(id, 332, 206, 13) + `<path d="M200 236V262" stroke="url(#${id}m)" stroke-width="3"/>` + plate(id, 191, 260, 18, 34, 9),
};
const shade2 = (c) => `#${[1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * .62).toString(16).padStart(2, '0')).join('')}`;

export function bagSvg({ shape, leather: c }) {
  const id = `bag${++uid}`;
  return `<svg class="bag" viewBox="20 10 360 370" aria-hidden="true">${defs(id, c)}<ellipse cx="200" cy="354" rx="172" ry="17" fill="url(#${id}g)"/>${SHAPES[shape](id, c)}</svg>`;
}

// Фото, если оно есть в каталоге, иначе рисунок
export const productImage = (p) => p.photo
  ? `<img class="bag bag--photo" src="../photos/${p.photo}" alt="Сумка ${p.name}, ${p.color}">`
  : `<span class="bag-wrap" role="img" aria-label="Сумка ${p.name}, ${p.color}">${bagSvg(p)}</span>`;
