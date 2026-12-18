import { DomainError } from "../../../../shared/domain/errors/domain.error";

export class InvalidTaskDescriptionError extends DomainError {
  public readonly code = "INVALID_TASK_DESCRIPTION";

  constructor(reason: string) {
    super(`Invalid task description: ${reason}`);
  }
}