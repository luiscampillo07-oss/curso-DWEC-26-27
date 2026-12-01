// @author Jose Luis Campillo Conde
// @fecha 20/20/2026
// @modelo A
// Bloque A · Código heredado con 5 errores de tipo.
// Corrige cada error SIN usar any, as ni // @ts-ignore, y deja encima de cada
// corrección un comentario de una línea que explique el motivo.

export interface Hiker {
  name: string;
  age: number;
  email?: string;
}

//Faltaba el segundo parametro de la interfaz, pues el unico opcional es el email.
export const guide: Hiker = { name: "Lucía", age: 18 };

//Hay que quitarle las comillas, ya que es un tipo number.
export const groupSize: number = 12;

/*export function emailDomain(hiker: Hiker): string {
  return hiker.email.split("@")[1];
}*/

//Fallaba porque le faltaba un parametro, en este caso el ultimo que es el que sirve para indicar de que tipo es.
export function totalAge(hikers: Hiker[]): number {
  return hikers.reduce((sum, hiker) => sum + hiker.age, 0);
}

//Fallaba por no poner el tipo a hiker y a la funcion.
export function hikerLabel(hiker: Hiker): string {
  return `${hiker.name} (${hiker.age} años)`;
}
