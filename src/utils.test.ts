import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  isValidInput,
  extractNumericOnly,
  isValidLength,
  hasMinimumDigits,
  extractPrefix,
} from './utils';

describe('Utils', () => {
  /**
   * Feature: iranian-bank-detector-npm, Property 1: Input Cleaning Consistency
   * Validates: Requirements 1.3, 2.5, 7.5
   * 
   * For any card number string containing non-digit characters (spaces, dashes, letters),
   * the detection result SHALL be identical to the result of the same card number with only digits.
   */
  describe('Property 1: Input Cleaning Consistency', () => {
    it('should preserve all digits from input', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789')),
          (digits) => {
            const result = extractNumericOnly(digits);
            expect(result).toBe(digits);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should remove all non-digit characters', () => {
      fc.assert(
        fc.property(
          fc.tuple(
            fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 1 }),
            fc.stringOf(fc.constantFrom(...' -/().abcdefghijklmnopqrstuvwxyz'))
          ),
          ([digits, nonDigits]) => {
            // Mix digits with non-digits
            const mixed = digits.split('').map((d, i) => 
              i < nonDigits.length ? d + nonDigits[i] : d
            ).join('');
            
            const result = extractNumericOnly(mixed);
            expect(result).toBe(digits);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should handle card numbers with spaces consistently', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 16, maxLength: 16 }),
          (cardNumber) => {
            const withSpaces = cardNumber.match(/.{1,4}/g)?.join(' ') ?? cardNumber;
            expect(extractNumericOnly(withSpaces)).toBe(cardNumber);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should handle card numbers with dashes consistently', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 16, maxLength: 16 }),
          (cardNumber) => {
            const withDashes = cardNumber.match(/.{1,4}/g)?.join('-') ?? cardNumber;
            expect(extractNumericOnly(withDashes)).toBe(cardNumber);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  /**
   * Feature: iranian-bank-detector-npm, Property 10: Type Guard Safety
   * Validates: Requirements 7.1, 7.2, 7.6
   * 
   * For any input that is not a string or number (including null, undefined, objects, arrays),
   * all detection and validation functions SHALL return undefined or false without throwing an error.
   */
  describe('Property 10: Type Guard Safety', () => {
    it('should return false for non-string/number inputs', () => {
      // These should all return false
      expect(isValidInput(null)).toBe(false);
      expect(isValidInput(undefined)).toBe(false);
      expect(isValidInput({})).toBe(false);
      expect(isValidInput([])).toBe(false);
      expect(isValidInput({ cardNumber: '1234' })).toBe(false);
      expect(isValidInput([1, 2, 3])).toBe(false);
      expect(isValidInput(() => {})).toBe(false);
      expect(isValidInput(Symbol('test'))).toBe(false);
      expect(isValidInput(true)).toBe(false);
      expect(isValidInput(false)).toBe(false);
      
      // NaN is technically a number type, so isValidInput returns true
      // but extractNumericOnly handles it properly
      expect(isValidInput(NaN)).toBe(true);
      expect(extractNumericOnly(NaN)).toBe('');
    });

    it('should return empty string for invalid inputs to extractNumericOnly', () => {
      fc.assert(
        fc.property(
          fc.oneof(
            fc.constant(null),
            fc.constant(undefined),
            fc.object(),
            fc.array(fc.anything())
          ),
          (input) => {
            const result = extractNumericOnly(input as unknown as string);
            expect(result).toBe('');
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return true for valid string inputs', () => {
      fc.assert(
        fc.property(fc.string(), (input) => {
          expect(isValidInput(input)).toBe(true);
          return true;
        }),
        { numRuns: 100 }
      );
    });

    it('should return true for valid number inputs', () => {
      fc.assert(
        fc.property(fc.integer(), (input) => {
          expect(isValidInput(input)).toBe(true);
          return true;
        }),
        { numRuns: 100 }
      );
    });
  });

  describe('isValidLength', () => {
    it('should return true for 16-digit strings', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 16, maxLength: 16 }),
          (cardNumber) => {
            expect(isValidLength(cardNumber)).toBe(true);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return false for non-16-digit strings', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 0, maxLength: 15 }),
          (cardNumber) => {
            expect(isValidLength(cardNumber)).toBe(false);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('hasMinimumDigits', () => {
    it('should return true for strings with 6+ digits', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 6 }),
          (cardNumber) => {
            expect(hasMinimumDigits(cardNumber)).toBe(true);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return false for strings with fewer than 6 digits', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 0, maxLength: 5 }),
          (cardNumber) => {
            expect(hasMinimumDigits(cardNumber)).toBe(false);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('extractPrefix', () => {
    it('should extract first 6 digits as number', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 6, maxLength: 16 }),
          (cardNumber) => {
            const prefix = extractPrefix(cardNumber);
            expect(prefix).toBe(parseInt(cardNumber.substring(0, 6), 10));
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return undefined for short inputs', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 0, maxLength: 5 }),
          (cardNumber) => {
            expect(extractPrefix(cardNumber)).toBeUndefined();
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
