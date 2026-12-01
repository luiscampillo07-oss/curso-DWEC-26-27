import type { Day } from "../types/day";

type DayCardProps = {
  day: Day;
};

function DayCard({ day }: DayCardProps) {
  const isRainy = day.rain;

  return (
    <article className="rounded-xl bg-slate-100 px-3 py-5 text-center transition hover:shadow-md">
      <h2 className="text-base font-semibold text-slate-900"> {day.name} </h2>
      <p className="mt-3 text-sm text-slate-600"> {day.max}° / {day.min}° </p>
      {isRainy ? (
        <p className="mt-3 text-sm font-semibold text-blue-600"> Lluvia </p>
      ) : (
        <p className="mt-3 text-sm font-semibold text-orange-700"> Sol </p>
      )}
    </article>
  );
}

export default DayCard;
