import { z } from "zod";
import {
  SortOrderSchema,
  TaskPrioritySchema,
  TaskSortFieldSchema,
  TaskStatusSchema,
} from "./task.enums";

const IsoDateTimeSchema = z.iso.datetime({ offset: true });

// 1. POST /tasks
export const CreateTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title must be at most 120 characters"),
  description: z
    .string()
    .trim()
    .max(2000, "Description must be at most 2000 characters")
    .nullable()
    .optional(),
  priority: TaskPrioritySchema.default("MEDIUM"),
  dueDate: IsoDateTimeSchema.nullable().optional(),
});
export type CreateTaskDto = z.infer<typeof CreateTaskSchema>;

// 2. PATCH /tasks/:id (Details only — status has its own command!)
export const UpdateTaskSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters")
      .max(120, "Title must be at most 120 characters")
      .optional(),
    description: z
      .string()
      .trim()
      .max(2000, "Description must be at most 2000 characters")
      .nullable()
      .optional(),
    priority: TaskPrioritySchema.optional(),
    dueDate: IsoDateTimeSchema.nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided to update a task",
  });
export type UpdateTaskDto = z.infer<typeof UpdateTaskSchema>;

// 3. PATCH /tasks/:id/status (Dedicated state transition command)
export const ChangeTaskStatusSchema = z.object({
  status: TaskStatusSchema,
});
export type ChangeTaskStatusDto = z.infer<typeof ChangeTaskStatusSchema>;

// 4. GET /tasks?status=...&priority=...&search=...
export const ListTasksQuerySchema = z.object({
  status: TaskStatusSchema.optional(),
  priority: TaskPrioritySchema.optional(),
  search: z.string().trim().min(1).max(100).optional(),
  sortBy: TaskSortFieldSchema.default("createdAt"),
  sortOrder: SortOrderSchema.default("desc"),
});
export type ListTasksQueryDto = z.infer<typeof ListTasksQuerySchema>;

// 5. Path param validation for :id routes
export const TaskIdParamSchema = z.object({
  id: z.uuid("Invalid task ID format"),
});
export type TaskIdParamDto = z.infer<typeof TaskIdParamSchema>;

// 6. Single Task API Response
export const TaskResponseSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  description: z.string().nullable(),
  status: TaskStatusSchema,
  priority: TaskPrioritySchema,
  dueDate: IsoDateTimeSchema.nullable(),
  completedAt: IsoDateTimeSchema.nullable(),
  isOverdue: z.boolean(),
  createdAt: IsoDateTimeSchema,
  updatedAt: IsoDateTimeSchema,
});
export type TaskResponseDto = z.infer<typeof TaskResponseSchema>;

// 7. Task List API Response Envelope
export const TaskListResponseSchema = z.object({
  data: z.array(TaskResponseSchema),
  total: z.number().int().nonnegative(),
});
export type TaskListResponseDto = z.infer<typeof TaskListResponseSchema>;