import type { BankInfo, CardInput } from './types';
import { IRANIAN_BANKS, BANK_MAP, PREFIX_MAP } from './banks';
import { extractNumericOnly, extractPrefix, isValidInput } from './utils';

/**
 * Detect Iranian bank from card number
 * @param cardNumber - Card number (can include spaces/dashes)
 * @returns Bank information or undefined if not found
 */
export function detectBank(cardNumber: CardInput): BankInfo | undefined {
  if (!isValidInput(cardNumber)) {
    return undefined;
  }

  const cleaned = extractNumericOnly(cardNumber);
  const prefix = extractPrefix(cleaned);

  if (prefix === undefined) {
    return undefined;
  }

  return PREFIX_MAP.get(prefix);
}

/**
 * Get bank name in Persian from card number
 * @param cardNumber - Card number
 * @returns Persian bank name or undefined
 */
export function getBankName(cardNumber: CardInput): string | undefined {
  return detectBank(cardNumber)?.bankTitle;
}

/**
 * Get bank logo URL from card number
 * @param cardNumber - Card number
 * @returns Logo path or undefined
 */
export function getBankLogo(cardNumber: CardInput): string | undefined {
  return detectBank(cardNumber)?.bankLogo;
}

/**
 * Get bank brand color from card number
 * @param cardNumber - Card number
 * @returns Color hex code or undefined
 */
export function getBankColor(cardNumber: CardInput): string | undefined {
  return detectBank(cardNumber)?.color;
}


/**
 * Get all supported Iranian banks
 * @returns Readonly array of all bank information
 */
export function getAllBanks(): readonly BankInfo[] {
  return IRANIAN_BANKS;
}

/**
 * Get bank by English name
 * @param name - Bank name in English (e.g., 'meli', 'mellat')
 * @returns First matching bank info or undefined
 */
export function getBankByName(name: string): BankInfo | undefined {
  if (typeof name !== 'string' || name.length === 0) {
    return undefined;
  }
  const banks = BANK_MAP.get(name.toLowerCase());
  return banks?.[0];
}

/**
 * Get all prefixes for a specific bank
 * @param bankName - Bank name in English
 * @returns Array of prefixes for the bank, empty array if not found
 */
export function getBankPrefixes(bankName: string): readonly number[] {
  if (typeof bankName !== 'string' || bankName.length === 0) {
    return [];
  }
  const banks = BANK_MAP.get(bankName.toLowerCase());
  if (!banks) {
    return [];
  }
  return banks.map(bank => bank.cardPrefix);
}
