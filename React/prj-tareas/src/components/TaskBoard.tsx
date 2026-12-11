import { useState } from "react";
import type { Task } from "./TaskItem";
import TaskItem from "./TaskItem";

type TaskBoardProps = {
  tasks: Task[];
};

function TaskBoard({ tasks }: TaskBoardProps) {
  const [taskList, setTaskList] = useState<Task[]>(tasks);

  const toggleItem = (id: number) => {
    setTaskList((t) =>
      t.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteItem = (id: number) => {
    setTaskList((t) => t.filter((task) => task.id !== id));
  };

  const pendingCount = taskList.filter((task) => !task.completed).length;

  return (
    <div>
      <p>
        {pendingCount} de {taskList.length} pendientes
      </p>
      <div>
        {taskList.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleItem}
            onDelete={deleteItem}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskBoard;
