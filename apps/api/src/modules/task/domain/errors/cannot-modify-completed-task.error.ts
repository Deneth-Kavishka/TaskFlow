import { DomainError } from "../../../../shared/domain/errors/domain.error";

export class CannotModifyCompletedTaskError extends DomainError {
  public readonly code = "CANNOT_MODIFY_COMPLETED_TASK";

  constructor(taskId: string) {
    super(`Task "${taskId}" is completed and cannot be modified until reopened`);
  }
}