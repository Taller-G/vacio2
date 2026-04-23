/**
 * TaskRenderer
 * 
 * Handles DOM manipulation and rendering.
 * Translates DTOs into HTML elements.
 */

export class TaskRenderer {
  #taskListElement;
  #emptyStateElement;
  #taskCountElement;
  #toastContainer;

  constructor() {
    this.#taskListElement = document.getElementById('taskList');
    this.#emptyStateElement = document.getElementById('emptyState');
    this.#taskCountElement = document.getElementById('taskCount');
    this.#toastContainer = document.getElementById('toastContainer');
  }

  /**
   * Render list of tasks
   * @param {TaskDTO[]} tasks - Array of task DTOs
   */
  renderTasks(tasks) {
    if (!this.#taskListElement) {
      return;
    }

    // Clear existing content
    this.#taskListElement.innerHTML = '';

    // Update task count
    this.#updateTaskCount(tasks.length);

    // Show empty state if no tasks
    if (!tasks || tasks.length === 0) {
      this.#showEmptyState();
      return;
    }

    // Hide empty state
    this.#hideEmptyState();

    // Render each task
    tasks.forEach((task) => {
      const taskElement = this.#createTaskElement(task);
      this.#taskListElement.appendChild(taskElement);
    });
  }

  /**
   * Create task DOM element
   * @private
   */
  #createTaskElement(task) {
    const taskItem = document.createElement('div');
    taskItem.className = `task-item ${task.status === 'COMPLETED' ? 'task-item--completed' : ''}`;
    taskItem.dataset.taskId = task.id;

    const statusClass = this.#getStatusClass(task.status);
    const priorityClass = this.#getPriorityClass(task.priority);
    const statusDisplay = this.#getStatusDisplay(task.status);
    const priorityDisplay = this.#getPriorityDisplay(task.priority);

    taskItem.innerHTML = `
      <div class="task-item__header">
        <h3 class="task-item__title">${this.#escapeHtml(task.title)}</h3>
        <div class="task-item__actions">
          <button class="btn btn--danger btn--small" data-task-id="${task.id}">
            <span class="btn__icon">🗑️</span>
          </button>
        </div>
      </div>
      ${task.description ? `<p class="task-item__description">${this.#escapeHtml(task.description)}</p>` : ''}
      <div class="task-item__footer">
        <div class="task-item__meta">
          <span class="badge ${statusClass}" data-status="${task.status}" title="Click to change status">
            ${statusDisplay}
          </span>
          <span class="badge ${priorityClass}">
            ${priorityDisplay}
          </span>
        </div>
        <time class="task-item__date" datetime="${task.createdAt}">
          ${this.#formatDate(task.createdAt)}
        </time>
      </div>
    `;

    return taskItem;
  }

  /**
   * Get CSS class for status badge
   * @private
   */
  #getStatusClass(status) {
    const statusClasses = {
      'PENDING': 'badge--pending',
      'IN_PROGRESS': 'badge--in-progress',
      'COMPLETED': 'badge--completed',
    };
    return statusClasses[status] || 'badge--pending';
  }

  /**
   * Get CSS class for priority badge
   * @private
   */
  #getPriorityClass(priority) {
    const priorityClasses = {
      'LOW': 'badge--priority-low',
      'MEDIUM': 'badge--priority-medium',
      'HIGH': 'badge--priority-high',
    };
    return priorityClasses[priority] || 'badge--priority-medium';
  }

  /**
   * Get display text for status
   * @private
   */
  #getStatusDisplay(status) {
    const statusDisplay = {
      'PENDING': 'Pending',
      'IN_PROGRESS': 'In Progress',
      'COMPLETED': 'Completed',
    };
    return statusDisplay[status] || status;
  }

  /**
   * Get display text for priority
   * @private
   */
  #getPriorityDisplay(priority) {
    const priorityDisplay = {
      'LOW': 'Low',
      'MEDIUM': 'Medium',
      'HIGH': 'High',
    };
    return priorityDisplay[priority] || priority;
  }

  /**
   * Update task count display
   * @private
   */
  #updateTaskCount(count) {
    if (this.#taskCountElement) {
      const text = count === 1 ? '1 task' : `${count} tasks`;
      this.#taskCountElement.textContent = text;
    }
  }

  /**
   * Show empty state
   * @private
   */
  #showEmptyState() {
    if (this.#emptyStateElement) {
      this.#emptyStateElement.classList.remove('hidden');
    }
  }

  /**
   * Hide empty state
   * @private
   */
  #hideEmptyState() {
    if (this.#emptyStateElement) {
      this.#emptyStateElement.classList.add('hidden');
    }
  }

  /**
   * Show notification toast
   * @param {string} message - Notification message
   * @param {string} type - Notification type (success, error, info)
   */
  showNotification(message, type = 'info') {
    if (!this.#toastContainer) {
      return;
    }

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <p class="toast__message">${this.#escapeHtml(message)}</p>
      <button class="toast__close">×</button>
    `;

    this.#toastContainer.appendChild(toast);

    // Auto remove after 5 seconds
    const timeoutId = setTimeout(() => {
      this.#removeToast(toast);
    }, 5000);

    // Manual close
    const closeButton = toast.querySelector('.toast__close');
    closeButton.addEventListener('click', () => {
      clearTimeout(timeoutId);
      this.#removeToast(toast);
    });
  }

  /**
   * Remove toast notification
   * @private
   */
  #removeToast(toast) {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => {
      toast.remove();
    }, 200);
  }

  /**
   * Format date for display
   * @private
   */
  #formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) {
      return 'Just now';
    }
    if (diffMins < 60) {
      return `${diffMins} min ago`;
    }
    if (diffHours < 24) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    }
    if (diffDays < 7) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    }

    return date.toLocaleDateString();
  }

  /**
   * Escape HTML to prevent XSS
   * @private
   */
  #escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
