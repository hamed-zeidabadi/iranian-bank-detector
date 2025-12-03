# Design Document: Iranian Bank Detector NPM Package

## Overview

این پکیج یک کتابخانه TypeScript/JavaScript سبک و حرفه‌ای برای تشخیص بانک‌های ایرانی از روی شماره کارت است. پکیج شامل قابلیت‌های اعتبارسنجی کارت با الگوریتم Luhn، فرمت‌بندی شماره کارت، و دسترسی به اطلاعات کامل بانک‌ها می‌باشد.

### Key Features
- تشخیص بانک از ۶ رقم اول کارت (BIN/IIN)
- اعتبارسنجی شماره کارت با الگوریتم Luhn
- فرمت‌بندی شماره کارت برای نمایش
- پشتیبانی کامل TypeScript با type definitions
- بدون وابستگی خارجی (zero dependencies)
- پشتیبانی از CommonJS و ES Modules

## Architecture

```mermaid
graph TB
    subgraph "iranian-bank-detector"
        A[index.ts - Main Entry] --> B[detector.ts - Bank Detection]
        A --> C[validator.ts - Card Validation]
        A --> D[formatter.ts - Card Formatting]
        A --> E[banks.ts - Bank Data]
        A --> F[types.ts - Type Definitions]
        
        B --> E
        B --> G[utils.ts - Utilities]
        C --> G
        D --> G
    end
    
    subgraph "Build Output"
        H[dist/index.js - CommonJS]
        I[dist/index.mjs - ES Module]
        J[dist/index.d.ts - Types]
    end
    
    A --> H
    A --> I
    A --> J
```

## Components and Interfaces

### 1. Type Definitions (types.ts)

```typescript
/**
 * Bank information interface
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
```

### 2. Bank Data (banks.ts)

```typescript
/**
 * Complete list of Iranian banks with their card prefixes
 * Readonly array to prevent modification
 * Object.freeze applied for runtime immutability
 */
export const IRANIAN_BANKS: readonly BankInfo[] = Object.freeze([
  // بانک سپه (multiple prefixes)
  Object.freeze({ cardPrefix: 589210, bankName: 'sepah', bankTitle: 'بانک سپه', ... }),
  Object.freeze({ cardPrefix: 627381, bankName: 'sepah', bankTitle: 'بانک سپه', ... }),
  // ... other banks
]) as const;

/**
 * Map of bank names to their info for quick lookup
 * Frozen to prevent runtime modification
 */
export const BANK_MAP: ReadonlyMap<string, readonly BankInfo[]>;

/**
 * Set of all valid prefixes for O(1) lookup
 * Frozen to prevent runtime modification
 */
export const PREFIX_SET: ReadonlySet<number>;
```

**Note**: All bank data structures are frozen using `Object.freeze()` to ensure immutability at runtime, preventing accidental or malicious modification.

### 3. Utilities (utils.ts)

```typescript
/**
 * Extract only numeric characters from input
 * @param input - Any input value
 * @returns Clean numeric string
 */
export function extractNumericOnly(input: CardInput): string;

/**
 * Type guard to check if input is valid card input
 * @param input - Any input value
 * @returns True if input is string or number
 */
export function isValidInput(input: unknown): input is string | number;

/**
 * Validate card number length
 * @param cardNumber - Cleaned card number string
 * @returns True if length is 16
 */
export function isValidLength(cardNumber: string): boolean;
```

### 4. Detector (detector.ts)

```typescript
/**
 * Detect Iranian bank from card number
 * @param cardNumber - Card number (can include spaces/dashes)
 * @returns Bank information or undefined if not found
 */
export function detectBank(cardNumber: CardInput): BankInfo | undefined;

/**
 * Get bank name in Persian from card number
 */
export function getBankName(cardNumber: CardInput): string | undefined;

/**
 * Get bank logo URL from card number
 */
export function getBankLogo(cardNumber: CardInput): string | undefined;

/**
 * Get bank brand color from card number
 */
export function getBankColor(cardNumber: CardInput): string | undefined;

/**
 * Get all supported Iranian banks
 */
export function getAllBanks(): readonly BankInfo[];

/**
 * Get bank by English name
 */
export function getBankByName(name: string): BankInfo | undefined;

/**
 * Get all prefixes for a specific bank
 */
export function getBankPrefixes(bankName: string): readonly number[];
```

### 5. Validator (validator.ts)

```typescript
/**
 * Validate card number using Luhn algorithm
 * @param cardNumber - Card number to validate
 * @returns True if valid Luhn checksum
 */
export function validateLuhn(cardNumber: CardInput): boolean;

/**
 * Comprehensive card validation
 * @param cardNumber - Card number to validate
 * @returns Detailed validation result
 */
export function validateCard(cardNumber: CardInput): ValidationResult;

/**
 * Check if card number is valid (length + Luhn)
 * @param cardNumber - Card number to check
 * @returns True if valid
 */
export function isValidCard(cardNumber: CardInput): boolean;
```

### 6. Formatter (formatter.ts)

```typescript
/**
 * Format card number with spaces
 * @param cardNumber - Card number to format
 * @returns Formatted string (e.g., "6037 9971 1234 5678")
 */
export function formatWithSpaces(cardNumber: CardInput): string;

/**
 * Format card number with dashes
 * @param cardNumber - Card number to format
 * @returns Formatted string (e.g., "6037-9971-1234-5678")
 */
export function formatWithDashes(cardNumber: CardInput): string;

/**
 * Format card number with custom options
 * @param cardNumber - Card number to format
 * @param options - Format options
 * @returns Formatted string
 */
export function formatCard(cardNumber: CardInput, options?: FormatOptions): string;

/**
 * Mask card number for security (show first 6 and last 4)
 * @param cardNumber - Card number to mask
 * @returns Masked string (e.g., "6037 99** **** 5678")
 */
export function maskCard(cardNumber: CardInput): string;
```

## Data Models

### BankInfo Structure

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| cardPrefix | number | 6-digit BIN/IIN | 603799 |
| bankName | string | English identifier | "meli" |
| bankTitle | string | Persian name | "بانک ملی ایران" |
| bankLogo | string | Logo path | "/images/BankLogo/meli.svg" |
| color | string | Brand color (hex) | "#1a00e0" |

### Supported Banks (31 banks, 35+ prefixes)

- بانک سپه (5 prefixes)
- بانک ملی ایران
- بانک ملت
- بانک صادرات
- بانک تجارت
- بانک پارسیان
- بانک پاسارگاد
- بانک سامان
- بانک کشاورزی
- بانک مسکن
- و سایر بانک‌ها...

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Input Cleaning Consistency
*For any* card number string containing non-digit characters (spaces, dashes, letters), the detection result SHALL be identical to the result of the same card number with only digits.
**Validates: Requirements 1.3, 2.5, 7.5**

### Property 2: Bank Detection Completeness
*For any* card number with a known Iranian bank prefix (first 6 digits), the detectBank function SHALL return a BankInfo object with all required fields (cardPrefix, bankName, bankTitle, bankLogo, color) being non-empty.
**Validates: Requirements 1.1, 4.4**

### Property 3: Unknown Prefix Handling
*For any* card number whose first 6 digits do not match any known Iranian bank prefix, the detectBank function SHALL return undefined.
**Validates: Requirements 1.4**

### Property 4: Short Input Handling
*For any* input with fewer than 6 numeric digits, the detectBank function SHALL return undefined without throwing an error.
**Validates: Requirements 1.2**

### Property 5: Luhn Validation Correctness
*For any* 16-digit number that satisfies the Luhn algorithm, the validateLuhn function SHALL return true. Conversely, for any 16-digit number that does not satisfy Luhn, it SHALL return false.
**Validates: Requirements 2.1, 2.2, 2.4**

### Property 6: Format Round-Trip
*For any* card number, formatting it and then removing the separator characters SHALL produce the original numeric digits in the same order.
**Validates: Requirements 3.4**

### Property 7: Format Structure
*For any* 16-digit card number, formatting with spaces SHALL produce exactly 4 groups of 4 digits separated by the specified separator.
**Validates: Requirements 3.1, 3.2**

### Property 8: Bank Lookup Consistency
*For any* bank name that exists in the bank list, getBankByName SHALL return a valid BankInfo object, and that object's bankName field SHALL equal the queried name.
**Validates: Requirements 4.2**

### Property 9: Prefix Lookup Completeness
*For any* bank name, getBankPrefixes SHALL return an array where each prefix, when used to detect a bank, returns the same bank name.
**Validates: Requirements 4.3**

### Property 10: Type Guard Safety
*For any* input that is not a string or number (including null, undefined, objects, arrays), all detection and validation functions SHALL return undefined or false without throwing an error.
**Validates: Requirements 7.1, 7.2, 7.6**

## Error Handling

### Input Validation Strategy

1. **Type Guards**: All public functions use `isValidInput()` to check input type
2. **Graceful Degradation**: Invalid inputs return `undefined` or `false`, never throw
3. **No Exceptions**: Internal errors are caught and handled silently

```typescript
// Example error handling pattern
export function detectBank(cardNumber: CardInput): BankInfo | undefined {
  // Type guard - handle invalid input types
  if (!isValidInput(cardNumber)) {
    return undefined;
  }
  
  // Clean input
  const cleaned = extractNumericOnly(cardNumber);
  
  // Length check
  if (cleaned.length < 6) {
    return undefined;
  }
  
  // Lookup
  const prefix = parseInt(cleaned.substring(0, 6), 10);
  return IRANIAN_BANKS.find(bank => bank.cardPrefix === prefix);
}
```

### Error Categories

| Category | Handling | Return Value |
|----------|----------|--------------|
| Invalid type | Type guard | undefined/false |
| Empty input | Early return | undefined/false |
| Short input | Length check | undefined/false |
| Unknown prefix | Not found | undefined |
| Invalid Luhn | Validation | false |

## Testing Strategy

### Testing Framework
- **Unit Testing**: Vitest (fast, TypeScript-native)
- **Property-Based Testing**: fast-check library
- **Coverage Target**: ≥90%

### Dual Testing Approach

#### Unit Tests
- Specific examples for each function
- Edge cases (empty, null, undefined, special characters)
- Known bank prefixes verification
- Error condition handling

#### Property-Based Tests
- Each correctness property implemented as a fast-check property test
- Minimum 100 iterations per property
- Smart generators for valid/invalid card numbers

### Test File Structure

```
src/
├── __tests__/
│   ├── detector.test.ts      # Unit tests for detection
│   ├── validator.test.ts     # Unit tests for validation
│   ├── formatter.test.ts     # Unit tests for formatting
│   ├── utils.test.ts         # Unit tests for utilities
│   └── properties.test.ts    # Property-based tests
```

### Property Test Annotations

Each property test must include:
```typescript
/**
 * Feature: iranian-bank-detector-npm, Property 1: Input Cleaning Consistency
 * Validates: Requirements 1.3, 2.5, 7.5
 */
test.prop([fc.string()], (input) => {
  // Property implementation
});
```

### Test Generators

```typescript
// Generator for valid Iranian card prefixes
const validPrefixGen = fc.constantFrom(...IRANIAN_BANKS.map(b => b.cardPrefix));

// Generator for valid 16-digit card numbers
const validCardGen = fc.tuple(validPrefixGen, fc.stringOf(fc.constantFrom(...'0123456789'), { minLength: 10, maxLength: 10 }))
  .map(([prefix, rest]) => String(prefix) + rest);

// Generator for card numbers with separators
const cardWithSeparatorsGen = validCardGen.chain(card => 
  fc.constantFrom(' ', '-', '').map(sep => 
    card.match(/.{1,4}/g)?.join(sep) ?? card
  )
);
```


## Build Configuration

### TypeScript Configuration (tsconfig.json)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "./dist",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "**/*.test.ts"]
}
```

### Build Tool (tsup)

Using `tsup` for building both CommonJS and ES Module outputs:

```typescript
// tsup.config.ts
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: true,
  treeshake: true,
});
```

### Package.json Exports

```json
{
  "name": "iranian-bank-detector",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.js",
      "types": "./dist/index.d.ts"
    }
  },
  "files": ["dist"],
  "sideEffects": false
}
```

## CI/CD Pipeline

### GitHub Actions Workflow

```yaml
# .github/workflows/ci.yml
name: CI/CD

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  release:
    types: [published]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18, 20, 22]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
      - run: npm ci
      - run: npm run lint
      - run: npm run test:coverage
      - run: npm run build

  publish:
    needs: test
    if: github.event_name == 'release'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          registry-url: 'https://registry.npmjs.org'
      - run: npm ci
      - run: npm run build
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

## Performance Considerations

### Optimization Strategies

1. **O(1) Prefix Lookup**: Use `PREFIX_SET` for instant prefix validation
2. **Lazy Initialization**: Build `BANK_MAP` and `PREFIX_SET` on first access
3. **No Regex in Hot Path**: Use simple string operations for cleaning
4. **Minimal Memory**: Single source of truth for bank data

### Performance Targets

| Operation | Target | Method |
|-----------|--------|--------|
| detectBank | < 1ms | O(n) array find with early exit |
| validateLuhn | < 0.5ms | Single pass algorithm |
| formatCard | < 0.1ms | Simple string manipulation |
| getBankByName | < 0.1ms | Map lookup |

### Bundle Size Target

- Minified: < 10KB
- Gzipped: < 3KB
- No external dependencies
