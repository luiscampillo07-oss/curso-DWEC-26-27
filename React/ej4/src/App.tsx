import { useState } from 'react';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';
import BookshopList from './components/BookshopList';
import Bookshopinfo from './components/BookshopInfo';
import BookshopHeader from './components/BookshopHeader';
import type { Book } from './types/book';

const TOTAL_BOOKS = 120;

const books: Book[] = [
  { id: 1, name: "Marina", author: "Ana R.", class: "2.º DAW", date: "2/12", return: true },
  { id: 2, name: "El Hobbit", author: "Pablo M.", class: "1.º SMR", date: "28/11", return: false },
  { id: 3, name: "Nada", author: "Irene S.", class: "2.º DAW", date: "4/12", return: true },
  { id: 4, name: "Momo", author: "Luis T.", class: "1.º DAW", date: "25/11", return: false },
];

function App() {
  const expiredBooks = books.filter((book) => !book.return).length;

  return (
    <main className="min-h-screen space-y-4 bg-slate-50 p-6">
      <BookshopHeader name="Biblioteca del IES" expiredBooks={expiredBooks} />
      <Bookshopinfo books={books} total={TOTAL_BOOKS} />
      <BookshopList books={books} />
    </main>
  );
}

export default App;
