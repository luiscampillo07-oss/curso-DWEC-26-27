import MemberCard from "./components/MemberCard";
import type { Member } from "./types/members";

const lucia: Member = {
  name: "Lucía Gómez",
  level: 3,
  court: 4,
  matches: 42,
  since: 2021,
  paid: true,
};

const marta: Member = {
  name: "Marta Ruiz",
  level: 2,
  court: 1,
  matches: 17,
  since: 2023,
  paid: false,
};

function App() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-4 p-6">
      <MemberCard
        name={lucia.name}
        level={lucia.level}
        court={lucia.court}
        matches={lucia.matches}
        since={lucia.since}
        paid={lucia.paid}
      />
      <MemberCard
        name={marta.name}
        level={marta.level}
        court={marta.court}
        matches={marta.matches}
        since={marta.since}
        paid={marta.paid}
      />
    </main>
  );
}

export default App;
