import Header from "./components/Header";
import TaskBoard from "./components/TaskBoard";
import type { Task } from "./components/TaskItem";

const App = () => {
  const initialTasks: Task[] = [
    { id: 1, name: "Instalar Tailwind", completed: true },
    { id: 2, name: "Repasar map y filter", completed: false },
    { id: 3, name: "Hacer los deberes", completed: false },
  ];

  return (
    <div className="text-center">
      <Header text="Mis Tareas" />
      <TaskBoard tasks={initialTasks} />
    </div>
  );
};

export default App;
