import { DueDateInPastError } from "../errors";

export class DueDate {
  private readonly _value: Date;

  private constructor(value: Date) {
    this._value = new Date(value.getTime());
  }

  public static create(date: Date, now: Date): DueDate {
    if (Number.isNaN(date.getTime())) {
      throw new DueDateInPastError(date);
    }

    if (date.getTime() < now.getTime()) {
      throw new DueDateInPastError(date);
    }

    return new DueDate(date);
  }

  // Used ONLY when loading historical tasks from persistence
  public static reconstitute(date: Date): DueDate {
    return new DueDate(date);
  }

  public get value(): Date {
    return new Date(this._value.getTime());
  }

  public isPast(now: Date): boolean {
    return this._value.getTime() < now.getTime();
  }

  public equals(other: DueDate): boolean {
    return this._value.getTime() === other._value.getTime();
  }
}