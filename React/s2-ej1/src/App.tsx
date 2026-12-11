import { useState } from "react";
import TeamScore from "./components/TeamScore";

const App = () => {
  const [home, setHome] = useState(0);
  const [awey, setAway] = useState(0);

  const aviso =
    home > awey ? "Gana Granada" : awey > home ? "Gana Malaga" : "Empate";

  return (
    <>
      <p>{aviso}</p>
      <TeamScore
        name="Granada"
        points={home}
        onScore={(points) => setHome((h) => h + points)}
      />

      <TeamScore
        name="Malaga"
        points={awey}
        onScore={(points) => setAway((a) => a + points)}
      />
    </>
  );
};

export default App;
