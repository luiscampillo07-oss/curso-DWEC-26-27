import { useState } from "react";

export type Item = {
  id: number;
  name: string;
  bought: boolean;
};

const App = () => {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: "Pan de Alfacar", bought: true },
    { id: 2, name: "Habas", bought: false },
    { id: 3, name: "Aceite de oliva", bought: true },
    { id: 4, name: "Piononos", bought: false },
  ]);

  const toggleItem = (id: number) => {
    setItems((i) =>
      i.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item,
      ),
    );
  };

  const deleteItem = (id: number) => {
    setItems((i) => i.filter((item) => item.id !== id));
  };

  const clearBought = () => {
    setItems((i) => i.filter((item) => !item.bought));
  };

  return <div></div>;
};
export default App;
