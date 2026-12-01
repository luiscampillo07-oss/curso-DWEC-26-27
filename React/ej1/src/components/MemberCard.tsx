import Avatar from "./Avatar";

type MemberCardPops = {
  name: string;
  level: number;
  court: number;
  matches: number;
  since: number;
  paid: boolean;
};

function MemberCard({ name, level, court, matches, since, paid }: MemberCardPops) {
  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-300 transition hover:shadow-lg">
      <div className="flex items-center gap-4">
        <Avatar name={name} />
        <div>
          <h2 className="text-lg font-semibold text-slate-900"> {name} </h2>
          <p className="text-sm text-slate-500"> Nivel {level} · Pista {court} </p>
          {
            paid ? (
              <span className="mt-2 inline-block rounded-full bg-emerald-200 px-3 py-1 text-xs font-medium text-emerald-800"> Al día </span>
            ) : (
              <span className="mt-2 inline-block rounded-full bg-rose-200 px-3 py-1 text-xs font-medium text-rose-800"> Cuota pendiente </span>
            )
          }
        </div>
      </div>

      <div className="mt-4 flex gap-10">
        <div>
          <p className="text-sm text-slate-500"> Partidos jugados </p>
          <p className="text-2xl font-bold text-indigo-700"> {matches} </p>
        </div>
        <div>
          <p className="text-sm text-slate-500"> Socia desde </p>
          <p className="text-2xl font-bold text-indigo-700"> {since} </p>
        </div>
      </div>
    </article>
  );
}

export default MemberCard;
