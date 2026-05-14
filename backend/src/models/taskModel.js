import { getDb, persistDb } from "../db/connection.js";

const mapTask = (row) => row ? ({
  id: Number(row.id),
  title: row.title,
  description: row.description ?? null,
  priority: row.priority || "medium",
  status: row.status,
  created_at: row.created_at,
  updated_at: row.updated_at,
}) : null;

function collectRows(stmt) {
  const rows = [];
  try {
    while (stmt.step()) rows.push(stmt.getAsObject());
    return rows;
  } finally {
    stmt.free();
  }
}

function getOne(db, sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = collectRows(stmt);
  return rows[0] || null;
}

export async function findAllTasks(status) {
  const db = await getDb();
  if (status) {
    const stmt = db.prepare("SELECT * FROM tasks WHERE status = ? ORDER BY created_at DESC, id DESC");
    stmt.bind([status]);
    return collectRows(stmt).map(mapTask);
  }
  const stmt = db.prepare("SELECT * FROM tasks ORDER BY created_at DESC, id DESC");
  return collectRows(stmt).map(mapTask);
}

export async function findTaskById(id) {
  const db = await getDb();
  return mapTask(getOne(db, "SELECT * FROM tasks WHERE id = ?", [id]));
}

export async function createTask({ title, description, priority }) {
  const db = await getDb();
  db.run("INSERT INTO tasks (title, description, priority, status) VALUES (?, ?, ?, 'pending')", [title, description, priority]);
  const inserted = mapTask(getOne(db, "SELECT * FROM tasks WHERE id = last_insert_rowid()"));
  persistDb();
  return inserted;
}

export async function updateTask(id, fields) {
  const entries = Object.entries(fields);
  if (entries.length === 0) return findTaskById(id);

  const allowed = new Set(["title", "description", "priority", "status"]);
  const safeEntries = entries.filter(([key]) => allowed.has(key));
  if (safeEntries.length === 0) return findTaskById(id);

  const db = await getDb();
  const assignments = safeEntries.map(([key]) => `${key} = ?`).join(", ");
  const values = safeEntries.map(([, value]) => value);
  db.run(`UPDATE tasks SET ${assignments} WHERE id = ?`, [...values, id]);
  persistDb();
  return findTaskById(id);
}

export async function toggleTask(id) {
  const db = await getDb();
  db.run(`UPDATE tasks SET status = CASE status WHEN 'completed' THEN 'pending' ELSE 'completed' END WHERE id = ?`, [id]);
  persistDb();
  return findTaskById(id);
}

export async function deleteTask(id) {
  const db = await getDb();
  const before = db.getRowsModified();
  db.run("DELETE FROM tasks WHERE id = ?", [id]);
  const changed = db.getRowsModified() > before;
  persistDb();
  return changed;
}
