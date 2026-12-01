// @author Jose Luis Campillo Conde
// @fecha 20/20/2026
// @modelo A
// Bloque C · Componentes: funciones que reciben datos y DEVUELVEN un elemento.
// No leen el estado ni añaden nada a la página (eso lo hace main.ts).
// Los nombres, parámetros y tipos de retorno son obligatorios: escribe el cuerpo.
// El HTML exacto que debe generar cada una está al principio de style.css.

import type { Trail } from "../types/trail";

// Busca un elemento con querySelector y comprueba que es del tipo pedido.
// Si no existe o no es de ese tipo, lanza un Error con un mensaje claro.
export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`No existe un elemento ${selector} en la instancia ${type}`);
  }
  return element;
}

// <h1> con el texto recibido.
export function createTitle(text: string): HTMLHeadingElement {
  try {
    const h1 = document.createElement("h1");
    h1.textContent = text;
    return h1;
  } catch {
    throw new Error("No se ha pocido crear un titulo");
  }
}

// <input type="search"> con placeholder "Buscar por nombre o provincia".
export function createSearchInput(): HTMLInputElement {
  try {
    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.placeholder = "Introduzca un nombre o provincia...";
    return searchInput;
  } catch {
    throw new Error("No se ha podido crear el searchInput");
  }
}

// <form> con cinco <label>Texto <control></label> (name: name, province, km,
// elevation y difficulty) y un <button type="submit">Añadir ruta</button>.
// El <select> de dificultad lleva una opción "Elige..." con valor "" y una por
// cada valor de DIFFICULTIES (impórtalo de ../services/trails).
// El <p> del error NO va aquí: lo añade main.ts.
export function createTrailForm(): HTMLFormElement {
  try {
    const form = document.createElement("form");

    const name = document.createElement("label");
    const nameInput = document.createElement("input");

    const province = document.createElement("label");
    const provinceInput = document.createElement("input");

    const km = document.createElement("label");
    const kmInput = document.createElement("input");

    const elevation = document.createElement("label");
    const elevationInput = document.createElement("input");

    const difficulty = document.createElement("label");
    const difficultyInput = document.createElement("input");

    const btnSubmit = document.createElement("button");


    name.textContent = "Nombre: ";
    nameInput.type = "text";

    province.textContent = "Provincia: ";
    provinceInput.type = "text";

    km.textContent = "Kilometros: ";
    kmInput.type = "number";

    elevation.textContent = "Elevacion: ";
    elevationInput.type = "number";

    difficulty.textContent = "Dificultad: ";
    difficultyInput.type = "select";
    difficultyInput.placeholder = "Elige...";

    btnSubmit.type = "submit";
    btnSubmit.textContent = "Añadir ruta";

    form.append(name, nameInput, province, provinceInput, km, kmInput, elevation, elevationInput, difficulty, difficultyInput, btnSubmit);
    return form;
  } catch (error) {
    throw new Error("No se ha podido crear el formulario");
  }
}

// <ul class="trails"> vacía: render() la rellenará.
export function createList(): HTMLUListElement {
  try {
    const ul = document.createElement("ul");
    ul.className = "trails";
    return ul;
  } catch (error) {
    throw new Error("No se ha podido crear la lista");
  }
}

// Un dato del panel: <p><span>etiqueta</span><strong>valor</strong></p>
export function createStat(label: string, value: string): HTMLParagraphElement {
  throw new Error("Por hacer: createStat");
}

// La tarjeta de una ruta: <li data-id data-difficulty> con img, strong, span,
// small y dos botones (toggle y delete). Mira la tabla del enunciado.
export function createTrailCard(trail: Trail): HTMLLIElement {
  try {
    const li = document.createElement("li");
    const img = document.createElement("img");
    const name = document.createElement("strong");
    const dates = document.createElement("span");
    const difficulty = document.createElement("small");
    const btnToggle = document.createElement("button");
    const btnDelete = document.createElement("button");

    img.src = trail.image;
    img.alt = trail.name;

    name.textContent = trail.name;
    dates.textContent = `${trail.province} · ${trail.km} · ${trail.elevation}`;
    difficulty.textContent = trail.difficulty;

    btnToggle.type = "button";
    btnDelete.type = "button";
    btnToggle.textContent = trail.done ? "Hecha" : "Pendiente";
    btnDelete.textContent = "Borrar";

    li.append(img, name, dates, difficulty, btnToggle, btnDelete);
    return li;
  } catch (error) {
    throw new Error("Por hacer: createTrailCard");
  }
}

export function createResume(): HTMLParagraphElement {
  const resume = document.createElement("p");
  return resume;
}
