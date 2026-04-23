/**
 * CounterController
 *
 * Handles user interactions for the counter section and orchestrates
 * use case execution. Delegates rendering to CounterRenderer.
 */

import { CounterOperationDTO } from '../../application/dtos/CounterDTO.js';

export class CounterController {
  #getCounterUseCase;
  #executeCounterOperationUseCase;
  #counterRenderer;

  /**
   * @param {Object} deps
   * @param {import('../../application/use-cases/GetCounter.js').GetCounter} deps.getCounterUseCase
   * @param {import('../../application/use-cases/ExecuteCounterOperation.js').ExecuteCounterOperation} deps.executeCounterOperationUseCase
   * @param {import('../renderers/CounterRenderer.js').CounterRenderer} deps.counterRenderer
   */
  constructor({ getCounterUseCase, executeCounterOperationUseCase, counterRenderer }) {
    this.#getCounterUseCase = getCounterUseCase;
    this.#executeCounterOperationUseCase = executeCounterOperationUseCase;
    this.#counterRenderer = counterRenderer;
  }

  /**
   * Initialize the counter: load persisted value and attach UI listeners
   */
  async initialize() {
    const result = await this.#getCounterUseCase.execute();
    this.#counterRenderer.renderValue(result.value);
    this.#setupEventListeners();
  }

  /**
   * Apply an arithmetic operation using the operand from the input field
   * @param {'add'|'subtract'|'multiply'|'divide'} operation
   * @private
   */
  async #applyOperation(operation) {
    const operandInput = document.getElementById('counterOperand');
    const operand = operandInput ? Number(operandInput.value) : NaN;

    if (!isFinite(operand)) {
      return;
    }

    try {
      const dto = new CounterOperationDTO({ operation, operand });
      const result = await this.#executeCounterOperationUseCase.execute(dto);
      this.#counterRenderer.renderValue(result.value);
    } catch {
      // Swallow domain errors (e.g. division by zero) — UI stays unchanged
    }
  }

  /**
   * Attach click listeners to the four operation buttons
   * @private
   */
  #setupEventListeners() {
    const operations = ['add', 'subtract', 'multiply', 'divide'];

    operations.forEach((operation) => {
      const button = document.getElementById(`counter-${operation}`);
      if (button) {
        button.addEventListener('click', () => this.#applyOperation(operation));
      }
    });
  }
}
