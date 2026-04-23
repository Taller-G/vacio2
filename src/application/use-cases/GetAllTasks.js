/**
 * GetAllTasks Use Case
 * 
 * Retrieves all tasks from the repository.
 */

import { TaskMapper } from '../mappers/TaskMapper.js';

export class GetAllTasks {
  #taskRepository;

  constructor(taskRepository) {
    if (!taskRepository) {
      throw new Error('TaskRepository is required');
    }
    this.#taskRepository = taskRepository;
  }

  /**
   * Execute the use case
   * @returns {Promise<TaskDTO[]>} Array of all tasks
   */
  async execute() {
    const tasks = await this.#taskRepository.findAll();
    return TaskMapper.toDTOList(tasks);
  }
}
