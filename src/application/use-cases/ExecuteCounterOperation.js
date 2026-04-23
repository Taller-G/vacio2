/**
 * ExecuteCounterOperation Use Case
 *
 * Applies an arithmetic operation to the current counter value,
 * persists the result, and returns the new state.
 */

import { Counter } from '../../domain/entities/Counter.js';
import { CounterResultDTO } from '../dtos/CounterDTO.js';

export class ExecuteCounterOperation {
  #counterRepository;

  /**
   * @param {import('../../domain/repositories/ICounterRepository.js').ICounterRepository} counterRepository
   */
  constructor(counterRepository) {
    this.#counterRepository = counterRepository;
  }

  /**
   * Execute the use case
   * @param {import('../dtos/CounterDTO.js').CounterOperationDTO} dto
   * @returns {Promise<CounterResultDTO>}
   */
  async execute(dto) {
    const storedValue = await this.#counterRepository.load();
    let counter = new Counter(storedValue);

    switch (dto.operation) {
      case 'add':
        counter = counter.add(dto.operand);
        break;
      case 'subtract':
        counter = counter.subtract(dto.operand);
        break;
      case 'multiply':
        counter = counter.multiply(dto.operand);
        break;
      case 'divide':
        counter = counter.divide(dto.operand);
        break;
      default:
        throw new Error(`Unknown operation: ${dto.operation}`);
    }

    await this.#counterRepository.save(counter.value);
    return new CounterResultDTO({ value: counter.value });
  }
}
