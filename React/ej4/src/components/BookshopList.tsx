import type { Book } from "../types/book";
import BooksBorrowed from "./BooksBorrowed";

type BookshopListProps = {
  books: Book[];
};

function BookshopList({ books }: BookshopListProps) {
  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {books.map((book) => (
        <BooksBorrowed key={book.id} book={book} />
      ))}
    </section>
  );
}

export default BookshopList;
