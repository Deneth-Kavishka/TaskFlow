import { InvalidTaskTitleError } from "../errors";

export class TaskTitle {
  public static readonly MIN_LENGTH = 3;
  public static readonly MAX_LENGTH = 120;

  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  public static create(raw: string): TaskTitle {
    const trimmed = raw.trim();

    if (trimmed.length < TaskTitle.MIN_LENGTH) {
      throw new InvalidTaskTitleError(
        `must be at least ${TaskTitle.MIN_LENGTH} characters`,
      );
    }

    if (trimmed.length > TaskTitle.MAX_LENGTH) {
      throw new InvalidTaskTitleError(
        `must be at most ${TaskTitle.MAX_LENGTH} characters`,
      );
    }

    return new TaskTitle(trimmed);
  }

  public get value(): string {
    return this._value;
  }

  public equals(other: TaskTitle): boolean {
    return this._value === other._value;
  }
}