import type { CardInput, FormatOptions } from './types';
import { extractNumericOnly, isValidInput } from './utils';

/**
 * Format card number with custom options
 * @param cardNumber - Card number to format
 * @param options - Format options
 * @returns Formatted string
 */
export function formatCard(cardNumber: CardInput, options: FormatOptions = {}): string {
  if (!isValidInput(cardNumber)) {
    return '';
  }

  const cleaned = extractNumericOnly(cardNumber);
  
  if (cleaned.length === 0) {
    return '';
  }

  const { separator = ' ', groupSize = 4 } = options;
  
  const groups: string[] = [];
  for (let i = 0; i < cleaned.length; i += groupSize) {
    groups.push(cleaned.slice(i, i + groupSize));
  }
  
  return groups.join(separator);
}

/**
 * Format card number with spaces
 * @param cardNumber - Card number to format
 * @returns Formatted string (e.g., "6037 9971 1234 5678")
 */
export function formatWithSpaces(cardNumber: CardInput): string {
  return formatCard(cardNumber, { separator: ' ' });
}

/**
 * Format card number with dashes
 * @param cardNumber - Card number to format
 * @returns Formatted string (e.g., "6037-9971-1234-5678")
 */
export function formatWithDashes(cardNumber: CardInput): string {
  return formatCard(cardNumber, { separator: '-' });
}

/**
 * Mask card number for security (show first 6 and last 4)
 * @param cardNumber - Card number to mask
 * @returns Masked string (e.g., "6037 99** **** 5678")
 */
export function maskCard(cardNumber: CardInput): string {
  if (!isValidInput(cardNumber)) {
    return '';
  }

  const cleaned = extractNumericOnly(cardNumber);
  
  if (cleaned.length < 10) {
    return formatWithSpaces(cleaned);
  }

  const first6 = cleaned.slice(0, 6);
  const last4 = cleaned.slice(-4);
  const middleLength = cleaned.length - 10;
  const masked = '*'.repeat(middleLength);
  
  // Build the full masked string and format it
  const full = first6 + masked + last4;
  
  // Format with spaces, keeping asterisks
  const groups: string[] = [];
  for (let i = 0; i < full.length; i += 4) {
    groups.push(full.slice(i, i + 4));
  }
  
  return groups.join(' ');
}
