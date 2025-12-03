import type { CardInput, ValidationResult } from './types';
import { extractNumericOnly, isValidInput, isValidLength } from './utils';
import { detectBank } from './detector';

/**
 * Validate card number using Luhn algorithm (ISO/IEC 7812)
 * @param cardNumber - Card number to validate
 * @returns True if valid Luhn checksum
 */
export function validateLuhn(cardNumber: CardInput): boolean {
  if (!isValidInput(cardNumber)) {
    return false;
  }

  const cleaned = extractNumericOnly(cardNumber);
  
  if (cleaned.length === 0) {
    return false;
  }

  let sum = 0;
  let isEven = false;

  // Process from right to left
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Comprehensive card validation
 * @param cardNumber - Card number to validate
 * @returns Detailed validation result
 */
export function validateCard(cardNumber: CardInput): ValidationResult {
  if (!isValidInput(cardNumber)) {
    return {
      isValid: false,
      isLuhnValid: false,
      isLengthValid: false,
      bank: undefined,
    };
  }

  const cleaned = extractNumericOnly(cardNumber);
  const isLengthValid = isValidLength(cleaned);
  const isLuhnValid = validateLuhn(cleaned);
  const bank = detectBank(cleaned);

  return {
    isValid: isLengthValid && isLuhnValid,
    isLuhnValid,
    isLengthValid,
    bank,
  };
}

/**
 * Check if card number is valid (length + Luhn)
 * @param cardNumber - Card number to check
 * @returns True if valid
 */
export function isValidCard(cardNumber: CardInput): boolean {
  if (!isValidInput(cardNumber)) {
    return false;
  }

  const cleaned = extractNumericOnly(cardNumber);
  return isValidLength(cleaned) && validateLuhn(cleaned);
}
