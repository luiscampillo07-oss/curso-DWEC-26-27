// @author Jose Luis Campillo Conde
// @fecha 20/20/2026
// @modelo A
// Estado, render() y eventos. Regla: un evento cambia el estado,
// guarda si cambia la lista y llama a render(). Nunca toca la pantalla.

import { createList, createResume, createSearchInput, createTitle, createTrailCard, createTrailForm, getElement } from "./components/dom";
import { loadTrails, saveTrails } from "./services/storage";
import { DEFAULT_IMAGE, initialTrails } from "./services/trails";
import "./style.css";
import type { AppState } from "./types/trail";

// ---------------------------------------------------------------------
// Bloque C · Montaje: crea los elementos fijos y añádelos a #app UNA vez,
// en este orden: título, buscador, formulario (con su <p> de error al
// final), <p class="counter">, <section class="stats"> y la lista.
// ---------------------------------------------------------------------

const app = getElement("#app", HTMLDivElement);
const title = createTitle("Rutas de senderismo");
const search = createSearchInput();
const form = createTrailForm();
let resume = createResume();

const ul = createList();

app.append(title, search, form, resume, ul);
// ---------------------------------------------------------------------
// Bloque C · Estado: let state: AppState = { ... }
// ---------------------------------------------------------------------

let state: AppState = { trials: loadTrails() ?? initialTrails.slice(), search: "" };

// ---------------------------------------------------------------------
// Bloque C · render(): lista, contador y panel.
// ---------------------------------------------------------------------

function render(): void {
  const text = state.search.trim().toLowerCase();
  const visible = state.trials.filter(t => t.name.trim().toLowerCase().includes(text) || t.province.trim().toLowerCase().includes(text));
  resume.textContent = `Mostrando ${visible.length} de ${state.trials.length} rutas · Hechas: ${state.trials.reduce((acc, t) => acc += t.done ? 1 : 0, 0)}`;
  ul.replaceChildren(...visible.map(t => createTrailCard(t)));
}

// ---------------------------------------------------------------------
// Bloque D · Eventos de la lista (delegación) y buscador.
// ---------------------------------------------------------------------

search.addEventListener("input", () => {
  state.search = search.value.trim().toLowerCase();
  saveTrails(state.trials);
  render();
});

function btnOnToggleFavorite(id: number): void {
  //state = { ...state.trials.filter(t => t.id !== id) };
  saveTrails(state.trials);
  render();
}

function btnOnDelete(id: number): void {
  //state = { ...state.trials.map(t => t.id ? [...state, done= !t.done], t)}
  saveTrails(state.trials);
  render();
}

// ---------------------------------------------------------------------
// Bloque E · Formulario de alta.
// ---------------------------------------------------------------------

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("nameInpit") ?? "").trim();
  const province = String(data.get("provinceInput") ?? "").trim();
  const km = data.get("kmInput");
  const elevation = data.get("elevation");
  const difficulty = data.get("difficultyInput");

  const newId = Math.max(...state.trials.map(t => t.id)) + 1;

  const newTrail = {
    id: newId,
    name,
    province,
    km,
    elevation,
    image: DEFAULT_IMAGE,
    difficulty,
    done: false,
  };
  //state = { ...state, trials: [state.trials, newTrail] };
  saveTrails(state.trials);
  form.reset();
  render();
});

// Al final: render();
render();
