type BookshopHeaderProps = {
  name: string;
  expiredBooks: number;
};

function BookshopHeader({ name, expiredBooks }: BookshopHeaderProps) {
  return (
    <header className="flex items-center justify-between rounded-xl bg-teal-700 px-5 py-4 text-white">
      <div>
        <h1 className="text-xl font-bold">{name}</h1>
        <p className="text-sm text-teal-100">Préstamos de esta semana</p>
      </div>
      <p className="rounded-full bg-white px-8 py-2 text-sm font-semibold text-red-700">
        {expiredBooks} vencidos
      </p>
    </header>
  );
}

export default BookshopHeader;
