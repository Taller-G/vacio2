/**
 * CounterController
 *
 * Handles user interactions for the counter widget.
 * Thin interfaces-layer controller — no business logic.
 */

export class CounterController {
  /** @type {number} */
  #count = 0;

  /** @type {HTMLOutputElement|null} */
  #display = null;

  /**
   * Initialize the controller: bind DOM elements and attach listeners.
   */
  initialize() {
    this.#display = document.getElementById('counterDisplay');
    const incrementBtn = document.getElementById('counterIncrement');
    const decrementBtn = document.getElementById('counterDecrement');

    if (!this.#display || !incrementBtn || !decrementBtn) {
      return;
    }

    incrementBtn.addEventListener('click', () => this.#increment());
    decrementBtn.addEventListener('click', () => this.#decrement());

    this.#render();
  }

  // ─── Private helpers ────────────────────────────────────────────────────────

  #increment() {
    this.#count += 1;
    this.#render();
  }

  #decrement() {
    this.#count -= 1;
    this.#render();
  }

  /**
   * Update the display element to reflect the current count.
   * @private
   */
  #render() {
    if (!this.#display) return;

    this.#display.textContent = String(this.#count);

    this.#display.classList.toggle('counter__display--positive', this.#count > 0);
    this.#display.classList.toggle('counter__display--negative', this.#count < 0);
  }
}
