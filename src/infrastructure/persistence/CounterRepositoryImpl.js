/**
 * CounterRepositoryImpl
 *
 * Persists the counter value directly in localStorage under the key
 * "contador_valor", independent of the task storage key.
 */

import { ICounterRepository } from '../../domain/repositories/ICounterRepository.js';

const COUNTER_STORAGE_KEY = 'contador_valor';

export class CounterRepositoryImpl extends ICounterRepository {
  /**
   * Load the counter value from localStorage.
   * Returns 0 if the key does not exist or the stored value is invalid.
   * @returns {Promise<number>}
   */
  async load() {
    try {
      const raw = localStorage.getItem(COUNTER_STORAGE_KEY);
      if (raw === null) {
        return 0;
      }
      const parsed = Number(raw);
      return isFinite(parsed) ? parsed : 0;
    } catch {
      return 0;
    }
  }

  /**
   * Save the counter value to localStorage.
   * @param {number} value
   * @returns {Promise<void>}
   */
  async save(value) {
    try {
      localStorage.setItem(COUNTER_STORAGE_KEY, String(value));
    } catch (error) {
      throw new Error(`Failed to persist counter value: ${error.message}`);
    }
  }
}
