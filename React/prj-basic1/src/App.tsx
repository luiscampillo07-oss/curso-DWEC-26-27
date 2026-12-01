import { useState } from 'react';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';
import Header from './components/Header';
import { movies } from './data/movies';
import MovieList from './components/MovieList';

//tsx --> la x es porque en react usamos JSX !== JavaScript
/*
  1.- Solo puede haber un padre.
  2.- class se escribe como className.
  3.- Las {} meten una expresion de TypeScripts dentro del JSX.
  4.- Todas las etiquetas se cierran <img /> <br/> <input /> <p />.
  5.- Los componentes siempre van en mayusculas <Header /> no se puede poner <header />.
  6.- Todos los atributos de los componentes van en className : onClick, HTMLForm.
*/

function App() {
  return (
    <div className='min-h-screen bg-slate-50'>
      <Header title='Cartelera de peliculas DAW' subtitle='Pelis de la semana' />
      <main className='min-h-screen bg-slate-50'>
        <MovieList movies={movies} />
      </main>
    </div>
  );
}

export default App;
