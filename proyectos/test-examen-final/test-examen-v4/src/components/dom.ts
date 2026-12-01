import type { Book } from "../types/book";

export function getElement<T extends Element>(services: string, type: new () => T): T {
  const element = document.querySelector(services);
  if (!(element instanceof type)) {
    throw new Error(`No existe ningunelemento ${services} en la instancia ${type}`);
  }
  return element;
}

export function createTitle(text: string, type: "h1" | "h2" | "h3" | "h4"): HTMLHeadingElement {
  const texto = document.createElement(type);
  texto.textContent = text;
  return texto;
}

export function createSearchInput(): HTMLInputElement {
  const search = document.createElement("input");
  search.type = "text";
  search.placeholder = "Buscar por titulo o autor....";
  return search;
}

export function createFormBook(): HTMLFormElement {
  const form = document.createElement("form");
  const inputTitle = document.createElement("input");
  const inputAuthor = document.createElement("input");
  const inputYear = document.createElement("input");
  const btnUpload = document.createElement("button");

  form.noValidate = true;

  inputTitle.type = "text";
  inputAuthor.type = "text";
  inputYear.type = "number";
  btnUpload.type = "submit";

  inputTitle.placeholder = "Titulo";
  inputAuthor.placeholder = "Autor";
  inputYear.placeholder = "Año";
  btnUpload.textContent = "Añadir";

  inputTitle.name = "title";
  inputAuthor.name = "author";
  inputYear.name = "year";

  inputTitle.required = true;
  inputAuthor.required = true;
  inputYear.required = true;

  form.append(inputTitle, inputAuthor, inputYear, btnUpload);
  return form;
}

export function createList(): HTMLUListElement {
  const ul = document.createElement("ul");
  ul.className = "catalog";
  return ul;
}

export function createBooks(book: Book, onToggleFavorite: (id: number) => void, onDelete: (id: number) => void): HTMLLIElement {
  const list = document.createElement("li");
  const cover = document.createElement("img");
  const title = document.createElement("strong");
  const author_year = document.createElement("span");
  const btnFav = document.createElement("button");
  const btnDelete = document.createElement("button");


  btnFav.type = "button";
  btnDelete.type = "button";

  cover.src = book.cover;
  cover.alt = `Imposible encontrar esta imagen`;

  title.textContent = book.title;
  author_year.textContent = `${book.author} · ${book.year}`;
  btnFav.textContent = book.favorite ? btnFav.textContent = "★ Favorite" : btnFav.textContent = "☆ Favorite";
  btnDelete.textContent = "Borrar";

  btnFav.addEventListener("click", () => onToggleFavorite(book.id));
  btnDelete.addEventListener("click", () => onDelete(book.id));

  list.append(cover, title, author_year, btnFav, btnDelete);
  return list;
}

export function createResume(): HTMLLabelElement {
  return document.createElement("label");
};
