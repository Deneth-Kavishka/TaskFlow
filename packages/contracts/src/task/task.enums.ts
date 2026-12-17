import { z } from "zod";

export const TASK_STATUSES = ["PENDING", "IN_PROGRESS", "COMPLETED"] as const;
export const TaskStatusSchema = z.enum(TASK_STATUSES);
export type TaskStatus = z.infer<typeof TaskStatusSchema>;

export const TASK_PRIORITIES = ["LOW", "MEDIUM", "HIGH"] as const;
export const TaskPrioritySchema = z.enum(TASK_PRIORITIES);
export type TaskPriority = z.infer<typeof TaskPrioritySchema>;

export const TASK_SORT_FIELDS = [
  "createdAt",
  "dueDate",
  "priority",
  "title",
] as const;
export const TaskSortFieldSchema = z.enum(TASK_SORT_FIELDS);
export type TaskSortField = z.infer<typeof TaskSortFieldSchema>;

export const SORT_ORDERS = ["asc", "desc"] as const;
export const SortOrderSchema = z.enum(SORT_ORDERS);
export type SortOrder = z.infer<typeof SortOrderSchema>;