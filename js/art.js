const ART = {
  generador: 'art/generador-{n}.jpg',
  potabilizadora: 'art/potabilizadora-{n}.jpg',
  invernadero: 'art/invernadero-{n}.jpg',
  viviendas: 'art/viviendas-{n}.jpg',
  colmenar: 'art/colmenar-{n}.jpg',
  granja: 'art/granja-{n}.jpg',
  recreacion: 'art/recreacion-{n}.jpg',
  armas: 'art/armas-1.jpg',
  radio: 'art/radio-1.jpg',
};

const cache = new Map();

function artImage(src) {
  let img = cache.get(src);
  if (!img) {
    img = new Image();
    img.src = src;
    cache.set(src, img);
  }
  return img;
}

export function artSrc(roomId, level) {
  const pattern = ART[roomId];
  if (!pattern) return null;
  if (pattern.includes('{n}')) {
    return pattern.replace('{n}', String(Math.min(3, Math.max(1, level || 1))));
  }
  return pattern;
}

export function artFor(roomId, level) {
  const src = artSrc(roomId, level);
  if (!src) return null;
  const img = artImage(src);
  return img.complete && img.naturalWidth > 0 ? img : null;
}
