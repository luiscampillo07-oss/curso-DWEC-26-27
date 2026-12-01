import type { Book } from "../types/book";

type BooksBorrowedProps = {
  book: Book;
};

function BooksBorrowed({ book }: BooksBorrowedProps) {
  const isReturned = book.return;

  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">
      <h2 className="text-lg font-bold text-slate-900">{book.name}</h2>
      <p className="mt-2 text-sm text-slate-500">
        {book.author} · {book.class}
      </p>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm text-slate-500">vuelve el {book.date}</p>
        {isReturned ? (
          <span className="rounded-full bg-green-100 px-4 py-1 text-xs font-semibold text-green-800">
            En plazo
          </span>
        ) : (
          <span className="rounded-full bg-red-100 px-4 py-1 text-xs font-semibold text-red-800">
            Vencido
          </span>
        )}
      </div>
    </article>
  );
}

export default BooksBorrowed;
