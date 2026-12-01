type CityHeaderProps = {
  city: string;
  week: string;
};

function CityHeader({ city, week }: CityHeaderProps) {
  return (
    <header className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-300 transition hover:shadow-lg">
      <h1 className="text-xl font-bold text-slate-900">
        {city} · semana del {week}
      </h1>
    </header>
  );
}

export default CityHeader;
