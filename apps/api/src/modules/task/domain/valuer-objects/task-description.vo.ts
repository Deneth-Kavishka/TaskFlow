import { InvalidTaskDescriptionError } from "../errors";

export class TaskDescription {
  public static readonly MAX_LENGTH = 2000;

  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  public static create(raw: string | null | undefined): TaskDescription | null {
    if (raw === null || raw === undefined) {
      return null;
    }

    const trimmed = raw.trim();
    if (trimmed.length === 0) {
      return null;
    }

    if (trimmed.length > TaskDescription.MAX_LENGTH) {
      throw new InvalidTaskDescriptionError(
        `must be at most ${TaskDescription.MAX_LENGTH} characters`,
      );
    }

    return new TaskDescription(trimmed);
  }

  public get value(): string {
    return this._value;
  }

  public equals(other: TaskDescription): boolean {
    return this._value === other._value;
  }
}