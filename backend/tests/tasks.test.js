import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

process.env.NODE_ENV = "test";
process.env.DATABASE_URL = ":memory:";

const { app } = await import("../src/app.js");

test("POST /api/tasks rejects empty titles with 400 JSON", async () => {
  const res = await request(app).post("/api/tasks").send({ title: "   " });
  assert.equal(res.status, 400);
  assert.equal(res.body.success, false);
  assert.equal(res.body.error.details.title, "Title is required.");
});

test("POST /api/tasks rejects invalid priority with 400 JSON", async () => {
  const res = await request(app).post("/api/tasks").send({ title: "Write README", priority: "urgent" });
  assert.equal(res.status, 400);
  assert.equal(res.body.success, false);
  assert.equal(res.body.error.details.priority, "Priority must be low, medium, or high.");
});

test("task CRUD and toggle flow works", async () => {
  const created = await request(app).post("/api/tasks").send({ title: "Write README", description: "Setup docs", priority: "high" });
  assert.equal(created.status, 201);
  assert.equal(created.body.data.priority, "high");
  assert.equal(created.body.data.status, "pending");

  const id = created.body.data.id;
  const toggled = await request(app).patch(`/api/tasks/${id}/toggle`);
  assert.equal(toggled.status, 200);
  assert.equal(toggled.body.data.status, "completed");

  const updated = await request(app).put(`/api/tasks/${id}`).send({ title: "Write final README", priority: "low" });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.data.title, "Write final README");
  assert.equal(updated.body.data.priority, "low");

  const deleted = await request(app).delete(`/api/tasks/${id}`);
  assert.equal(deleted.status, 200);
  assert.equal(deleted.body.data.deleted, true);

  const missing = await request(app).put(`/api/tasks/${id}`).send({ title: "Nope" });
  assert.equal(missing.status, 404);
});
