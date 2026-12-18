import { Task } from "../entities/task.entity";
import { TaskPriorityValue, TaskStatusValue } from "../value-objects";

export type TaskSortBy = "createdAt" | "dueDate" | "priority" | "title";
export type SortOrder = "asc" | "desc";

export interface TaskFilter {
  status?: TaskStatusValue;
  priority?: TaskPriorityValue;
  search?: string;
  sortBy?: TaskSortBy;
  sortOrder?: SortOrder;
}

export interface TaskRepository {
  save(task: Task): Promise<void>;
  findById(id: string): Promise<Task | null>;
  findAll(filter?: TaskFilter): Promise<Task[]>;
  delete(id: string): Promise<void>;
}