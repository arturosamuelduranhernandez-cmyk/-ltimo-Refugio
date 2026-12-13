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
  puerta: 'art/puerta-{n}.jpg',
  correccional: 'art/correccional-{n}.jpg',
  administrador: 'art/administrador-1.jpg',
};

function slug(nombre) {
  return nombre
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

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

export function perfilSrc(survivor) {
  if (!survivor) return null;
  return `art/perfil-${slug(survivor.name)}.jpg`;
}
