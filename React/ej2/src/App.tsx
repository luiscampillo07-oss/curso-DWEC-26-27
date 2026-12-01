import { useState } from 'react';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';
import type { Concert } from './types/concert';
import type { Ticket } from './types/ticket';
import EventHeader from './components/EventHeader';
import TicketInfo from './components/TicketInfo';


function App() {

  const concert: Concert = {
    title: "Noche de jazz en el Albaicín",
    date: "Sábado 12/12 · 21:30",
    place: "Peña lLa Platería",
  };

  const tickets: Ticket[] = [
    { id: 1, name: "General", price: 15.00, left: 40 },
    { id: 2, name: "Estudiante", price: 9.50, left: 12 },
    { id: 3, name: "Primera fila", price: 25, left: 0 },
  ];

  return (
    <div>
      <EventHeader title={concert.title} date={concert.date} place={concert.place} />
      <TicketInfo ticket={tickets} />
    </div>
  );
}

export default App;
