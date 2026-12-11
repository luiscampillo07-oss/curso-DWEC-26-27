type TeamScoreProps = {
  name: string;
  points: number;
  onScore: (points: number) => void;
};

function TeamScore({ name, points, onScore }: TeamScoreProps) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-300">
      <h2 className="text-xl font-bold text-slate-900">{name}</h2>
      <p className="mt-3 text-4xl font-bold text-indigo-600">{points}</p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => onScore(1)}
          className="rounded-lg bg-indigo-500 text-white px-4 py-2"
        >
          +1
        </button>

        <button
          type="button"
          onClick={() => onScore(2)}
          className="rounded-lg bg-indigo-500 text-white px-4 py-2"
        >
          +2
        </button>

        <button
          type="button"
          onClick={() => onScore(3)}
          className="rounded-lg bg-indigo-500 text-white px-4 py-2"
        >
          +3
        </button>
      </div>
    </section>
  );
}

export default TeamScore;
