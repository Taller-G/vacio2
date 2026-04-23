/**
 * TaskDTO - Data Transfer Object
 * 
 * Represents task data for external communication.
 * Used to transfer data between layers without exposing domain entities.
 */

export class TaskDTO {
  constructor({
    id,
    title,
    description,
    status,
    priority,
    createdAt,
    updatedAt,
  }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status;
    this.priority = priority;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static fromObject(obj) {
    return new TaskDTO({
      id: obj.id,
      title: obj.title,
      description: obj.description || '',
      status: obj.status,
      priority: obj.priority,
      createdAt: obj.createdAt,
      updatedAt: obj.updatedAt,
    });
  }

  toObject() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      status: this.status,
      priority: this.priority,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

/**
 * CreateTaskDTO - Input for creating a task
 */
export class CreateTaskDTO {
  constructor({ title, description, priority }) {
    this.title = title;
    this.description = description || '';
    this.priority = priority || 'MEDIUM';
  }
}

/**
 * UpdateTaskStatusDTO - Input for updating task status
 */
export class UpdateTaskStatusDTO {
  constructor({ id, status }) {
    this.id = id;
    this.status = status;
  }
}

/**
 * DeleteTaskDTO - Input for deleting a task
 */
export class DeleteTaskDTO {
  constructor({ id }) {
    this.id = id;
  }
}
