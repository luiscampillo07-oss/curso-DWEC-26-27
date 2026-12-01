import type { Day } from "../types/day";

type SummaryProps = {
  days: Day[];
};

function Summary({ days }: SummaryProps) {
  return (
    <article className="grid grid-cols-3 gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-300 transition hover:shadow-lg">
      <div>
        <p className="text-sm text-slate-500"> Máxima </p>
        <p className="text-xl font-bold text-indigo-700"> {days.reduce((acc, d) => Math.max(acc, d.max), 0)} °C </p>
      </div>
      <div>
        <p className="text-sm text-slate-500"> Mínima </p>
        <p className="text-xl font-bold text-indigo-700"> {days.reduce((acc, d) => Math.min(acc, d.min), days[0].min)} °C </p>
      </div>
      <div>
        <p className="text-sm text-slate-500"> Días de lluvia </p>
        <p className="text-xl font-bold text-indigo-700"> {days.reduce((acc, d) => acc += d.rain ? 1 : 0, 0)} </p>
      </div>
    </article>
  );
}

export default Summary;
