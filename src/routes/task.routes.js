import { Router } from "express";
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";

import { validate } from "../middleware/validate.js";
import {
  createTaskSchema,
  updateTaskSchema,
} from "../validations/task.validation.js";

const router = Router();

router.post("/", validate(createTaskSchema), createTask);

router.get("/", getAllTasks);

router.get("/:id", getTaskById);

router.put("/:id", validate(updateTaskSchema), updateTask);

router.delete("/:id", deleteTask);

export default router;