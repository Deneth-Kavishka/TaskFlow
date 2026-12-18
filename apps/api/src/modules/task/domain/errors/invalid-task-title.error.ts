import { DomainError } from "../../../../shared/domain/errors/domain.error";

export class InvalidTaskTitleError extends DomainError {
  public readonly code = "INVALID_TASK_TITLE";

  constructor(reason: string) {
    super(`Invalid task title: ${reason}`);
  }
}