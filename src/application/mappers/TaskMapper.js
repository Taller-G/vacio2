/**
 * TaskMapper
 * 
 * Maps between domain entities and DTOs.
 * Prevents domain entities from leaking into external layers.
 */

import { Task } from '../../domain/entities/Task.js';
import { TaskStatus } from '../../domain/value-objects/TaskStatus.js';
import { Priority } from '../../domain/value-objects/Priority.js';
import { TaskDTO } from '../dtos/TaskDTO.js';

export class TaskMapper {
  /**
   * Map domain Task entity to TaskDTO
   * @param {Task} task - Domain task entity
   * @returns {TaskDTO} Task data transfer object
   */
  static toDTO(task) {
    if (!task) {
      return null;
    }

    return new TaskDTO({
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status.value,
      priority: task.priority.value,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
    });
  }

  /**
   * Map array of Tasks to array of TaskDTOs
   * @param {Task[]} tasks - Array of domain task entities
   * @returns {TaskDTO[]} Array of task DTOs
   */
  static toDTOList(tasks) {
    if (!Array.isArray(tasks)) {
      return [];
    }
    return tasks.map((task) => this.toDTO(task));
  }

  /**
   * Map TaskDTO to domain Task entity
   * @param {TaskDTO} dto - Task data transfer object
   * @returns {Task} Domain task entity
   */
  static toDomain(dto) {
    if (!dto) {
      return null;
    }

    return new Task({
      id: dto.id,
      title: dto.title,
      description: dto.description,
      status: new TaskStatus(dto.status),
      priority: new Priority(dto.priority),
      createdAt: new Date(dto.createdAt),
      updatedAt: new Date(dto.updatedAt),
    });
  }

  /**
   * Map persistence object to domain Task entity
   * @param {Object} raw - Raw persistence object
   * @returns {Task} Domain task entity
   */
  static fromPersistence(raw) {
    if (!raw) {
      return null;
    }

    return new Task({
      id: raw.id,
      title: raw.title,
      description: raw.description || '',
      status: new TaskStatus(raw.status),
      priority: new Priority(raw.priority),
      createdAt: new Date(raw.createdAt),
      updatedAt: new Date(raw.updatedAt),
    });
  }

  /**
   * Map domain Task entity to persistence object
   * @param {Task} task - Domain task entity
   * @returns {Object} Persistence object
   */
  static toPersistence(task) {
    if (!task) {
      return null;
    }

    return {
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status.value,
      priority: task.priority.value,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
    };
  }
}
