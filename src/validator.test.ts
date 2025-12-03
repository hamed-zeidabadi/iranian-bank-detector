import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { validateLuhn, validateCard, isValidCard } from './validator';

/**
 * Generate a valid Luhn number
 * Takes a partial number and calculates the check digit
 */
function generateValidLuhn(partial: string): string {
  let sum = 0;
  let isEven = true; // Start with true because we'll add check digit at end

  for (let i = partial.length - 1; i >= 0; i--) {
    let digit = parseInt(partial[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  const checkDigit = (10 - (sum % 10)) % 10;
  return partial + checkDigit;
}

/**
 * Generate an invalid Luhn number by modifying a valid one
 */
function makeInvalidLuhn(validNumber: string): string {
  const lastDigit = parseInt(validNumber[validNumber.length - 1], 10);
  const newLastDigit = (lastDigit + 1) % 10;
  return validNumber.slice(0, -1) + newLastDigit;
}

describe('Validator', () => {
  /**
   * Feature: iranian-bank-detector-npm, Property 5: Luhn Validation Correctness
   * Validates: Requirements 2.1, 2.2, 2.4
   * 
   * For any 16-digit number that satisfies the Luhn algorithm, the validateLuhn
   * function SHALL return true. Conversely, for any 16-digit number that does
   * not satisfy Luhn, it SHALL return false.
   */
  describe('Property 5: Luhn Validation Correctness', () => {
    it('should return true for valid Luhn numbers', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 15, maxLength: 15 }),
          (partial) => {
            const validNumber = generateValidLuhn(partial);
            expect(validateLuhn(validNumber)).toBe(true);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return false for invalid Luhn numbers', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 15, maxLength: 15 }),
          (partial) => {
            const validNumber = generateValidLuhn(partial);
            const invalidNumber = makeInvalidLuhn(validNumber);
            expect(validateLuhn(invalidNumber)).toBe(false);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should validate known valid card numbers', () => {
      // Known valid test card numbers
      const validCards = [
        '4532015112830366', // Visa test
        '5425233430109903', // Mastercard test
      ];

      for (const card of validCards) {
        expect(validateLuhn(card)).toBe(true);
      }
    });
  });

  describe('validateCard', () => {
    it('should return complete validation result', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 15, maxLength: 15 }),
          (partial) => {
            const validNumber = generateValidLuhn(partial);
            const result = validateCard(validNumber);
            
            expect(result.isLengthValid).toBe(true);
            expect(result.isLuhnValid).toBe(true);
            expect(result.isValid).toBe(true);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return false for short numbers', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 1, maxLength: 14 }),
          (shortNumber) => {
            const result = validateCard(shortNumber);
            expect(result.isLengthValid).toBe(false);
            expect(result.isValid).toBe(false);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should handle invalid inputs gracefully', () => {
      const result = validateCard(null);
      expect(result.isValid).toBe(false);
      expect(result.isLuhnValid).toBe(false);
      expect(result.isLengthValid).toBe(false);
      expect(result.bank).toBeUndefined();
    });
  });

  describe('isValidCard', () => {
    it('should return true for valid 16-digit Luhn numbers', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 15, maxLength: 15 }),
          (partial) => {
            const validNumber = generateValidLuhn(partial);
            expect(isValidCard(validNumber)).toBe(true);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return false for invalid inputs', () => {
      expect(isValidCard(null)).toBe(false);
      expect(isValidCard(undefined)).toBe(false);
      expect(isValidCard('')).toBe(false);
      expect(isValidCard('123')).toBe(false);
    });
  });
});
