import { describe, expect, it } from "vitest";
import { Task } from "../../../src/modules/task/domain/entities/task.entity";
import {
  CannotModifyCompletedTaskError,
  DueDateInPastError,
  InvalidStatusTransitionError,
  InvalidTaskDescriptionError,
  InvalidTaskPriorityError,
  InvalidTaskTitleError,
} from "../../../src/modules/task/domain/errors";
import { TaskStatus } from "../../../src/modules/task/domain/value-objects";

describe("Task Domain Entity", () => {
  const NOW = new Date("2026-12-18T10:00:00.000Z");
  const TOMORROW = new Date("2026-12-19T10:00:00.000Z");
  const YESTERDAY = new Date("2026-12-17T10:00:00.000Z");

  it("creates a valid task in PENDING status with trimmed fields", () => {
    const task = Task.create({
      id: "11111111-1111-4111-8111-111111111111",
      title: "   Study Clean Architecture   ",
      description: "   Build Ring 1 first   ",
      priority: "HIGH",
      dueDate: TOMORROW,
      now: NOW,
    });

    expect(task.title.value).toBe("Study Clean Architecture");
    expect(task.description?.value).toBe("Build Ring 1 first");
    expect(task.status.value).toBe("PENDING");
    expect(task.priority.value).toBe("HIGH");
    expect(task.completedAt).toBeNull();
    expect(task.isOverdue(NOW)).toBe(false);
  });

  it("normalizes blank description to null", () => {
    const task = Task.create({
      id: "11111111-1111-4111-8111-111111111111",
      title: "Valid Title",
      description: "    ",
      now: NOW,
    });

    expect(task.description).toBeNull();
  });

  it("rejects titles shorter than 3 characters", () => {
    expect(() =>
      Task.create({
        id: "11111111-1111-4111-8111-111111111111",
        title: "  ab  ",
        now: NOW,
      }),
    ).toThrow(InvalidTaskTitleError);
  });

  it("rejects descriptions over 2000 characters", () => {
    expect(() =>
      Task.create({
        id: "11111111-1111-4111-8111-111111111111",
        title: "Valid Title",
        description: "a".repeat(2001),
        now: NOW,
      }),
    ).toThrow(InvalidTaskDescriptionError);
  });

  it("rejects invalid priority", () => {
    expect(() =>
      Task.create({
        id: "11111111-1111-4111-8111-111111111111",
        title: "Valid Title",
        priority: "URGENT",
        now: NOW,
      }),
    ).toThrow(InvalidTaskPriorityError);
  });

  it("rejects due date in the past on creation", () => {
    expect(() =>
      Task.create({
        id: "11111111-1111-4111-8111-111111111111",
        title: "Valid Title",
        dueDate: YESTERDAY,
        now: NOW,
      }),
    ).toThrow(DueDateInPastError);
  });

  it("reconstitutes a historical task with a past due date and marks it overdue", () => {
    const task = Task.reconstitute({
      id: "11111111-1111-4111-8111-111111111111",
      title: "Overdue Task",
      description: null,
      status: "IN_PROGRESS",
      priority: "MEDIUM",
      dueDate: YESTERDAY,
      completedAt: null,
      createdAt: YESTERDAY,
      updatedAt: YESTERDAY,
    });

    expect(task.isOverdue(NOW)).toBe(true);

    // Completing it clears the overdue flag
    task.changeStatus(TaskStatus.COMPLETED, NOW);
    expect(task.isOverdue(NOW)).toBe(false);
    expect(task.completedAt).toEqual(NOW);
  });

  it("prevents transitioning directly from COMPLETED to PENDING", () => {
    const task = Task.create({
      id: "11111111-1111-4111-8111-111111111111",
      title: "Complete Me",
      now: NOW,
    });

    task.changeStatus(TaskStatus.COMPLETED, NOW);

    expect(() => task.changeStatus(TaskStatus.PENDING, NOW)).toThrow(
      InvalidStatusTransitionError,
    );
  });

  it("locks edits while COMPLETED and unlocks after reopen()", () => {
    const task = Task.create({
      id: "11111111-1111-4111-8111-111111111111",
      title: "Lock Test",
      now: NOW,
    });

    task.changeStatus(TaskStatus.COMPLETED, NOW);

    expect(() => task.updateDetails({ title: "Edited Title" }, NOW)).toThrow(
      CannotModifyCompletedTaskError,
    );

    task.reopen(NOW);
    expect(task.status.value).toBe("IN_PROGRESS");
    expect(task.completedAt).toBeNull();

    task.updateDetails({ title: "Edited After Reopen" }, NOW);
    expect(task.title.value).toBe("Edited After Reopen");
  });
});