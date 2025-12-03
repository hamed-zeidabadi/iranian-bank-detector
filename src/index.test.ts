import { describe, it, expect } from 'vitest';
import detectBank, {
  // Types
  BankInfo,
  ValidationResult,
  FormatOptions,
  CardInput,
  // Bank data
  IRANIAN_BANKS,
  BANK_MAP,
  PREFIX_SET,
  PREFIX_MAP,
  // Utils
  isValidInput,
  extractNumericOnly,
  isValidLength,
  hasMinimumDigits,
  extractPrefix,
  // Detector
  getBankName,
  getBankLogo,
  getBankColor,
  getAllBanks,
  getBankByName,
  getBankPrefixes,
  // Validator
  validateLuhn,
  validateCard,
  isValidCard,
  // Formatter
  formatCard,
  formatWithSpaces,
  formatWithDashes,
  maskCard,
} from './index';

describe('Index Exports', () => {
  it('should export default detectBank function', () => {
    expect(detectBank).toBeDefined();
    expect(typeof detectBank).toBe('function');
    expect(detectBank('6037991234567890')?.bankName).toBe('meli');
  });

  it('should export bank data', () => {
    expect(IRANIAN_BANKS).toBeDefined();
    expect(Array.isArray(IRANIAN_BANKS)).toBe(true);
    expect(IRANIAN_BANKS.length).toBeGreaterThan(0);
    
    expect(BANK_MAP).toBeDefined();
    expect(BANK_MAP instanceof Map).toBe(true);
    
    expect(PREFIX_SET).toBeDefined();
    expect(PREFIX_SET instanceof Set).toBe(true);
    
    expect(PREFIX_MAP).toBeDefined();
    expect(PREFIX_MAP instanceof Map).toBe(true);
  });

  it('should export utility functions', () => {
    expect(typeof isValidInput).toBe('function');
    expect(typeof extractNumericOnly).toBe('function');
    expect(typeof isValidLength).toBe('function');
    expect(typeof hasMinimumDigits).toBe('function');
    expect(typeof extractPrefix).toBe('function');
  });

  it('should export detector functions', () => {
    expect(typeof getBankName).toBe('function');
    expect(typeof getBankLogo).toBe('function');
    expect(typeof getBankColor).toBe('function');
    expect(typeof getAllBanks).toBe('function');
    expect(typeof getBankByName).toBe('function');
    expect(typeof getBankPrefixes).toBe('function');
  });

  it('should export validator functions', () => {
    expect(typeof validateLuhn).toBe('function');
    expect(typeof validateCard).toBe('function');
    expect(typeof isValidCard).toBe('function');
  });

  it('should export formatter functions', () => {
    expect(typeof formatCard).toBe('function');
    expect(typeof formatWithSpaces).toBe('function');
    expect(typeof formatWithDashes).toBe('function');
    expect(typeof maskCard).toBe('function');
  });

  it('should work with TypeScript types', () => {
    // Test that types are properly exported and usable
    const bankInfo: BankInfo = IRANIAN_BANKS[0];
    expect(bankInfo.cardPrefix).toBeDefined();
    expect(bankInfo.bankName).toBeDefined();
    expect(bankInfo.bankTitle).toBeDefined();
    expect(bankInfo.bankLogo).toBeDefined();
    expect(bankInfo.color).toBeDefined();

    const validationResult: ValidationResult = validateCard('6037991234567890');
    expect(typeof validationResult.isValid).toBe('boolean');
    expect(typeof validationResult.isLuhnValid).toBe('boolean');
    expect(typeof validationResult.isLengthValid).toBe('boolean');

    const formatOptions: FormatOptions = { separator: '-', groupSize: 4 };
    expect(formatCard('1234567890123456', formatOptions)).toBe('1234-5678-9012-3456');

    const cardInput: CardInput = '6037991234567890';
    expect(detectBank(cardInput)).toBeDefined();
  });

  it('should provide complete workflow', () => {
    const cardNumber = '6037991234567890';
    
    // Detect bank
    const bank = detectBank(cardNumber);
    expect(bank?.bankName).toBe('meli');
    expect(bank?.bankTitle).toBe('بانک ملی ایران');
    
    // Validate card
    const validation = validateCard(cardNumber);
    expect(validation.isLengthValid).toBe(true);
    
    // Format card
    const formatted = formatWithSpaces(cardNumber);
    expect(formatted).toBe('6037 9912 3456 7890');
    
    // Mask card
    const masked = maskCard(cardNumber);
    expect(masked).toContain('****');
  });
});
