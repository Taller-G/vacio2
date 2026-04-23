/**
 * ITaskRepository Interface
 * 
 * Defines the contract for task persistence operations.
 * This is an abstraction - implementations live in the infrastructure layer.
 */

export class ITaskRepository {
  /**
   * Save a task (create or update)
   * @param {Task} task - The task entity to save
   * @returns {Promise<Task>} The saved task
   */
  async save(task) {
    throw new Error('Method save() must be implemented');
  }

  /**
   * Find a task by ID
   * @param {string} id - The task ID
   * @returns {Promise<Task|null>} The task if found, null otherwise
   */
  async findById(id) {
    throw new Error('Method findById() must be implemented');
  }

  /**
   * Find all tasks
   * @returns {Promise<Task[]>} Array of all tasks
   */
  async findAll() {
    throw new Error('Method findAll() must be implemented');
  }

  /**
   * Find tasks by status
   * @param {TaskStatus} status - The status to filter by
   * @returns {Promise<Task[]>} Array of tasks with the given status
   */
  async findByStatus(status) {
    throw new Error('Method findByStatus() must be implemented');
  }

  /**
   * Find tasks by priority
   * @param {Priority} priority - The priority to filter by
   * @returns {Promise<Task[]>} Array of tasks with the given priority
   */
  async findByPriority(priority) {
    throw new Error('Method findByPriority() must be implemented');
  }

  /**
   * Delete a task by ID
   * @param {string} id - The task ID to delete
   * @returns {Promise<boolean>} True if deleted, false if not found
   */
  async delete(id) {
    throw new Error('Method delete() must be implemented');
  }

  /**
   * Delete all tasks
   * @returns {Promise<void>}
   */
  async deleteAll() {
    throw new Error('Method deleteAll() must be implemented');
  }

  /**
   * Count all tasks
   * @returns {Promise<number>} Total number of tasks
   */
  async count() {
    throw new Error('Method count() must be implemented');
  }
}
