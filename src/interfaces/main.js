/**
 * Main Application Entry Point
 * 
 * Bootstraps the application by wiring up dependencies
 * and initializing the controller.
 * 
 * This is where dependency injection happens manually.
 */

// Infrastructure
import { LocalStorageAdapter } from '../infrastructure/persistence/LocalStorageAdapter.js';
import { TaskRepositoryImpl } from '../infrastructure/persistence/TaskRepositoryImpl.js';
import { CounterRepositoryImpl } from '../infrastructure/persistence/CounterRepositoryImpl.js';

// Application
import { CreateTask } from '../application/use-cases/CreateTask.js';
import { GetAllTasks } from '../application/use-cases/GetAllTasks.js';
import { UpdateTaskStatus } from '../application/use-cases/UpdateTaskStatus.js';
import { DeleteTask } from '../application/use-cases/DeleteTask.js';
import { GetCounter } from '../application/use-cases/GetCounter.js';
import { ExecuteCounterOperation } from '../application/use-cases/ExecuteCounterOperation.js';

// Interfaces
import { TaskController } from './controllers/TaskController.js';
import { TaskRenderer } from './renderers/TaskRenderer.js';
import { CounterController } from './controllers/CounterController.js';
import { CounterRenderer } from './renderers/CounterRenderer.js';

/**
 * Bootstrap the application
 */
async function bootstrap() {
  try {
    // Infrastructure layer - create concrete implementations
    const storageAdapter = new LocalStorageAdapter();
    const taskRepository = new TaskRepositoryImpl(storageAdapter);

    // Application layer - create use cases with injected dependencies
    const createTaskUseCase = new CreateTask(taskRepository);
    const getAllTasksUseCase = new GetAllTasks(taskRepository);
    const updateTaskStatusUseCase = new UpdateTaskStatus(taskRepository);
    const deleteTaskUseCase = new DeleteTask(taskRepository);

    // Interfaces layer - create renderer and controller
    const taskRenderer = new TaskRenderer();
    const taskController = new TaskController({
      createTaskUseCase,
      getAllTasksUseCase,
      updateTaskStatusUseCase,
      deleteTaskUseCase,
      taskRenderer,
    });

    // Counter — infrastructure
    const counterRepository = new CounterRepositoryImpl();

    // Counter — application
    const getCounterUseCase = new GetCounter(counterRepository);
    const executeCounterOperationUseCase = new ExecuteCounterOperation(counterRepository);

    // Counter — interfaces
    const counterRenderer = new CounterRenderer();
    const counterController = new CounterController({
      getCounterUseCase,
      executeCounterOperationUseCase,
      counterRenderer,
    });

    // Initialize the application
    await taskController.initialize();
    await counterController.initialize();

    // Log success (only in development)
    if (isDevelopment()) {
      // eslint-disable-next-line no-console
      console.log('✅ Application initialized successfully');
      // eslint-disable-next-line no-console
      console.log('Clean Architecture layers active:');
      // eslint-disable-next-line no-console
      console.log('  - Domain: Task, TaskStatus, Priority, ITaskRepository, TaskValidator');
      // eslint-disable-next-line no-console
      console.log('  - Application: CreateTask, GetAllTasks, UpdateTaskStatus, DeleteTask');
      // eslint-disable-next-line no-console
      console.log('  - Infrastructure: TaskRepositoryImpl, LocalStorageAdapter');
      // eslint-disable-next-line no-console
      console.log('  - Interfaces: TaskController, TaskRenderer');
    }
  } catch (error) {
    handleBootstrapError(error);
  }
}

/**
 * Handle bootstrap errors
 */
function handleBootstrapError(error) {
  const message = `Failed to initialize application: ${error.message}`;
  
  // Show error to user
  const errorContainer = document.createElement('div');
  errorContainer.style.cssText = `
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: #fee2e2;
    color: #dc2626;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 9999;
    max-width: 90%;
  `;
  errorContainer.innerHTML = `
    <strong>Application Error</strong><br>
    ${escapeHtml(message)}
  `;
  document.body.appendChild(errorContainer);

  // Log to console
  // eslint-disable-next-line no-console
  console.error('Bootstrap error:', error);
}

/**
 * Check if running in development mode
 */
function isDevelopment() {
  return window.location.hostname === 'localhost' || 
         window.location.hostname === '127.0.0.1';
}

/**
 * Escape HTML
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

// Export for potential testing
export { bootstrap };
