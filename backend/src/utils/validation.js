const allowedStatuses = new Set(["pending", "completed"]);
const allowedPriorities = new Set(["low", "medium", "high"]);

export function validateTaskCreate(body) {
  const errors = {};
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : null;
  const priority = typeof body.priority === "string" ? body.priority.trim().toLowerCase() : "medium";

  if (!title) errors.title = "Title is required.";
  if (title.length > 255) errors.title = "Title must be 255 characters or less.";
  if (!allowedPriorities.has(priority)) errors.priority = "Priority must be low, medium, or high.";

  return { valid: Object.keys(errors).length === 0, errors, value: { title, description, priority } };
}

export function validateTaskUpdate(body) {
  const errors = {};
  const value = {};

  if (Object.prototype.hasOwnProperty.call(body, "title")) {
    const title = typeof body.title === "string" ? body.title.trim() : "";
    if (!title) errors.title = "Title cannot be empty.";
    else if (title.length > 255) errors.title = "Title must be 255 characters or less.";
    else value.title = title;
  }

  if (Object.prototype.hasOwnProperty.call(body, "description")) {
    value.description = typeof body.description === "string" ? body.description.trim() : null;
  }

  if (Object.prototype.hasOwnProperty.call(body, "priority")) {
    const priority = typeof body.priority === "string" ? body.priority.trim().toLowerCase() : "";
    if (!allowedPriorities.has(priority)) errors.priority = "Priority must be low, medium, or high.";
    else value.priority = priority;
  }

  if (Object.prototype.hasOwnProperty.call(body, "status")) {
    if (!allowedStatuses.has(body.status)) errors.status = "Status must be either pending or completed.";
    else value.status = body.status;
  }

  if (Object.keys(value).length === 0 && Object.keys(errors).length === 0) {
    errors.body = "Provide at least one field to update.";
  }

  return { valid: Object.keys(errors).length === 0, errors, value };
}

export function parseId(id) {
  const parsed = Number(id);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}
