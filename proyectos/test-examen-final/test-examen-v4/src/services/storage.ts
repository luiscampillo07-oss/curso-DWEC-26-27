import type { Book } from "../types/book";

const VITE_STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY ?? "biblioteca-books";

export function saveBooks(books: Book[]): boolean {
  try {
    localStorage.setItem(VITE_STORAGE_KEY, JSON.stringify(books));
    return true;
  } catch (error) {
    console.log("Error en el guardado de la data", error);
    return false;
  }
}

export function loadBooks(): Book[] | null {
  const text = localStorage.getItem(VITE_STORAGE_KEY,);
  if (text === null) return null; // primera vez: no hay nada guardado

  try {
    const data = JSON.parse(text);
    return Array.isArray(data) ? data : null;
  } catch {
    return null; // el texto no es JSON válido
  }
}
