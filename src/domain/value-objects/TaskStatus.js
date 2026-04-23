/**
 * TaskStatus Value Object
 * 
 * Represents the status of a task.
 * Immutable and validated.
 */

export class TaskStatus {
  static PENDING = 'PENDING';
  static IN_PROGRESS = 'IN_PROGRESS';
  static COMPLETED = 'COMPLETED';

  #value;

  constructor(value) {
    if (!TaskStatus.isValidStatus(value)) {
      throw new Error(`Invalid task status: ${value}`);
    }
    this.#value = value;
  }

  static isValidStatus(value) {
    return [
      TaskStatus.PENDING,
      TaskStatus.IN_PROGRESS,
      TaskStatus.COMPLETED,
    ].includes(value);
  }

  static pending() {
    return new TaskStatus(TaskStatus.PENDING);
  }

  static inProgress() {
    return new TaskStatus(TaskStatus.IN_PROGRESS);
  }

  static completed() {
    return new TaskStatus(TaskStatus.COMPLETED);
  }

  get value() {
    return this.#value;
  }

  isPending() {
    return this.#value === TaskStatus.PENDING;
  }

  isInProgress() {
    return this.#value === TaskStatus.IN_PROGRESS;
  }

  isCompleted() {
    return this.#value === TaskStatus.COMPLETED;
  }

  isValid() {
    return TaskStatus.isValidStatus(this.#value);
  }

  // Get next status in the workflow
  getNext() {
    switch (this.#value) {
      case TaskStatus.PENDING:
        return TaskStatus.inProgress();
      case TaskStatus.IN_PROGRESS:
        return TaskStatus.completed();
      case TaskStatus.COMPLETED:
        return TaskStatus.pending();
      default:
        return this;
    }
  }

  // Value object equality
  equals(other) {
    if (!other || !(other instanceof TaskStatus)) {
      return false;
    }
    return this.#value === other.value;
  }

  toString() {
    return this.#value;
  }

  // Get display name
  getDisplayName() {
    switch (this.#value) {
      case TaskStatus.PENDING:
        return 'Pending';
      case TaskStatus.IN_PROGRESS:
        return 'In Progress';
      case TaskStatus.COMPLETED:
        return 'Completed';
      default:
        return this.#value;
    }
  }
}
