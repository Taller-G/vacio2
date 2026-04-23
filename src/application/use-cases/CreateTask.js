/**
 * CreateTask Use Case
 * 
 * Handles the creation of a new task.
 * Orchestrates domain objects to fulfill this business operation.
 */

import { Task } from '../../domain/entities/Task.js';
import { TaskStatus } from '../../domain/value-objects/TaskStatus.js';
import { Priority } from '../../domain/value-objects/Priority.js';
import { TaskValidator } from '../../domain/services/TaskValidator.js';
import { TaskMapper } from '../mappers/TaskMapper.js';

export class CreateTask {
  #taskRepository;

  constructor(taskRepository) {
    if (!taskRepository) {
      throw new Error('TaskRepository is required');
    }
    this.#taskRepository = taskRepository;
  }

  /**
   * Execute the use case
   * @param {CreateTaskDTO} dto - Input data
   * @returns {Promise<TaskDTO>} Created task
   */
  async execute(dto) {
    // Validate input using domain service
    TaskValidator.validateForCreation(dto);

    // Generate unique ID
    const id = this.#generateId();

    // Create domain objects
    const status = TaskStatus.pending();
    const priority = new Priority(dto.priority);

    // Create task entity
    const task = new Task({
      id,
      title: dto.title.trim(),
      description: dto.description ? dto.description.trim() : '',
      status,
      priority,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Persist using repository
    const savedTask = await this.#taskRepository.save(task);

    // Return DTO
    return TaskMapper.toDTO(savedTask);
  }

  #generateId() {
    // Simple ID generation - in production, use UUID library
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
