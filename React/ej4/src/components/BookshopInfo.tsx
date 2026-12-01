import type { Book } from "../types/book";

type BookshopInfoProps = {
  books: Book[];
  total: number;
};

function Bookshopinfo({ books, total }: BookshopInfoProps) {
  const borrowed = books.length;
  const available = total - borrowed;

  return (
    <section className="grid grid-cols-3 gap-3">
      <article className="rounded-xl bg-slate-100 p-4 text-center">
        <p className="text-sm text-slate-500">Libros</p>
        <p className="text-3xl font-bold text-teal-700">{total}</p>
      </article>
      <article className="rounded-xl bg-slate-100 p-4 text-center">
        <p className="text-sm text-slate-500">Prestados</p>
        <p className="text-3xl font-bold text-teal-700">{borrowed}</p>
      </article>
      <article className="rounded-xl bg-slate-100 p-4 text-center">
        <p className="text-sm text-slate-500">Disponibles</p>
        <p className="text-3xl font-bold text-teal-700">{available}</p>
      </article>
    </section>
  );
}

export default Bookshopinfo;
