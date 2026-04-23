/**
 * GetCounter Use Case
 *
 * Loads the persisted counter value and returns it as a DTO.
 * If no value has been saved yet, defaults to 0.
 */

import { Counter } from '../../domain/entities/Counter.js';
import { CounterResultDTO } from '../dtos/CounterDTO.js';

export class GetCounter {
  #counterRepository;

  /**
   * @param {import('../../domain/repositories/ICounterRepository.js').ICounterRepository} counterRepository
   */
  constructor(counterRepository) {
    this.#counterRepository = counterRepository;
  }

  /**
   * Execute the use case
   * @returns {Promise<CounterResultDTO>}
   */
  async execute() {
    const storedValue = await this.#counterRepository.load();
    const counter = new Counter(storedValue);
    return new CounterResultDTO({ value: counter.value });
  }
}
