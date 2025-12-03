import type { CardInput } from './types';

/**
 * Type guard to check if input is valid card input
 * @param input - Any input value
 * @returns True if input is string or number
 */
export function isValidInput(input: unknown): input is string | number {
  return typeof input === 'string' || typeof input === 'number';
}

/**
 * Extract only numeric characters from input
 * @param input - Any input value
 * @returns Clean numeric string, empty string for invalid input
 */
export function extractNumericOnly(input: CardInput): string {
  if (!isValidInput(input)) {
    return '';
  }
  return String(input).replace(/\D/g, '');
}

/**
 * Validate card number length
 * @param cardNumber - Cleaned card number string
 * @returns True if length is 16
 */
export function isValidLength(cardNumber: string): boolean {
  return cardNumber.length === 16;
}

/**
 * Check if input has minimum required digits for bank detection
 * @param cardNumber - Cleaned card number string
 * @returns True if has at least 6 digits
 */
export function hasMinimumDigits(cardNumber: string): boolean {
  return cardNumber.length >= 6;
}

/**
 * Extract the 6-digit prefix from a card number
 * @param cardNumber - Cleaned card number string
 * @returns 6-digit prefix as number, or undefined if not enough digits
 */
export function extractPrefix(cardNumber: string): number | undefined {
  if (!hasMinimumDigits(cardNumber)) {
    return undefined;
  }
  return parseInt(cardNumber.substring(0, 6), 10);
}
