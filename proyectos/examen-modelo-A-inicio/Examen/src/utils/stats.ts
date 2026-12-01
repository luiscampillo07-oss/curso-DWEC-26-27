// @author Jose Luis Campillo Conde
// @fecha 20/20/2026
// @modelo A
// Bloque B · Funciones de cálculo. NO cambies los nombres ni los parámetros:
// se corrigen ejecutándolas con datos de prueba.
// Son puras: no tocan el DOM, no leen el estado y no modifican la lista.
// Cada función devuelve ahora un valor provisional para que la app arranque.

import type { Trail } from "../types/trail";

// B1 · Suma de los km de todas las rutas. Lista vacía: 0.
export function totalKm(trails: readonly Trail[]): number {
  return trails.length > 0 ? trails.reduce((acc, t) => acc += t.km, 0) : 0;
}
/**
 *  Una funcion que que calcula el desnivel medio de todas las rutas.
 * @param trails: readonly Trail[] Se le pasa  un array de las rutas de solo lectura.
 * @returns Devolvera o la media redondeada al entero mas cercano o 0 en caso de que trails este vacia.
 */
// B2 · Desnivel medio redondeado al entero más cercano. Lista vacía: 0.
// Documentación JSDoc obligatoria (bloque A).
export function averageElevation(trails: readonly Trail[]): number {
  if (trails.length > 0) {
    const maxElevation = trails.reduce((acc, t) => acc += t.elevation, 0);
    const media = maxElevation / trails.length;
    return Number(media.toFixed(0));
  } else {
    return 0;
  }
}
/**
 *  Funcion para ver cuales son rutas mas dificiles.
 * @param trails: readonly Trail[] Se le pasa un array de rutas de solo lectura.
 * @returns Puede devolver o una ruta o undefined en caso de que este vacia.
 */
// B3 · La ruta con más desnivel. Empate: la primera. Lista vacía: undefined.
// Documentación JSDoc obligatoria (bloque A).
export function hardestTrail(trails: readonly Trail[]): Trail | undefined {
  if (trails.length === 0) {
    const difficultTrails = trails.filter(t => t.difficulty === "difícil");
    for (const t of difficultTrails) {
      return t;
    }
  } else {
    return undefined;
  }
}
// B4 · Rutas cuyo nombre o provincia contienen el texto, sin distinguir
// mayúsculas e ignorando los espacios del principio y del final. Texto vacío: todas.
export function searchTrails(trails: readonly Trail[], text: string): Trail[] {
  if (trails.map(t => t.name === "") || trails.map(t => t.province === "") || text === "") {
    return [...trails];
  } else {
    const copi = [...trails];
    const textFinal = text.trim().toLowerCase();
    copi.map(t => t.name.trim().toLowerCase().includes(textFinal));
    copi.map(t => t.province.trim().toLowerCase().includes(textFinal));
    return copi;
  }
}

// B5 · Provincias sin repetir (usa un Set), ordenadas alfabéticamente.
export function uniqueProvinces(trails: readonly Trail[]): string[] {
  const copi = [...trails];
  const orderTrails = copi.toSorted((a, b) => a.province.localeCompare(b.province, 'es'));
  const set = new Set<string>();
  for (const t of orderTrails) {
    set.add(t.province);
  }
  return [];
}
