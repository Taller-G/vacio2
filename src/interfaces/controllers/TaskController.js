/**
 * TaskController
 * 
 * Handles user interactions and orchestrates use case execution.
 * Thin layer that delegates to application use cases.
 */

import { CreateTaskDTO, UpdateTaskStatusDTO, DeleteTaskDTO } from '../../application/dtos/TaskDTO.js';

export class TaskController {
  #createTaskUseCase;
  #getAllTasksUseCase;
  #updateTaskStatusUseCase;
  #deleteTaskUseCase;
  #taskRenderer;

  constructor({
    createTaskUseCase,
    getAllTasksUseCase,
    updateTaskStatusUseCase,
    deleteTaskUseCase,
    taskRenderer,
  }) {
    this.#createTaskUseCase = createTaskUseCase;
    this.#getAllTasksUseCase = getAllTasksUseCase;
    this.#updateTaskStatusUseCase = updateTaskStatusUseCase;
    this.#deleteTaskUseCase = deleteTaskUseCase;
    this.#taskRenderer = taskRenderer;
  }

  /**
   * Initialize the controller
   */
  async initialize() {
    try {
      await this.loadTasks();
      this.#setupEventListeners();
    } catch (error) {
      this.#handleError('Failed to initialize', error);
    }
  }

  /**
   * Load and display all tasks
   */
  async loadTasks() {
    try {
      const tasks = await this.#getAllTasksUseCase.execute();
      this.#taskRenderer.renderTasks(tasks);
    } catch (error) {
      this.#handleError('Failed to load tasks', error);
    }
  }

  /**
   * Handle task creation
   * @param {Object} formData - Form data from user input
   */
  async createTask(formData) {
    try {
      const dto = new CreateTaskDTO({
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
      });

      await this.#createTaskUseCase.execute(dto);
      await this.loadTasks();
      
      this.#taskRenderer.showNotification('Task created successfully!', 'success');
      return true;
    } catch (error) {
      this.#handleError('Failed to create task', error);
      return false;
    }
  }

  /**
   * Handle task status update
   * @param {string} taskId - Task ID
   * @param {string} newStatus - New status value
   */
  async updateTaskStatus(taskId, newStatus) {
    try {
      const dto = new UpdateTaskStatusDTO({
        id: taskId,
        status: newStatus,
      });

      await this.#updateTaskStatusUseCase.execute(dto);
      await this.loadTasks();
      
      this.#taskRenderer.showNotification('Task status updated!', 'success');
    } catch (error) {
      this.#handleError('Failed to update task status', error);
    }
  }

  /**
   * Handle task deletion
   * @param {string} taskId - Task ID
   */
  async deleteTask(taskId) {
    try {
      const confirmed = confirm('Are you sure you want to delete this task?');
      if (!confirmed) {
        return;
      }

      const dto = new DeleteTaskDTO({ id: taskId });
      await this.#deleteTaskUseCase.execute(dto);
      await this.loadTasks();
      
      this.#taskRenderer.showNotification('Task deleted successfully!', 'success');
    } catch (error) {
      this.#handleError('Failed to delete task', error);
    }
  }

  /**
   * Setup event listeners for UI interactions
   * @private
   */
  #setupEventListeners() {
    // Form submission
    const form = document.getElementById('taskForm');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
          title: form.title.value,
          description: form.description.value,
          priority: form.priority.value,
        };

        const success = await this.createTask(formData);
        if (success) {
          form.reset();
        }
      });
    }

    // Delegate events for task list (using event delegation)
    const taskList = document.getElementById('taskList');
    if (taskList) {
      taskList.addEventListener('click', async (e) => {
        // Handle status badge click
        if (e.target.classList.contains('badge') && 
            (e.target.classList.contains('badge--pending') ||
             e.target.classList.contains('badge--in-progress') ||
             e.target.classList.contains('badge--completed'))) {
          const taskId = e.target.closest('.task-item').dataset.taskId;
          const currentStatus = e.target.dataset.status;
          const newStatus = this.#getNextStatus(currentStatus);
          await this.updateTaskStatus(taskId, newStatus);
        }

        // Handle delete button click
        if (e.target.classList.contains('btn--danger') || 
            e.target.closest('.btn--danger')) {
          const button = e.target.closest('.btn--danger');
          const taskId = button.dataset.taskId;
          await this.deleteTask(taskId);
        }
      });
    }
  }

  /**
   * Get next status in workflow
   * @private
   */
  #getNextStatus(currentStatus) {
    const statusFlow = {
      'PENDING': 'IN_PROGRESS',
      'IN_PROGRESS': 'COMPLETED',
      'COMPLETED': 'PENDING',
    };
    return statusFlow[currentStatus] || 'PENDING';
  }

  /**
   * Handle errors
   * @private
   */
  #handleError(message, error) {
    const errorMessage = error.message || 'An unknown error occurred';
    this.#taskRenderer.showNotification(`${message}: ${errorMessage}`, 'error');
  }
}
