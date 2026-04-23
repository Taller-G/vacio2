/**
 * Priority Value Object
 * 
 * Represents the priority level of a task.
 * Immutable and validated.
 */

export class Priority {
  static LOW = 'LOW';
  static MEDIUM = 'MEDIUM';
  static HIGH = 'HIGH';

  #value;
  #weight;

  constructor(value) {
    if (!Priority.isValidPriority(value)) {
      throw new Error(`Invalid priority: ${value}`);
    }
    this.#value = value;
    this.#weight = this.#calculateWeight(value);
  }

  static isValidPriority(value) {
    return [Priority.LOW, Priority.MEDIUM, Priority.HIGH].includes(value);
  }

  static low() {
    return new Priority(Priority.LOW);
  }

  static medium() {
    return new Priority(Priority.MEDIUM);
  }

  static high() {
    return new Priority(Priority.HIGH);
  }

  get value() {
    return this.#value;
  }

  get weight() {
    return this.#weight;
  }

  isLow() {
    return this.#value === Priority.LOW;
  }

  isMedium() {
    return this.#value === Priority.MEDIUM;
  }

  isHigh() {
    return this.#value === Priority.HIGH;
  }

  isValid() {
    return Priority.isValidPriority(this.#value);
  }

  // Compare priorities
  isHigherThan(other) {
    if (!other || !(other instanceof Priority)) {
      return false;
    }
    return this.#weight > other.weight;
  }

  isLowerThan(other) {
    if (!other || !(other instanceof Priority)) {
      return false;
    }
    return this.#weight < other.weight;
  }

  // Value object equality
  equals(other) {
    if (!other || !(other instanceof Priority)) {
      return false;
    }
    return this.#value === other.value;
  }

  toString() {
    return this.#value;
  }

  getDisplayName() {
    switch (this.#value) {
      case Priority.LOW:
        return 'Low';
      case Priority.MEDIUM:
        return 'Medium';
      case Priority.HIGH:
        return 'High';
      default:
        return this.#value;
    }
  }

  #calculateWeight(value) {
    switch (value) {
      case Priority.LOW:
        return 1;
      case Priority.MEDIUM:
        return 2;
      case Priority.HIGH:
        return 3;
      default:
        return 0;
    }
  }
}
