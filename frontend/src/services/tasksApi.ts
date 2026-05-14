import type { ApiResponse, Task, TaskPriority, TaskStatus } from "../types/task";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  const json = await parseJsonResponse<T>(response);
  if (!response.ok || !json?.success) {
    const message = json?.error?.details?.title || json?.error?.message || `Request failed with ${response.status} ${response.statusText}.`;
    throw new Error(message);
  }
  return json.data as T;
}

async function parseJsonResponse<T>(response: Response): Promise<ApiResponse<T> | null> {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text) as ApiResponse<T>;
  } catch {
    return null;
  }
}

export const tasksApi = {
  list(status?: TaskStatus) {
    const query = status ? `?status=${status}` : "";
    return request<Task[]>(`/tasks${query}`);
  },
  create(input: { title: string; description?: string; priority?: TaskPriority }) {
    return request<Task>("/tasks", { method: "POST", body: JSON.stringify(input) });
  },
  update(id: number, input: { title?: string; description?: string; priority?: TaskPriority; status?: TaskStatus }) {
    return request<Task>(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(input) });
  },
  toggle(id: number) {
    return request<Task>(`/tasks/${id}/toggle`, { method: "PATCH" });
  },
  remove(id: number) {
    return request<{ id: number; deleted: boolean }>(`/tasks/${id}`, { method: "DELETE" });
  },
};
