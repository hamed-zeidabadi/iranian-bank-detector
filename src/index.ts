/**
 * Iranian Bank Detector
 * Detect Iranian banks from card numbers with Luhn validation and formatting
 * 
 * @packageDocumentation
 */

// Export all types
export type {
  BankInfo,
  ValidationResult,
  FormatOptions,
  CardInput,
} from './types';

// Export bank data
export {
  IRANIAN_BANKS,
  BANK_MAP,
  PREFIX_SET,
  PREFIX_MAP,
} from './banks';

// Export utility functions
export {
  isValidInput,
  extractNumericOnly,
  isValidLength,
  hasMinimumDigits,
  extractPrefix,
} from './utils';

// Export detector functions
export {
  detectBank,
  getBankName,
  getBankLogo,
  getBankColor,
  getAllBanks,
  getBankByName,
  getBankPrefixes,
} from './detector';

// Export validator functions
export {
  validateLuhn,
  validateCard,
  isValidCard,
} from './validator';

// Export formatter functions
export {
  formatCard,
  formatWithSpaces,
  formatWithDashes,
  maskCard,
} from './formatter';

// Default export
export { detectBank as default } from './detector';
