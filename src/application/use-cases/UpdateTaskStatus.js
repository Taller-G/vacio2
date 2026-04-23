/**
 * UpdateTaskStatus Use Case
 * 
 * Updates the status of an existing task.
 * Applies business rules through the domain entity.
 */

import { TaskStatus } from '../../domain/value-objects/TaskStatus.js';
import { TaskMapper } from '../mappers/TaskMapper.js';

export class UpdateTaskStatus {
  #taskRepository;

  constructor(taskRepository) {
    if (!taskRepository) {
      throw new Error('TaskRepository is required');
    }
    this.#taskRepository = taskRepository;
  }

  /**
   * Execute the use case
   * @param {UpdateTaskStatusDTO} dto - Input data
   * @returns {Promise<TaskDTO>} Updated task
   */
  async execute(dto) {
    if (!dto.id) {
      throw new Error('Task ID is required');
    }

    if (!dto.status) {
      throw new Error('Status is required');
    }

    // Find the task
    const task = await this.#taskRepository.findById(dto.id);
    if (!task) {
      throw new Error(`Task with ID ${dto.id} not found`);
    }

    // Create new status value object
    const newStatus = new TaskStatus(dto.status);

    // Update task using domain logic
    task.updateStatus(newStatus);

    // Persist changes
    const updatedTask = await this.#taskRepository.save(task);

    // Return DTO
    return TaskMapper.toDTO(updatedTask);
  }
}
