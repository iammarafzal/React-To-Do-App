import { CircleCheckBig, Clock3, ListTodo } from "lucide-react";

function TaskStats({ totalTasks, completedTasks, pendingTasks }) {
  const stats = [
    {
      label: "Total Tasks",
      value: totalTasks,
      icon: ListTodo,
    },
    {
      label: "Completed",
      value: completedTasks,
      icon: CircleCheckBig,
    },
    {
      label: "Pending",
      value: pendingTasks,
      icon: Clock3,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 shadow-lg shadow-slate-950/20"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{stat.label}</p>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Icon size={20} />
              </div>
            </div>

            <h3 className="mt-4 text-3xl font-bold text-white">
              {stat.value}
            </h3>
          </div>
        );
      })}
    </div>
  );
}

export default TaskStats;
