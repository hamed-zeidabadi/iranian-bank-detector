/**
 * Bank information interface
 * Contains all details about an Iranian bank
 */
export interface BankInfo {
  /** 6-digit card prefix (BIN/IIN) */
  readonly cardPrefix: number;
  /** Bank identifier in English (e.g., 'meli', 'mellat') */
  readonly bankName: string;
  /** Bank name in Persian (e.g., 'بانک ملی ایران') */
  readonly bankTitle: string;
  /** Path to bank logo SVG */
  readonly bankLogo: string;
  /** Brand color in hex format */
  readonly color: string;
}

/**
 * Card validation result
 * Contains detailed validation information
 */
export interface ValidationResult {
  /** Whether the card number is valid */
  readonly isValid: boolean;
  /** Whether the Luhn checksum is correct */
  readonly isLuhnValid: boolean;
  /** Whether the card length is correct (16 digits) */
  readonly isLengthValid: boolean;
  /** Detected bank info (if valid Iranian card) */
  readonly bank?: BankInfo;
}

/**
 * Format options for card number display
 */
export interface FormatOptions {
  /** Separator between digit groups (default: ' ') */
  separator?: string;
  /** Number of digits per group (default: 4) */
  groupSize?: number;
}

/**
 * Input type for card number (string or number)
 */
export type CardInput = string | number | null | undefined;
