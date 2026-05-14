import { useEffect, useMemo, useState } from "react";
import { FilterBar } from "../components/FilterBar";
import { TaskForm } from "../components/TaskForm";
import { TaskItem } from "../components/TaskItem";
import { tasksApi } from "../services/tasksApi";
import type { Task, TaskPriority, TaskStatus } from "../types/task";

type Filter = "all" | TaskStatus;

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function loadTasks() {
    setLoading(true);
    setError("");
    try {
      const data = await tasksApi.list(filter === "all" ? undefined : filter);
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load tasks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadTasks();
  }, [filter]);

  const counts = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter((task) => task.status === "completed").length,
    pending: tasks.filter((task) => task.status === "pending").length,
  }), [tasks]);

  async function handleSubmit(input: { title: string; description: string; priority: TaskPriority }) {
    setSubmitting(true);
    setError("");
    try {
      if (editingTask) {
        await tasksApi.update(editingTask.id, input);
        setEditingTask(null);
      } else {
        await tasksApi.create(input);
      }
      await loadTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save task.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggle(task: Task) {
    setError("");
    try {
      await tasksApi.toggle(task.id);
      await loadTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update task.");
    }
  }

  async function handleDelete(task: Task) {
    const confirmed = window.confirm(`Delete "${task.title}" permanently?`);
    if (!confirmed) return;
    setError("");
    try {
      await tasksApi.remove(task.id);
      if (editingTask?.id === task.id) setEditingTask(null);
      await loadTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete task.");
    }
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Task-Flow</p>
          <h1>Personal task manager</h1>
          <p className="hero-copy">Create, edit, complete, filter, and delete tasks with real backend persistence.</p>
        </div>
        <div className="hero-right">
          <div className="stats" aria-label="Task summary">
            <span><strong>{counts.total}</strong> visible</span>
            <span><strong>{counts.pending}</strong> pending</span>
            <span><strong>{counts.completed}</strong> completed</span>
          </div>
        </div>
      </section>

      <section className="layout-grid">
        <TaskForm initialTask={editingTask} submitting={submitting} serverError={error} onSubmit={handleSubmit} onCancelEdit={() => setEditingTask(null)} />

        <section className="task-panel">
          <div className="panel-heading">
            <h2>Tasks</h2>
            <FilterBar active={filter} onChange={setFilter} />
          </div>

          {loading && <p className="muted">Loading tasks...</p>}
          {!loading && tasks.length === 0 && <p className="empty">No tasks found. Add your first task or change the filter.</p>}
          {!loading && tasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={handleToggle} onEdit={setEditingTask} onDelete={handleDelete} />
          ))}
        </section>
      </section>
    </main>
  );
}
