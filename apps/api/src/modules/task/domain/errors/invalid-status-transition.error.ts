import { DomainError } from "../../../../shared/domain/errors/domain.error";

export class InvalidStatusTransitionError extends DomainError {
  public readonly code = "INVALID_STATUS_TRANSITION";

  constructor(from: string, to: string) {
    super(`Cannot transition task status from "${from}" to "${to}"`);
  }
}