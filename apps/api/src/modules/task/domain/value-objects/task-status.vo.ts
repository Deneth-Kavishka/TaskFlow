import { InvalidTaskStatusError } from "../errors";

export type TaskStatusValue = "PENDING" | "IN_PROGRESS" | "COMPLETED";

export class TaskStatus {
  private static readonly ALLOWED_TRANSITIONS: Record<
    TaskStatusValue,
    readonly TaskStatusValue[]
  > = {
    PENDING: ["IN_PROGRESS", "COMPLETED"],
    IN_PROGRESS: ["PENDING", "COMPLETED"],
    COMPLETED: ["IN_PROGRESS"],
  };

  public static readonly PENDING = new TaskStatus("PENDING");
  public static readonly IN_PROGRESS = new TaskStatus("IN_PROGRESS");
  public static readonly COMPLETED = new TaskStatus("COMPLETED");

  private readonly _value: TaskStatusValue;

  private constructor(value: TaskStatusValue) {
    this._value = value;
  }

  public static from(raw: string): TaskStatus {
    switch (raw) {
      case "PENDING":
        return TaskStatus.PENDING;
      case "IN_PROGRESS":
        return TaskStatus.IN_PROGRESS;
      case "COMPLETED":
        return TaskStatus.COMPLETED;
      default:
        throw new InvalidTaskStatusError(raw);
    }
  }

  public get value(): TaskStatusValue {
    return this._value;
  }

  public canTransitionTo(target: TaskStatus): boolean {
    return TaskStatus.ALLOWED_TRANSITIONS[this._value].includes(target._value);
  }

  public isCompleted(): boolean {
    return this._value === "COMPLETED";
  }

  public equals(other: TaskStatus): boolean {
    return this._value === other._value;
  }
}