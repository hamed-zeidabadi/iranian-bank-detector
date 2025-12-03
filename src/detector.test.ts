import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  detectBank,
  getBankName,
  getBankLogo,
  getBankColor,
  getAllBanks,
  getBankByName,
  getBankPrefixes,
} from './detector';
import { IRANIAN_BANKS, PREFIX_SET } from './banks';

describe('Detector', () => {
  describe('detectBank', () => {
    it('should detect known Iranian banks', () => {
      // Test with known prefixes
      expect(detectBank('6037991234567890')?.bankName).toBe('meli');
      expect(detectBank('6104331234567890')?.bankName).toBe('mellat');
      expect(detectBank('6219861234567890')?.bankName).toBe('saman');
    });

    it('should handle card numbers with spaces', () => {
      expect(detectBank('6037 9912 3456 7890')?.bankName).toBe('meli');
    });

    it('should handle card numbers with dashes', () => {
      expect(detectBank('6037-9912-3456-7890')?.bankName).toBe('meli');
    });

    it('should return undefined for invalid inputs', () => {
      expect(detectBank(null)).toBeUndefined();
      expect(detectBank(undefined)).toBeUndefined();
      expect(detectBank('')).toBeUndefined();
      expect(detectBank('12345')).toBeUndefined();
    });
  });

  /**
   * Feature: iranian-bank-detector-npm, Property 3: Unknown Prefix Handling
   * Validates: Requirements 1.4
   * 
   * For any card number whose first 6 digits do not match any known Iranian bank prefix,
   * the detectBank function SHALL return undefined.
   */
  describe('Property 3: Unknown Prefix Handling', () => {
    it('should return undefined for unknown prefixes', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 100000, max: 999999 }).filter(prefix => !PREFIX_SET.has(prefix)),
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 10, maxLength: 10 }),
          (prefix, rest) => {
            const cardNumber = String(prefix) + rest;
            expect(detectBank(cardNumber)).toBeUndefined();
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });


  /**
   * Feature: iranian-bank-detector-npm, Property 4: Short Input Handling
   * Validates: Requirements 1.2
   * 
   * For any input with fewer than 6 numeric digits, the detectBank function
   * SHALL return undefined without throwing an error.
   */
  describe('Property 4: Short Input Handling', () => {
    it('should return undefined for inputs with fewer than 6 digits', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 0, maxLength: 5 }),
          (shortInput) => {
            expect(detectBank(shortInput)).toBeUndefined();
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should handle mixed short inputs with non-digits', () => {
      fc.assert(
        fc.property(
          fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 0, maxLength: 3 }),
          fc.stringOf(fc.constantFrom(...' -abc'), { minLength: 0, maxLength: 5 }),
          (digits, nonDigits) => {
            const mixed = digits + nonDigits;
            expect(detectBank(mixed)).toBeUndefined();
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  /**
   * Feature: iranian-bank-detector-npm, Property 8: Bank Lookup Consistency
   * Validates: Requirements 4.2
   * 
   * For any bank name that exists in the bank list, getBankByName SHALL return
   * a valid BankInfo object, and that object's bankName field SHALL equal the queried name.
   */
  describe('Property 8: Bank Lookup Consistency', () => {
    it('should return correct bank for valid bank names', () => {
      const uniqueBankNames = [...new Set(IRANIAN_BANKS.map(b => b.bankName))];
      
      fc.assert(
        fc.property(
          fc.constantFrom(...uniqueBankNames),
          (bankName) => {
            const bank = getBankByName(bankName);
            expect(bank).toBeDefined();
            expect(bank?.bankName).toBe(bankName);
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return undefined for unknown bank names', () => {
      fc.assert(
        fc.property(
          fc.string().filter(s => !IRANIAN_BANKS.some(b => b.bankName === s.toLowerCase())),
          (unknownName) => {
            expect(getBankByName(unknownName)).toBeUndefined();
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  /**
   * Feature: iranian-bank-detector-npm, Property 9: Prefix Lookup Completeness
   * Validates: Requirements 4.3
   * 
   * For any bank name, getBankPrefixes SHALL return an array where each prefix,
   * when used to detect a bank, returns the same bank name.
   */
  describe('Property 9: Prefix Lookup Completeness', () => {
    it('should return prefixes that detect back to the same bank', () => {
      const uniqueBankNames = [...new Set(IRANIAN_BANKS.map(b => b.bankName))];
      
      fc.assert(
        fc.property(
          fc.constantFrom(...uniqueBankNames),
          (bankName) => {
            const prefixes = getBankPrefixes(bankName);
            expect(prefixes.length).toBeGreaterThan(0);
            
            for (const prefix of prefixes) {
              const cardNumber = String(prefix) + '0000000000';
              const detectedBank = detectBank(cardNumber);
              expect(detectedBank?.bankName).toBe(bankName);
            }
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('Helper functions', () => {
    it('getBankName should return Persian name', () => {
      expect(getBankName('6037991234567890')).toBe('بانک ملی ایران');
    });

    it('getBankLogo should return logo path', () => {
      expect(getBankLogo('6037991234567890')).toBe('/images/BankLogo/meli.svg');
    });

    it('getBankColor should return color', () => {
      expect(getBankColor('6037991234567890')).toBe('#1a00e0');
    });

    it('getAllBanks should return all banks', () => {
      const banks = getAllBanks();
      expect(banks.length).toBeGreaterThanOrEqual(30);
      expect(banks).toBe(IRANIAN_BANKS);
    });
  });
});
