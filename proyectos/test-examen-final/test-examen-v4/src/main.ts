// test-examen-v4 · Mi biblioteca
// Empieza por src/types/book.ts (paso 1) y sigue la hoja del enunciado.
import { createBooks, createFormBook, createList, createResume, createSearchInput, createTitle, getElement } from "./components/dom";
import { DEFAULT_COVER, initialBooks } from "./services/books";
import "./style.css";
import type { AppState } from "./types/book";
import { loadBooks, saveBooks } from "./services/storage";

//Declaracion de funciones
const app = getElement("#app", HTMLDivElement);
let state: AppState = { books: loadBooks() ?? initialBooks, search: "" };

const title = createTitle("Mi biblioteca", "h1");
const form = createFormBook();
const list = createList();
const resume = createResume();
const inputSearch = createSearchInput();

const formError = document.createElement("p");
formError.setAttribute("role", "alert");
formError.tabIndex = -1;
form.append(formError);

const storageMessage = document.createElement("p");
storageMessage.setAttribute("role", "status");


//Declaracion de funciones
function deleteBook(id: number): void {
  state = { ...state, books: state.books.filter(b => b.id !== id) };
  persestenceBooks();
  render();
}

function onToggleFavorite(id: number) {
  state = { ...state, books: state.books.map(b => b.id === id ? { ...b, favorite: !b.favorite } : b) };
  persestenceBooks();
  render();
}

function render(): void {
  const text = state.search.trim().toLowerCase();
  const visible = state.books.filter(b => b.title.toLowerCase().trim().includes(text) || b.author.toLowerCase().includes(text));
  resume.textContent = `Mostrando ${visible.length} de ${state.books.length} · Favoritos ${state.books.reduce((acc, b) => acc += b.favorite ? 1 : 0, 0)}`;
  list.replaceChildren(...visible.map(b => createBooks(b, onToggleFavorite, deleteBook)));
}

function persestenceBooks(): void {
  storageMessage.textContent = saveBooks([...state.books]) ? "" : "no se ha podido guardar en el localStorage";
}

//Events
inputSearch.addEventListener("input", () => {
  state = { ...state, search: inputSearch.value.trim().toLowerCase() };
  persestenceBooks();
  render();
});

form.addEventListener("submit", (event) => {
  event.preventDefault(); //Es para evitar los avisos que genera HTML5 nosotros crearemos nuestros propio avisos

  const data = new FormData(form);
  const title = String(data.get("title") ?? "").trim();
  const author = String(data.get("author") ?? "").trim();
  const year = Number(data.get("year"));
  const cover = DEFAULT_COVER;
  const newId = Math.max(...state.books.map(b => b.id)) + 1;

  if (title === "" || author === "" || !Number.isInteger(year) || year <= 0) {
    formError.textContent = "Debes insertar contenido en todos los campos";
    formError.focus();
    return;
  }

  formError.textContent = "";

  const newBook = {
    id: newId,
    title,
    author,
    year,
    cover: cover,
    favorite: false
  };
  state = { ...state, books: [...state.books, newBook] };
  persestenceBooks();
  form.reset();
  render();
});


//Inicio de aplicacion
app.append(title, inputSearch, form, storageMessage, resume, list);
persestenceBooks();
render();
