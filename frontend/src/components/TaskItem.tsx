import type { Task } from "../types/task";

interface TaskItemProps {
  task: Task;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const createdDate = new Date(`${task.created_at}Z`).toLocaleString();

  return (
    <article className={`task-card ${task.status === "completed" ? "completed" : "pending"}`}>
      <div className="task-main">
        <label className="checkbox-line">
          <input type="checkbox" checked={task.status === "completed"} onChange={() => onToggle(task)} />
          <span className="task-title">{task.title}</span>
        </label>
        {task.description && <p>{task.description}</p>}
        <div className="task-meta">
          <span className={`status-pill ${task.status}`}>{task.status}</span>
          <span className={`priority-pill ${task.priority}`}>{task.priority} priority</span>
          <span>Created: {createdDate}</span>
        </div>
      </div>
      <div className="task-actions">
        <button className="secondary" onClick={() => onEdit(task)}>Edit</button>
        <button className="danger" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </article>
  );
}
