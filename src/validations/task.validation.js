import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string().trim().min(3).max(100),
  description: z.string().trim().max(500).optional(),
  completed: z.boolean().optional(),
});

export const updateTaskSchema = createTaskSchema.partial();