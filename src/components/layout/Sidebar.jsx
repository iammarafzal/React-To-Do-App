import {
    CalendarDays,
    CircleCheckBig,
    Inbox,
    ListTodo,
    Star,
} from "lucide-react";

const menuItems = [
    {
        label: "All Tasks",
        icon: Inbox,
        count: 0,
    },
    {
        label: "Today",
        icon: CalendarDays,
        count: 0,
    },
    {
        label: "Important",
        icon: Star,
        count: 0
    },
    {
        label: "Completed",
        icon: CircleCheckBig,
        count: 0,
    },
];

function Sidebar() {
    return (
        <aside className="hidden w-72 shrink-0 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-slate-950/40 lg:block">
            <div className="mb-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Dashboard
                </h2>
            </div>

            <nav className="space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.label}
                            className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-slate-300 transition hover:bg-slate-800 hover:text-white">
                                <span className="flex items-center gap-3">
                                    <Icon size={18} />
                                    <span className="font-medium">{item.label}</span>
                                </span>

                                <span className="min-w-6 rounded-full bg-slate-800 px-2 py-0.5 text-center text-xs text-slate-500">
                                    {item.count}
                                </span>
                            </button>
                    );
                })}
            </nav>

            <div className="mt-8 rounded-xl border border-blue-500/20 bg-blue-500/10 p-4">
                <div className="mb-2 flex items-center gap-2 text-blue-300">
                    <ListTodo size={18} />
                    <h3 className="font-semibold">Productivity Tip</h3>
                </div>

                <p className="text-sm leading-6 text-slate-400">
                    Keep task titles short and use priority labels to focus on what matters first.
                </p>
            </div>
        </aside>
    );
}

export default Sidebar;
