/**
 * Counter Entity
 *
 * Represents the counter in the domain model.
 * Enforces business rules for arithmetic operations.
 */

export class Counter {
  #value;

  constructor(value = 0) {
    this.#validateValue(value);
    this.#value = value;
  }

  get value() {
    return this.#value;
  }

  /**
   * Add an operand to the current value
   * @param {number} operand
   * @returns {Counter} New Counter instance with the result
   */
  add(operand) {
    this.#validateOperand(operand);
    return new Counter(this.#value + operand);
  }

  /**
   * Subtract an operand from the current value
   * @param {number} operand
   * @returns {Counter} New Counter instance with the result
   */
  subtract(operand) {
    this.#validateOperand(operand);
    return new Counter(this.#value - operand);
  }

  /**
   * Multiply the current value by an operand
   * @param {number} operand
   * @returns {Counter} New Counter instance with the result
   */
  multiply(operand) {
    this.#validateOperand(operand);
    return new Counter(this.#value * operand);
  }

  /**
   * Divide the current value by an operand
   * @param {number} operand
   * @returns {Counter} New Counter instance with the result
   */
  divide(operand) {
    this.#validateOperand(operand);
    if (operand === 0) {
      throw new Error('Division by zero is not allowed');
    }
    return new Counter(this.#value / operand);
  }

  /**
   * Reset the counter to zero
   * @returns {Counter} New Counter instance with value 0
   */
  reset() {
    return new Counter(0);
  }

  // Private validation methods

  #validateValue(value) {
    if (typeof value !== 'number' || !isFinite(value)) {
      throw new Error('Counter value must be a finite number');
    }
  }

  #validateOperand(operand) {
    if (typeof operand !== 'number' || !isFinite(operand)) {
      throw new Error('Operand must be a finite number');
    }
  }

  equals(other) {
    if (!other || !(other instanceof Counter)) {
      return false;
    }
    return this.#value === other.value;
  }
}
