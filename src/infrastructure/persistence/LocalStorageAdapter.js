/**
 * LocalStorageAdapter
 * 
 * Wraps browser localStorage with error handling and type safety.
 * Provides a clean interface for storage operations.
 */

import { StorageConfig } from '../config/StorageConfig.js';

export class LocalStorageAdapter {
  #storageKey;

  constructor() {
    this.#storageKey = StorageConfig.getStorageKey();
    
    if (!StorageConfig.isLocalStorageAvailable()) {
      throw new Error('localStorage is not available');
    }
  }

  /**
   * Get all items from storage
   * @returns {Object} Parsed storage object
   */
  getAll() {
    try {
      const data = localStorage.getItem(this.#storageKey);
      if (!data) {
        return this.#getEmptyStorage();
      }
      return JSON.parse(data);
    } catch (error) {
      return this.#getEmptyStorage();
    }
  }

  /**
   * Save all items to storage
   * @param {Object} data - Data to save
   */
  saveAll(data) {
    try {
      const jsonData = JSON.stringify(data);
      localStorage.setItem(this.#storageKey, jsonData);
    } catch (error) {
      throw new Error(`Failed to save to localStorage: ${error.message}`);
    }
  }

  /**
   * Clear all data from storage
   */
  clear() {
    try {
      localStorage.removeItem(this.#storageKey);
    } catch (error) {
      throw new Error(`Failed to clear localStorage: ${error.message}`);
    }
  }

  /**
   * Get a single item by key
   * @param {string} key - Item key
   * @returns {*} Item value or null
   */
  getItem(key) {
    const data = this.getAll();
    return data.items && data.items[key] ? data.items[key] : null;
  }

  /**
   * Set a single item
   * @param {string} key - Item key
   * @param {*} value - Item value
   */
  setItem(key, value) {
    const data = this.getAll();
    if (!data.items) {
      data.items = {};
    }
    data.items[key] = value;
    this.saveAll(data);
  }

  /**
   * Remove a single item
   * @param {string} key - Item key
   */
  removeItem(key) {
    const data = this.getAll();
    if (data.items && data.items[key]) {
      delete data.items[key];
      this.saveAll(data);
    }
  }

  /**
   * Get all items as array
   * @returns {Array} Array of items
   */
  getAllItems() {
    const data = this.getAll();
    return data.items ? Object.values(data.items) : [];
  }

  /**
   * Get empty storage structure
   * @private
   */
  #getEmptyStorage() {
    return {
      version: StorageConfig.getStorageVersion(),
      items: {},
      metadata: {
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    };
  }
}
