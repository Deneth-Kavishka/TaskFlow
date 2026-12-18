import { DomainError } from "../../../../shared/domain/errors/domain.error";

export class DueDateInPastError extends DomainError {
  public readonly code = "DUE_DATE_IN_PAST";

  constructor(dueDate: Date) {
    super(`Due date "${dueDate.toISOString()}" cannot be in the past`);
  }
}