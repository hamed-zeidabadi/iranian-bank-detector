import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  formatCard,
  formatWithSpaces,
  formatWithDashes,
  maskCard,
} from './formatter';

describe('Formatter', () => {
  /**
   * Feature: iranian-bank-detector-npm, Property 6: Format Round-Trip
   * Validates: Requirements 3.4
   * 
   * For any card number, formatting it and then removing the separator characters
   * SHALL produce the original numeric digits in the same order.
   */
  describe('Property 6: Format Round-Trip', () => {
    it('should preserve digits after formatting with spaces', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 1, maxLength: 20 }),
          (digits) => {
            const formatted = formatWithSpaces(digits);
            const restored = formatted.replace(/\s/g, '');
            expect(restored).toBe(digits);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should preserve digits after formatting with dashes', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 1, maxLength: 20 }),
          (digits) => {
            const formatted = formatWithDashes(digits);
            const restored = formatted.replace(/-/g, '');
            expect(restored).toBe(digits);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should preserve digits with custom separator', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 1, maxLength: 20 }),
          fc.constantFrom('.', '/', '|', ':'),
          (digits, separator) => {
            const formatted = formatCard(digits, { separator });
            const restored = formatted.split(separator).join('');
            expect(restored).toBe(digits);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  /**
   * Feature: iranian-bank-detector-npm, Property 7: Format Structure
   * Validates: Requirements 3.1, 3.2
   * 
   * For any 16-digit card number, formatting with spaces SHALL produce exactly
   * 4 groups of 4 digits separated by the specified separator.
   */
  describe('Property 7: Format Structure', () => {
    it('should produce 4 groups of 4 digits for 16-digit numbers', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 16, maxLength: 16 }),
          (cardNumber) => {
            const formatted = formatWithSpaces(cardNumber);
            const groups = formatted.split(' ');
            
            expect(groups.length).toBe(4);
            for (const group of groups) {
              expect(group.length).toBe(4);
              expect(/^\d{4}$/.test(group)).toBe(true);
            }
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should produce correct groups with dashes', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 16, maxLength: 16 }),
          (cardNumber) => {
            const formatted = formatWithDashes(cardNumber);
            const groups = formatted.split('-');
            
            expect(groups.length).toBe(4);
            for (const group of groups) {
              expect(group.length).toBe(4);
            }
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should handle partial card numbers without padding', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 1, maxLength: 15 }),
          (partialCard) => {
            const formatted = formatWithSpaces(partialCard);
            const totalDigits = formatted.replace(/\s/g, '').length;
            expect(totalDigits).toBe(partialCard.length);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('formatCard', () => {
    it('should return empty string for invalid inputs', () => {
      expect(formatCard(null)).toBe('');
      expect(formatCard(undefined)).toBe('');
      expect(formatCard('')).toBe('');
    });

    it('should handle custom group sizes', () => {
      expect(formatCard('1234567890', { groupSize: 2 })).toBe('12 34 56 78 90');
      expect(formatCard('1234567890', { groupSize: 5 })).toBe('12345 67890');
    });
  });

  describe('maskCard', () => {
    it('should mask middle digits for 16-digit cards', () => {
      const masked = maskCard('6037991234567890');
      // First 6 digits: 603799, Last 4 digits: 7890, Middle 6 masked: ******
      expect(masked).toBe('6037 99** **** 7890');
    });

    it('should preserve first 6 and last 4 digits', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 16, maxLength: 16 }),
          (cardNumber) => {
            const masked = maskCard(cardNumber);
            const unformatted = masked.replace(/\s/g, '');
            
            expect(unformatted.slice(0, 6)).toBe(cardNumber.slice(0, 6));
            expect(unformatted.slice(-4)).toBe(cardNumber.slice(-4));
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return formatted card for short inputs', () => {
      expect(maskCard('123456789')).toBe('1234 5678 9');
    });

    it('should return empty string for invalid inputs', () => {
      expect(maskCard(null)).toBe('');
      expect(maskCard(undefined)).toBe('');
    });
  });
});
