import { ClipboardList } from "lucide-react";

function EmptyState({
    title = "No tasks found",
    description = "Create your first task to get started.",
}) {
    return (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/40 p-10 text-center">
            <div className="mx-auto mb-4 flex h-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                <ClipboardList size={28}/>
            </div>

            <h3 className="text-lg font-semibold text-white">{title}</h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
                {description}
            </p>
        </div>
    );
}

export default EmptyState;