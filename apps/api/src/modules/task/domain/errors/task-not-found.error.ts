import { DomainError } from "../../../../shared/domain/errors/domain.error";

export class TaskNotFoundError extends DomainError {
  public readonly code = "TASK_NOT_FOUND";

  constructor(taskId: string) {
    super(`Task with id "${taskId}" was not found`);
  }
}