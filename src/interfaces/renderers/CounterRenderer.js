/**
 * CounterRenderer
 *
 * Handles DOM updates for the counter section.
 */

export class CounterRenderer {
  #valueElement;

  constructor() {
    this.#valueElement = document.getElementById('counterValue');
  }

  /**
   * Update the displayed counter value
   * @param {number} value
   */
  renderValue(value) {
    if (!this.#valueElement) {
      return;
    }
    this.#valueElement.textContent = value;
  }
}
