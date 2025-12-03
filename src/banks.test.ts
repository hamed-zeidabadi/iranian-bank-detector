import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { IRANIAN_BANKS, BANK_MAP, PREFIX_SET, PREFIX_MAP } from './banks';

describe('Bank Data', () => {
  /**
   * Feature: iranian-bank-detector-npm, Property 2: Bank Detection Completeness
   * Validates: Requirements 1.1, 4.4
   * 
   * For any card number with a known Iranian bank prefix (first 6 digits),
   * the detectBank function SHALL return a BankInfo object with all required
   * fields (cardPrefix, bankName, bankTitle, bankLogo, color) being non-empty.
   */
  it('Property 2: All banks have complete required fields', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...IRANIAN_BANKS),
        (bank) => {
          // All required fields must exist and be non-empty
          expect(bank.cardPrefix).toBeTypeOf('number');
          expect(bank.cardPrefix).toBeGreaterThan(100000);
          expect(bank.cardPrefix).toBeLessThan(1000000);
          
          expect(bank.bankName).toBeTypeOf('string');
          expect(bank.bankName.length).toBeGreaterThan(0);
          
          expect(bank.bankTitle).toBeTypeOf('string');
          expect(bank.bankTitle.length).toBeGreaterThan(0);
          
          expect(bank.bankLogo).toBeTypeOf('string');
          expect(bank.bankLogo.length).toBeGreaterThan(0);
          expect(bank.bankLogo).toMatch(/\.svg$/);
          
          expect(bank.color).toBeTypeOf('string');
          expect(bank.color.length).toBeGreaterThan(0);
          expect(bank.color).toMatch(/^#[0-9a-fA-F]+$/);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should have unique prefixes', () => {
    const prefixes = IRANIAN_BANKS.map(b => b.cardPrefix);
    const uniquePrefixes = new Set(prefixes);
    expect(prefixes.length).toBe(uniquePrefixes.size);
  });

  it('PREFIX_SET should contain all bank prefixes', () => {
    for (const bank of IRANIAN_BANKS) {
      expect(PREFIX_SET.has(bank.cardPrefix)).toBe(true);
    }
  });

  it('PREFIX_MAP should map all prefixes to banks', () => {
    for (const bank of IRANIAN_BANKS) {
      expect(PREFIX_MAP.get(bank.cardPrefix)).toBe(bank);
    }
  });

  it('BANK_MAP should group banks by name', () => {
    for (const bank of IRANIAN_BANKS) {
      const banks = BANK_MAP.get(bank.bankName);
      expect(banks).toBeDefined();
      expect(banks).toContain(bank);
    }
  });

  it('should have at least 30 banks', () => {
    expect(IRANIAN_BANKS.length).toBeGreaterThanOrEqual(30);
  });
});
