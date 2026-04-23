/**
 * StorageConfig
 * 
 * Configuration for storage adapters.
 * Environment-specific settings live here.
 */

export class StorageConfig {
  static STORAGE_KEY = 'testeo_nuevo_tasks';
  static STORAGE_VERSION = '1.0';

  static getStorageKey() {
    return this.STORAGE_KEY;
  }

  static getStorageVersion() {
    return this.STORAGE_VERSION;
  }

  static isLocalStorageAvailable() {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  }
}
