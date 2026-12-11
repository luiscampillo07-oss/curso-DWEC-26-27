import Contador from "./components/Contador";

const App = () => {
  return (
    <>
      <Contador room={"A15"} capacity={29} />
      <Contador room={"A16"} capacity={34} />
    </>
  );
};

export default App;
