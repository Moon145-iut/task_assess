import { Router } from "express";
import { addTask, changeTaskStatus, editTask, listTasks, removeTask } from "../controllers/taskController.js";

export const taskRouter = Router();

taskRouter.get("/", listTasks);
taskRouter.post("/", addTask);
taskRouter.put("/:id", editTask);
taskRouter.patch("/:id/toggle", changeTaskStatus);
taskRouter.delete("/:id", removeTask);
