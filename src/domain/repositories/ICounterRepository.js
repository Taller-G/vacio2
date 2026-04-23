/**
 * ICounterRepository Interface
 *
 * Defines the contract for counter persistence operations.
 * This is an abstraction — implementations live in the infrastructure layer.
 */

export class ICounterRepository {
  /**
   * Load the persisted counter value
   * @returns {Promise<number>} The stored counter value, or 0 if not set
   */
  async load() {
    throw new Error('Method load() must be implemented');
  }

  /**
   * Persist the counter value
   * @param {number} value - The counter value to save
   * @returns {Promise<void>}
   */
  async save(value) {
    throw new Error('Method save() must be implemented');
  }
}
