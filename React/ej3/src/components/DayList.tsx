import type { Day } from "../types/day";
import DayCard from "./DayCard";

type DayListProps = {
  days: Day[];
};

function DayList({ days }: DayListProps) {
  return (
    <section className="grid grid-cols-2 gap-3 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-300 sm:grid-cols-5">
      {days.map((day) => (
        <DayCard key={day.id} day={day} />
      ))}
    </section>
  );
}

export default DayList;
