import { InvalidTaskPriorityError } from "../errors";

export type TaskPriorityValue = "LOW" | "MEDIUM" | "HIGH";

export class TaskPriority {
  public static readonly LOW = new TaskPriority("LOW");
  public static readonly MEDIUM = new TaskPriority("MEDIUM");
  public static readonly HIGH = new TaskPriority("HIGH");

  private readonly _value: TaskPriorityValue;

  private constructor(value: TaskPriorityValue) {
    this._value = value;
  }

  public static from(raw: string): TaskPriority {
    switch (raw) {
      case "LOW":
        return TaskPriority.LOW;
      case "MEDIUM":
        return TaskPriority.MEDIUM;
      case "HIGH":
        return TaskPriority.HIGH;
      default:
        throw new InvalidTaskPriorityError(raw);
    }
  }

  public get value(): TaskPriorityValue {
    return this._value;
  }

  public equals(other: TaskPriority): boolean {
    return this._value === other._value;
  }
}