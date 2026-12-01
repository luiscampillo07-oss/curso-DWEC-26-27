import { useState } from 'react';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';
import DayList from './components/DayList';
import type { Day } from './types/day';
import CityHeader from './components/CityHeader';
import Summary from './components/Summary';

function App() {

  const days: Day[] = [
    { id: 1, name: 'Lun', max: 15, min: 4, rain: false },
    { id: 2, name: 'Mar', max: 12, min: 3, rain: true },
    { id: 3, name: 'Mié', max: 17, min: 6, rain: false },
    { id: 4, name: 'Jue', max: 10, min: 2, rain: true },
    { id: 5, name: 'Vie', max: 14, min: 5, rain: false },
  ];


  return (
    <main className="min-h-screen space-y-4 bg-slate-100 p-6">
      <CityHeader city="Granada" week="30/11" />
      <Summary days={days} />
      <DayList days={days} />
    </main>
  );
}

export default App;
