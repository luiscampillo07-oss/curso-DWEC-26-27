//Paso 1: Tipos
//Como va a ser mi libro

export interface Book {
  readonly id: number;
  title: string;
  author: string;
  year: number;
  cover: string;
  favorite: boolean;
}

export interface AppState {
  books: readonly Book[];
  search: string; // Lo que el usuario escribe en el buscador
}
