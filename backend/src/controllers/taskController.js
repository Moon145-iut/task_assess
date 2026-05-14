import { createTask, deleteTask, findAllTasks, findTaskById, toggleTask, updateTask } from "../models/taskModel.js";
import { ok, fail } from "../utils/apiResponse.js";
import { parseId, validateTaskCreate, validateTaskUpdate } from "../utils/validation.js";

function getValidId(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    fail(res, "Invalid task ID.", 400);
    return null;
  }
  return id;
}

export async function listTasks(req, res, next) {
  try {
    const { status } = req.query;
    if (status && !["pending", "completed"].includes(status)) {
      return fail(res, "Status filter must be pending or completed.", 400);
    }
    return ok(res, await findAllTasks(status));
  } catch (err) {
    next(err);
  }
}

export async function addTask(req, res, next) {
  try {
    const result = validateTaskCreate(req.body);
    if (!result.valid) return fail(res, "Validation failed.", 400, result.errors);
    return ok(res, await createTask(result.value), 201);
  } catch (err) {
    next(err);
  }
}

export async function editTask(req, res, next) {
  try {
    const id = getValidId(req, res);
    if (!id) return;
    if (!(await findTaskById(id))) return fail(res, "Task not found.", 404);

    const result = validateTaskUpdate(req.body);
    if (!result.valid) return fail(res, "Validation failed.", 400, result.errors);
    return ok(res, await updateTask(id, result.value));
  } catch (err) {
    next(err);
  }
}

export async function changeTaskStatus(req, res, next) {
  try {
    const id = getValidId(req, res);
    if (!id) return;
    if (!(await findTaskById(id))) return fail(res, "Task not found.", 404);
    return ok(res, await toggleTask(id));
  } catch (err) {
    next(err);
  }
}

export async function removeTask(req, res, next) {
  try {
    const id = getValidId(req, res);
    if (!id) return;
    if (!(await findTaskById(id))) return fail(res, "Task not found.", 404);
    await deleteTask(id);
    return ok(res, { id, deleted: true });
  } catch (err) {
    next(err);
  }
}
