export type Task = {
  readonly id: number;
  name: string;
  completed: boolean;
};

type TaskItemProps = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};
function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <div className="flex items-center justify-between gap-3 p-2 border rounded">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="cursor-pointer"
        />
        <span className={task.completed ? "line-through text-gray-400" : ""}>
          {task.name}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onDelete(task.id)}
        className="px-2 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600 cursor-pointer"
      >
        Borrar
      </button>
    </div>
  );
}

export default TaskItem;
