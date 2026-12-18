import {
  CannotModifyCompletedTaskError,
  InvalidStatusTransitionError,
} from "../errors";
import {
  DueDate,
  TaskDescription,
  TaskPriority,
  TaskStatus,
  TaskTitle,
} from "../value-objects";

export interface CreateTaskParams {
  id: string;
  title: string;
  description?: string | null;
  priority?: string;
  dueDate?: Date | null;
  now: Date;
}

export interface ReconstituteTaskParams {
  id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  dueDate: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface UpdateTaskDetailsParams {
  title?: string;
  description?: string | null;
  priority?: string;
  dueDate?: Date | null;
}

interface TaskProps {
  id: string;
  title: TaskTitle;
  description: TaskDescription | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: DueDate | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export class Task {
  private readonly _id: string;
  private _title: TaskTitle;
  private _description: TaskDescription | null;
  private _status: TaskStatus;
  private _priority: TaskPriority;
  private _dueDate: DueDate | null;
  private _completedAt: Date | null;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  private constructor(props: TaskProps) {
    this._id = props.id;
    this._title = props.title;
    this._description = props.description;
    this._status = props.status;
    this._priority = props.priority;
    this._dueDate = props.dueDate;
    this._completedAt = props.completedAt
      ? new Date(props.completedAt.getTime())
      : null;
    this._createdAt = new Date(props.createdAt.getTime());
    this._updatedAt = new Date(props.updatedAt.getTime());
  }

  public static create(params: CreateTaskParams): Task {
    const title = TaskTitle.create(params.title);
    const description = TaskDescription.create(params.description);
    const priority = TaskPriority.from(params.priority ?? "MEDIUM");
    const dueDate = params.dueDate
      ? DueDate.create(params.dueDate, params.now)
      : null;

    return new Task({
      id: params.id,
      title,
      description,
      status: TaskStatus.PENDING,
      priority,
      dueDate,
      completedAt: null,
      createdAt: params.now,
      updatedAt: params.now,
    });
  }

  public static reconstitute(params: ReconstituteTaskParams): Task {
    return new Task({
      id: params.id,
      title: TaskTitle.create(params.title),
      description: TaskDescription.create(params.description),
      status: TaskStatus.from(params.status),
      priority: TaskPriority.from(params.priority),
      dueDate: params.dueDate ? DueDate.reconstitute(params.dueDate) : null,
      completedAt: params.completedAt,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
    });
  }

  public updateDetails(params: UpdateTaskDetailsParams, now: Date): void {
    if (this._status.isCompleted()) {
      throw new CannotModifyCompletedTaskError(this._id);
    }

    if (params.title !== undefined) {
      this._title = TaskTitle.create(params.title);
    }

    if (params.description !== undefined) {
      this._description = TaskDescription.create(params.description);
    }

    if (params.priority !== undefined) {
      this._priority = TaskPriority.from(params.priority);
    }

    if (params.dueDate !== undefined) {
      this._dueDate = params.dueDate
        ? DueDate.create(params.dueDate, now)
        : null;
    }

    this._updatedAt = new Date(now.getTime());
  }

  public changeStatus(nextStatus: TaskStatus, now: Date): void {
    if (this._status.equals(nextStatus)) {
      return;
    }

    if (!this._status.canTransitionTo(nextStatus)) {
      throw new InvalidStatusTransitionError(
        this._status.value,
        nextStatus.value,
      );
    }

    this._status = nextStatus;
    this._completedAt = nextStatus.isCompleted()
      ? new Date(now.getTime())
      : null;
    this._updatedAt = new Date(now.getTime());
  }

  public reopen(now: Date): void {
    this.changeStatus(TaskStatus.IN_PROGRESS, now);
  }

  public isOverdue(now: Date): boolean {
    if (this._status.isCompleted() || this._dueDate === null) {
      return false;
    }

    return this._dueDate.isPast(now);
  }

  public get id(): string {
    return this._id;
  }

  public get title(): TaskTitle {
    return this._title;
  }

  public get description(): TaskDescription | null {
    return this._description;
  }

  public get status(): TaskStatus {
    return this._status;
  }

  public get priority(): TaskPriority {
    return this._priority;
  }

  public get dueDate(): DueDate | null {
    return this._dueDate;
  }

  public get completedAt(): Date | null {
    return this._completedAt ? new Date(this._completedAt.getTime()) : null;
  }

  public get createdAt(): Date {
    return new Date(this._createdAt.getTime());
  }

  public get updatedAt(): Date {
    return new Date(this._updatedAt.getTime());
  }
}