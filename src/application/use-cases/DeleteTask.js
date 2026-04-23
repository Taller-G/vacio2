/**
 * DeleteTask Use Case
 * 
 * Deletes a task by ID.
 */

export class DeleteTask {
  #taskRepository;

  constructor(taskRepository) {
    if (!taskRepository) {
      throw new Error('TaskRepository is required');
    }
    this.#taskRepository = taskRepository;
  }

  /**
   * Execute the use case
   * @param {DeleteTaskDTO} dto - Input data
   * @returns {Promise<boolean>} True if deleted, false if not found
   */
  async execute(dto) {
    if (!dto.id) {
      throw new Error('Task ID is required');
    }

    const deleted = await this.#taskRepository.delete(dto.id);
    
    if (!deleted) {
      throw new Error(`Task with ID ${dto.id} not found`);
    }

    return true;
  }
}
