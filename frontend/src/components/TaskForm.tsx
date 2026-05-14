import { FormEvent, useEffect, useState } from "react";
import type { Task, TaskPriority } from "../types/task";

interface TaskFormProps {
  initialTask?: Task | null;
  submitting: boolean;
  serverError: string;
  onSubmit: (input: { title: string; description: string; priority: TaskPriority }) => Promise<void>;
  onCancelEdit?: () => void;
}

export function TaskForm({ initialTask, submitting, serverError, onSubmit, onCancelEdit }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [clientError, setClientError] = useState("");

  useEffect(() => {
    setTitle(initialTask?.title || "");
    setDescription(initialTask?.description || "");
    setPriority(initialTask?.priority || "medium");
    setClientError("");
  }, [initialTask]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) {
      setClientError("Title is required.");
      return;
    }
    setClientError("");
    await onSubmit({ title: title.trim(), description: description.trim(), priority });
    if (!initialTask) {
      setTitle("");
      setDescription("");
      setPriority("medium");
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <h2>{initialTask ? "Edit task" : "Create a new task"}</h2>
      <label htmlFor="title">Title</label>
      <input id="title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Finish assignment" />

      <label htmlFor="description">Description <span>(optional)</span></label>
      <textarea id="description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Add helpful details" rows={3} />

      <label htmlFor="priority">Priority</label>
      <select id="priority" value={priority} onChange={(event) => setPriority(event.target.value as TaskPriority)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      {(clientError || serverError) && <p className="error" role="alert">{clientError || serverError}</p>}

      <div className="form-actions">
        <button disabled={submitting}>{submitting ? "Saving..." : initialTask ? "Save changes" : "Add task"}</button>
        {initialTask && onCancelEdit && (
          <button className="secondary" type="button" onClick={onCancelEdit}>Cancel</button>
        )}
      </div>
    </form>
  );
}
