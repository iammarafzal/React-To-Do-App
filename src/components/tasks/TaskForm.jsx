import { Plus } from "lucide-react";

import Button from "../ui/Button";
import Input from "../ui/Input";
import Select from "../ui/Select";

function TaskForm({ onAddTask }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const title = formData.get("title").trim();
    const priority = formData.get("priority");
    const category = formData.get("category");

    if (!title) return;

    const newTask = {
      id: Date.now(),
      title,
      priority,
      category,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    onAddTask(newTask);
    e.target.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-lg shadow-slate-950/20 sm:p-5"
    >
      <div className="grid gap-3 lg:grid-cols-[1fr_160px_160px_auto]">
        <Input
          name="title"
          placeholder="Write a new task..."
          autoComplete="off"
          aria-label="Task title"
        />

        <Select name="priority" defaultValue="medium">
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </Select>

        <Select name="category" defaultValue="personal">
          <option value="personal">Personal</option>
          <option value="study">Study</option>
          <option value="work">Work</option>
          <option value="health">Health</option>
        </Select>

        <Button type="submit" className="h-12 gap-2">
          <Plus size={18} />
          Add
        </Button>
      </div>
    </form>
  );
}

export default TaskForm;
