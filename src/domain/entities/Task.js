/**
 * Task Entity
 * 
 * Represents a task in the domain model.
 * Enforces business rules and maintains invariants.
 */

export class Task {
  #id;
  #title;
  #description;
  #status;
  #priority;
  #createdAt;
  #updatedAt;

  constructor({ id, title, description = '', status, priority, createdAt, updatedAt }) {
    this.#validateTitle(title);
    
    this.#id = id;
    this.#title = title;
    this.#description = description;
    this.#status = status;
    this.#priority = priority;
    this.#createdAt = createdAt || new Date();
    this.#updatedAt = updatedAt || new Date();
  }

  // Getters
  get id() {
    return this.#id;
  }

  get title() {
    return this.#title;
  }

  get description() {
    return this.#description;
  }

  get status() {
    return this.#status;
  }

  get priority() {
    return this.#priority;
  }

  get createdAt() {
    return this.#createdAt;
  }

  get updatedAt() {
    return this.#updatedAt;
  }

  // Business logic methods
  updateStatus(newStatus) {
    if (!newStatus || !newStatus.isValid()) {
      throw new Error('Invalid status');
    }
    
    this.#status = newStatus;
    this.#updatedAt = new Date();
  }

  updateTitle(newTitle) {
    this.#validateTitle(newTitle);
    this.#title = newTitle;
    this.#updatedAt = new Date();
  }

  updateDescription(newDescription) {
    this.#description = newDescription || '';
    this.#updatedAt = new Date();
  }

  updatePriority(newPriority) {
    if (!newPriority || !newPriority.isValid()) {
      throw new Error('Invalid priority');
    }
    
    this.#priority = newPriority;
    this.#updatedAt = new Date();
  }

  isCompleted() {
    return this.#status.isCompleted();
  }

  isPending() {
    return this.#status.isPending();
  }

  isInProgress() {
    return this.#status.isInProgress();
  }

  // Private validation methods
  #validateTitle(title) {
    if (!title || typeof title !== 'string') {
      throw new Error('Task title is required and must be a string');
    }

    const trimmedTitle = title.trim();
    if (trimmedTitle.length === 0) {
      throw new Error('Task title cannot be empty');
    }

    if (trimmedTitle.length > 100) {
      throw new Error('Task title cannot exceed 100 characters');
    }
  }

  // Equality check (by ID)
  equals(other) {
    if (!other || !(other instanceof Task)) {
      return false;
    }
    return this.#id === other.id;
  }

  // Clone method
  clone() {
    return new Task({
      id: this.#id,
      title: this.#title,
      description: this.#description,
      status: this.#status,
      priority: this.#priority,
      createdAt: new Date(this.#createdAt),
      updatedAt: new Date(this.#updatedAt),
    });
  }
}
