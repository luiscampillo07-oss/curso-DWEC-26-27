type EventHeaderProps = {
  title: string;
  date: string;
  place: string;
};

function EventHeader({ title, date, place }: EventHeaderProps) {
  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-300 transition hover:shadow-lg">
      <div className="flex items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900"> {title} </h2>
          <p className="text-sm text-slate-500"> {date} · {place} </p>
        </div>
      </div>
    </article>
  );
}

export default EventHeader;
