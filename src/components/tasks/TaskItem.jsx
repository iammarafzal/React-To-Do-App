import { CheckCircle2, Circle, Trash2 } from "lucide-react";

function TaskItem({ task, onToggleTask, onDeleteTask }) {
  const priorityStyles = {
    high: "bg-red-500/10 text-red-400 border-red-500/20",
    medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    low: "bg-green-500/10 text-green-400 border-green-500/20",
  };

  return (
    <div className="group rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition hover:-translate-y-0.5 hover:border-slate-700 hover:bg-slate-950 sm:p-5">
      <div className="flex items-start gap-4">
        <button
          onClick={() => onToggleTask(task.id)}
          className="mt-1 rounded-full text-slate-500 transition hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          aria-label={task.completed ? "Mark task as pending" : "Mark task as completed"}
        >
          {task.completed ? (
            <CheckCircle2 size={22} className="text-blue-400" />
          ) : (
            <Circle size={22} />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <h3
            className={`break-words font-semibold leading-6 ${
              task.completed
                ? "text-slate-500 line-through"
                : "text-white"
            }`}
          >
            {task.title}
          </h3>

          <div className="mt-3 flex flex-wrap gap-2">
            <span
              className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${
                priorityStyles[task.priority]
              }`}
            >
              {task.priority}
            </span>

            <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium capitalize text-slate-400">
              {task.category}
            </span>
          </div>
        </div>

        <button
          onClick={() => onDeleteTask(task.id)}
          className="rounded-xl p-2 text-slate-500 transition hover:bg-red-500/10 hover:text-red-400 focus:outline-none focus:ring-2 focus:ring-red-500/30 sm:opacity-0 sm:group-hover:opacity-100"
          aria-label="Delete task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
