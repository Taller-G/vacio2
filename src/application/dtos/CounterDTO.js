/**
 * Counter DTOs
 *
 * Input/output contracts for counter use cases.
 */

/**
 * DTO for requesting an arithmetic operation on the counter
 */
export class CounterOperationDTO {
  /**
   * @param {Object} params
   * @param {'add'|'subtract'|'multiply'|'divide'} params.operation - The operation to perform
   * @param {number} params.operand - The operand to apply
   */
  constructor({ operation, operand }) {
    this.operation = operation;
    this.operand = operand;
  }
}

/**
 * DTO representing the current counter state returned to the interface layer
 */
export class CounterResultDTO {
  /**
   * @param {Object} params
   * @param {number} params.value - The current counter value
   */
  constructor({ value }) {
    this.value = value;
  }
}
