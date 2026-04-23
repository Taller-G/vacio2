/**
 * TaskRepositoryImpl
 * 
 * Implementation of ITaskRepository using LocalStorage.
 * Fulfills the contract defined in the domain layer.
 */

import { ITaskRepository } from '../../domain/repositories/ITaskRepository.js';
import { TaskMapper } from '../../application/mappers/TaskMapper.js';
import { LocalStorageAdapter } from './LocalStorageAdapter.js';

export class TaskRepositoryImpl extends ITaskRepository {
  #storage;

  constructor(storageAdapter) {
    super();
    this.#storage = storageAdapter || new LocalStorageAdapter();
  }

  /**
   * Save a task (create or update)
   * @param {Task} task - The task entity to save
   * @returns {Promise<Task>} The saved task
   */
  async save(task) {
    if (!task) {
      throw new Error('Task is required');
    }

    try {
      // Convert to persistence format
      const persistenceData = TaskMapper.toPersistence(task);
      
      // Save to storage
      this.#storage.setItem(task.id, persistenceData);
      
      // Return the task (simulating async operation)
      return Promise.resolve(task);
    } catch (error) {
      throw new Error(`Failed to save task: ${error.message}`);
    }
  }

  /**
   * Find a task by ID
   * @param {string} id - The task ID
   * @returns {Promise<Task|null>} The task if found, null otherwise
   */
  async findById(id) {
    if (!id) {
      throw new Error('Task ID is required');
    }

    try {
      const data = this.#storage.getItem(id);
      if (!data) {
        return null;
      }
      
      return TaskMapper.fromPersistence(data);
    } catch (error) {
      throw new Error(`Failed to find task: ${error.message}`);
    }
  }

  /**
   * Find all tasks
   * @returns {Promise<Task[]>} Array of all tasks
   */
  async findAll() {
    try {
      const allData = this.#storage.getAllItems();
      return allData.map((data) => TaskMapper.fromPersistence(data));
    } catch (error) {
      throw new Error(`Failed to find all tasks: ${error.message}`);
    }
  }

  /**
   * Find tasks by status
   * @param {TaskStatus} status - The status to filter by
   * @returns {Promise<Task[]>} Array of tasks with the given status
   */
  async findByStatus(status) {
    if (!status) {
      throw new Error('Status is required');
    }

    try {
      const allTasks = await this.findAll();
      return allTasks.filter((task) => task.status.equals(status));
    } catch (error) {
      throw new Error(`Failed to find tasks by status: ${error.message}`);
    }
  }

  /**
   * Find tasks by priority
   * @param {Priority} priority - The priority to filter by
   * @returns {Promise<Task[]>} Array of tasks with the given priority
   */
  async findByPriority(priority) {
    if (!priority) {
      throw new Error('Priority is required');
    }

    try {
      const allTasks = await this.findAll();
      return allTasks.filter((task) => task.priority.equals(priority));
    } catch (error) {
      throw new Error(`Failed to find tasks by priority: ${error.message}`);
    }
  }

  /**
   * Delete a task by ID
   * @param {string} id - The task ID to delete
   * @returns {Promise<boolean>} True if deleted, false if not found
   */
  async delete(id) {
    if (!id) {
      throw new Error('Task ID is required');
    }

    try {
      const task = await this.findById(id);
      if (!task) {
        return false;
      }
      
      this.#storage.removeItem(id);
      return true;
    } catch (error) {
      throw new Error(`Failed to delete task: ${error.message}`);
    }
  }

  /**
   * Delete all tasks
   * @returns {Promise<void>}
   */
  async deleteAll() {
    try {
      this.#storage.clear();
    } catch (error) {
      throw new Error(`Failed to delete all tasks: ${error.message}`);
    }
  }

  /**
   * Count all tasks
   * @returns {Promise<number>} Total number of tasks
   */
  async count() {
    try {
      const allTasks = await this.findAll();
      return allTasks.length;
    } catch (error) {
      throw new Error(`Failed to count tasks: ${error.message}`);
    }
  }
}
