import { DomainError } from "../../../../shared/domain/errors/domain.error";

export class InvalidTaskPriorityError extends DomainError {
  public readonly code = "INVALID_TASK_PRIORITY";

  constructor(value: string) {
    super(`Invalid task priority: "${value}"`);
  }
}