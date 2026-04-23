/**
 * TaskValidator Domain Service
 * 
 * Contains domain validation logic that doesn't naturally belong
 * to a single entity.
 */

export class TaskValidator {
  /**
   * Validate task title
   * @param {string} title - The title to validate
   * @returns {boolean} True if valid
   * @throws {Error} If validation fails
   */
  static validateTitle(title) {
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

    return true;
  }

  /**
   * Validate task description
   * @param {string} description - The description to validate
   * @returns {boolean} True if valid
   * @throws {Error} If validation fails
   */
  static validateDescription(description) {
    if (description && typeof description !== 'string') {
      throw new Error('Task description must be a string');
    }

    if (description && description.length > 500) {
      throw new Error('Task description cannot exceed 500 characters');
    }

    return true;
  }

  /**
   * Check if a task can be transitioned to a new status
   * @param {TaskStatus} currentStatus - Current status
   * @param {TaskStatus} newStatus - Desired new status
   * @returns {boolean} True if transition is allowed
   */
  static canTransitionStatus(currentStatus, newStatus) {
    // In this simple domain, all transitions are allowed
    // In a more complex domain, you might have workflow rules
    return currentStatus && newStatus && currentStatus.isValid() && newStatus.isValid();
  }

  /**
   * Validate that a task meets business rules for creation
   * @param {Object} taskData - Raw task data
   * @returns {boolean} True if valid
   * @throws {Error} If validation fails
   */
  static validateForCreation(taskData) {
    if (!taskData) {
      throw new Error('Task data is required');
    }

    this.validateTitle(taskData.title);
    
    if (taskData.description) {
      this.validateDescription(taskData.description);
    }

    return true;
  }
}
