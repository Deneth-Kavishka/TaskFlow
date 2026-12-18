import { DomainError } from "../../../../shared/domain/errors/domain.error";

export class InvalidTaskStatusError extends DomainError {
  public readonly code = "INVALID_TASK_STATUS";

  constructor(value: string) {
    super(`Invalid task status: "${value}"`);
  }
}